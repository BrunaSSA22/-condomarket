import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../lib/appError.js";

const avaliacaoPublicSelect = {
  id: true,
  nota: true,
  comentario: true,
  createdAt: true,
  anuncioId: true,
  avaliador: {
    select: {
      id: true,
      nome: true,
    },
  },
  anuncio: {
    select: {
      id: true,
      titulo: true,
    },
  },
};

function parseNota(raw) {
  const n = typeof raw === "number" ? raw : parseInt(raw, 10);
  if (!Number.isInteger(n) || n < 1 || n > 5) {
    throw new AppError("A nota deve ser um inteiro entre 1 e 5.", 400);
  }
  return n;
}

export async function listarPorUsuarioAvaliado(usuarioId) {
  const usuario = await prisma.usuario.findUnique({
    where: { id: usuarioId },
    select: { id: true },
  });
  if (!usuario) {
    throw new AppError("Usuário não encontrado.", 404);
  }

  const [aggregate, total, avaliacoes] = await Promise.all([
    prisma.avaliacao.aggregate({
      where: { avaliadoId: usuarioId },
      _avg: { nota: true },
    }),
    prisma.avaliacao.count({ where: { avaliadoId: usuarioId } }),
    prisma.avaliacao.findMany({
      where: { avaliadoId: usuarioId },
      orderBy: { createdAt: "desc" },
      select: avaliacaoPublicSelect,
    }),
  ]);

  const media =
    total > 0 && aggregate._avg.nota != null
      ? Math.round(Number(aggregate._avg.nota) * 100) / 100
      : null;

  return {
    usuarioId,
    media,
    total,
    avaliacoes,
  };
}

export async function criar(body, avaliadorId) {
  const { anuncioId, avaliadoId, nota, comentario } = body;

  if (!anuncioId || String(anuncioId).trim() === "") {
    throw new AppError("anuncioId é obrigatório.", 400);
  }
  if (!avaliadoId || String(avaliadoId).trim() === "") {
    throw new AppError("avaliadoId é obrigatório.", 400);
  }

  if (avaliadorId === avaliadoId) {
    throw new AppError("Não é possível avaliar a si mesmo.", 400);
  }

  const anuncio = await prisma.anuncio.findUnique({
    where: { id: String(anuncioId) },
    select: { id: true, usuarioId: true, titulo: true },
  });

  if (!anuncio) {
    throw new AppError("Anúncio não encontrado.", 404);
  }

  if (anuncio.usuarioId !== avaliadoId) {
    throw new AppError(
      "O avaliado deve ser o anunciante deste anúncio.",
      400,
    );
  }

  const notaVal = parseNota(nota);

  let comentarioVal = null;
  if (comentario != null && String(comentario).trim() !== "") {
    comentarioVal = String(comentario).trim();
    if (comentarioVal.length > 2000) {
      throw new AppError("Comentário muito longo (máx. 2000 caracteres).", 400);
    }
  }

  try {
    const avaliacao = await prisma.avaliacao.create({
      data: {
        anuncioId: anuncio.id,
        avaliadorId,
        avaliadoId,
        nota: notaVal,
        comentario: comentarioVal,
      },
      select: avaliacaoPublicSelect,
    });
    return avaliacao;
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      throw new AppError(
        "Você já avaliou este anúncio.",
        409,
      );
    }
    throw err;
  }
}
