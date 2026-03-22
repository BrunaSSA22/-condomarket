import { prisma } from "../lib/prisma.js";

export async function listarPublico() {
  return prisma.categoria.findMany({
    orderBy: [{ ordem: "asc" }, { nome: "asc" }],
    select: {
      id: true,
      nome: true,
      slug: true,
      descricao: true,
      iconeUrl: true,
    },
  });
}
