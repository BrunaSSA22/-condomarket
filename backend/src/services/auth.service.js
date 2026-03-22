import bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { signAccessToken } from "../lib/jwt.js";
import { AppError } from "../lib/appError.js";

const BCRYPT_ROUNDS = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeEmail(email) {
  return String(email).trim().toLowerCase();
}

export async function cadastro({ email, senha, nome, telefone }) {
  if (!email || !senha) {
    throw new AppError("E-mail e senha são obrigatórios.", 400);
  }
  const e = normalizeEmail(email);
  if (!EMAIL_REGEX.test(e)) {
    throw new AppError("E-mail inválido.", 400);
  }
  if (senha.length < 8) {
    throw new AppError("A senha deve ter pelo menos 8 caracteres.", 400);
  }

  const senhaHash = await bcrypt.hash(senha, BCRYPT_ROUNDS);

  try {
    const usuario = await prisma.usuario.create({
      data: {
        email: e,
        senhaHash,
        nome: nome?.trim() || null,
        telefone: telefone?.trim() || null,
        status: "PENDENTE",
      },
      select: {
        id: true,
        email: true,
        nome: true,
        telefone: true,
        status: true,
        role: true,
        createdAt: true,
      },
    });
    return usuario;
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      throw new AppError("Este e-mail já está cadastrado.", 409);
    }
    throw err;
  }
}

export async function login({ email, senha }) {
  if (!email || !senha) {
    throw new AppError("E-mail e senha são obrigatórios.", 400);
  }
  const e = normalizeEmail(email);

  const usuario = await prisma.usuario.findUnique({
    where: { email: e },
  });

  if (!usuario?.senhaHash) {
    throw new AppError("E-mail ou senha incorretos.", 401);
  }

  const ok = await bcrypt.compare(senha, usuario.senhaHash);
  if (!ok) {
    throw new AppError("E-mail ou senha incorretos.", 401);
  }

  if (usuario.status === "BLOQUEADO") {
    throw new AppError("Conta bloqueada. Entre em contato com o suporte.", 403);
  }

  const token = signAccessToken({
    userId: usuario.id,
    email: usuario.email,
    status: usuario.status,
    role: usuario.role,
  });

  return {
    token,
    usuario: {
      id: usuario.id,
      email: usuario.email,
      nome: usuario.nome,
      telefone: usuario.telefone,
      status: usuario.status,
      role: usuario.role,
    },
  };
}
