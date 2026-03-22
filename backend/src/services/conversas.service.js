import { prisma } from "../lib/prisma.js";
import { AppError } from "../lib/appError.js";

const conversaListInclude = {
  anuncio: {
    select: {
      id: true,
      titulo: true,
      usuarioId: true,
      status: true,
      usuario: { select: { id: true, nome: true } },
      fotos: {
        orderBy: { ordem: "asc" },
        take: 1,
        select: { url: true },
      },
    },
  },
  visitante: { select: { id: true, nome: true } },
};

function anuncianteId(conversa) {
  return conversa.anuncio.usuarioId;
}

function usuarioParticipa(conversa, usuarioId) {
  return (
    conversa.visitanteId === usuarioId ||
    anuncianteId(conversa) === usuarioId
  );
}

async function carregarConversaParticipacao(conversaId) {
  const conversa = await prisma.conversa.findUnique({
    where: { id: conversaId },
    include: {
      anuncio: { select: { id: true, usuarioId: true } },
    },
  });
  if (!conversa) {
    throw new AppError("Conversa não encontrada.", 404);
  }
  return conversa;
}

export async function assertParticipante(conversaId, usuarioId) {
  const conversa = await carregarConversaParticipacao(conversaId);
  if (!usuarioParticipa(conversa, usuarioId)) {
    throw new AppError("Você não participa desta conversa.", 403);
  }
  return conversa;
}

function mapConversaLista(conversa, usuarioId) {
  const anunciante = conversa.anuncio.usuario;
  const visitante = conversa.visitante;
  const souVisitante = conversa.visitanteId === usuarioId;
  const outroParticipante = souVisitante ? anunciante : visitante;

  return {
    id: conversa.id,
    anuncioId: conversa.anuncioId,
    createdAt: conversa.createdAt,
    updatedAt: conversa.updatedAt,
    anuncio: {
      id: conversa.anuncio.id,
      titulo: conversa.anuncio.titulo,
      status: conversa.anuncio.status,
      fotoCapaUrl: conversa.anuncio.fotos[0]?.url ?? null,
    },
    outroParticipante,
    papel: souVisitante ? "visitante" : "anunciante",
  };
}

export async function listarPorUsuario(usuarioId) {
  const conversas = await prisma.conversa.findMany({
    where: {
      OR: [
        { visitanteId: usuarioId },
        { anuncio: { usuarioId } },
      ],
    },
    orderBy: { updatedAt: "desc" },
    include: {
      ...conversaListInclude,
      mensagens: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: {
          id: true,
          conteudo: true,
          remetenteId: true,
          lida: true,
          createdAt: true,
        },
      },
    },
  });

  return conversas.map((c) => {
    const base = mapConversaLista(c, usuarioId);
    const ultima = c.mensagens[0];
    return {
      ...base,
      ultimaMensagem: ultima
        ? {
            id: ultima.id,
            conteudo: ultima.conteudo,
            remetenteId: ultima.remetenteId,
            lida: ultima.lida,
            createdAt: ultima.createdAt,
          }
        : null,
    };
  });
}

export async function iniciarOuObter({ anuncioId, usuarioId }) {
  if (!anuncioId || String(anuncioId).trim() === "") {
    throw new AppError("anuncioId é obrigatório.", 400);
  }

  const anuncio = await prisma.anuncio.findUnique({
    where: { id: String(anuncioId) },
    select: { id: true, usuarioId: true, titulo: true, status: true },
  });

  if (!anuncio) {
    throw new AppError("Anúncio não encontrado.", 404);
  }

  if (anuncio.usuarioId === usuarioId) {
    throw new AppError("Não é possível iniciar conversa no seu próprio anúncio.", 400);
  }

  const existente = await prisma.conversa.findUnique({
    where: {
      anuncioId_visitanteId: {
        anuncioId: anuncio.id,
        visitanteId: usuarioId,
      },
    },
    include: conversaListInclude,
  });

  if (existente) {
    return {
      conversa: mapConversaLista(existente, usuarioId),
      jaExistia: true,
    };
  }

  const criada = await prisma.conversa.create({
    data: {
      anuncioId: anuncio.id,
      visitanteId: usuarioId,
    },
    include: conversaListInclude,
  });

  return {
    conversa: mapConversaLista(criada, usuarioId),
    jaExistia: false,
  };
}

export async function listarMensagens(conversaId, usuarioId) {
  await assertParticipante(conversaId, usuarioId);

  const mensagens = await prisma.mensagem.findMany({
    where: { conversaId },
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      conteudo: true,
      remetenteId: true,
      lida: true,
      createdAt: true,
    },
  });

  return mensagens;
}

export async function enviarMensagem(conversaId, usuarioId, { conteudo }) {
  await assertParticipante(conversaId, usuarioId);

  if (conteudo == null || String(conteudo).trim() === "") {
    throw new AppError("conteudo é obrigatório.", 400);
  }

  const texto = String(conteudo).trim();
  if (texto.length > 8000) {
    throw new AppError("Mensagem muito longa (máx. 8000 caracteres).", 400);
  }

  const [mensagem] = await prisma.$transaction([
    prisma.mensagem.create({
      data: {
        conversaId,
        remetenteId: usuarioId,
        conteudo: texto,
      },
      select: {
        id: true,
        conteudo: true,
        remetenteId: true,
        lida: true,
        createdAt: true,
      },
    }),
    prisma.conversa.update({
      where: { id: conversaId },
      data: { updatedAt: new Date() },
    }),
  ]);

  return mensagem;
}

export async function marcarComoLidas(conversaId, usuarioId) {
  await assertParticipante(conversaId, usuarioId);

  const result = await prisma.mensagem.updateMany({
    where: {
      conversaId,
      remetenteId: { not: usuarioId },
      lida: false,
    },
    data: { lida: true },
  });

  return { alteradas: result.count };
}
