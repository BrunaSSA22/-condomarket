import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../lib/appError.js";

const TIPOS = new Set(["VENDA", "ALUGUEL", "SERVICO", "DOACAO", "OUTRO"]);
const STATUS_CRIACAO = new Set(["RASCUNHO", "ATIVO"]);
const STATUS_PATCH = new Set(["VENDIDO", "ARQUIVADO"]);

const anuncioInclude = {
  categoria: { select: { id: true, nome: true, slug: true } },
  usuario: { select: { id: true, nome: true } },
  unidade: {
    select: {
      id: true,
      condominioNome: true,
      bloco: true,
      numero: true,
      complemento: true,
    },
  },
  fotos: { orderBy: { ordem: "asc" }, select: { id: true, url: true, ordem: true, legenda: true } },
};

async function filtroCategoria(categoria) {
  const c = String(categoria).trim();
  const byId = await prisma.categoria.findUnique({
    where: { id: c },
    select: { id: true },
  });
  if (byId) return { categoriaId: byId.id };
  return { categoria: { slug: c.toLowerCase() } };
}

function parseTipo(raw) {
  if (raw == null || raw === "") return null;
  const t = String(raw).toUpperCase();
  if (!TIPOS.has(t)) {
    throw new AppError(
      `tipo inválido. Use: ${[...TIPOS].join(", ")}.`,
      400,
    );
  }
  return t;
}

function parsePreco(raw) {
  if (raw === undefined || raw === null || raw === "") {
    throw new AppError("preço é obrigatório.", 400);
  }
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    throw new AppError("preço inválido.", 400);
  }
  return new Prisma.Decimal(n.toFixed(2));
}

function mapAnuncio(row) {
  if (!row) return null;
  return {
    ...row,
    preco: row.preco != null ? Number(row.preco) : null,
  };
}

export async function listarPublico(query) {
  const pagina = Math.max(1, parseInt(query.pagina, 10) || 1);
  const limite = Math.min(50, Math.max(1, parseInt(query.limite, 10) || 10));

  const where = { status: "ATIVO" };

  const { categoria, tipo, preco_max, busca } = query;

  if (categoria != null && String(categoria).trim() !== "") {
    Object.assign(where, await filtroCategoria(categoria));
  }

  const termoBusca =
    busca != null && String(busca).trim() !== ""
      ? String(busca).trim()
      : null;
  if (termoBusca) {
    where.AND = [
      {
        OR: [
          { titulo: { contains: termoBusca, mode: "insensitive" } },
          { descricao: { contains: termoBusca, mode: "insensitive" } },
        ],
      },
    ];
  }

  if (tipo != null && String(tipo).trim() !== "") {
    where.tipo = parseTipo(tipo);
  }

  if (preco_max != null && String(preco_max).trim() !== "") {
    const max = Number(preco_max);
    if (!Number.isFinite(max) || max < 0) {
      throw new AppError("preco_max inválido.", 400);
    }
    where.preco = { lte: new Prisma.Decimal(max.toFixed(2)) };
  }

  const [total, rows] = await Promise.all([
    prisma.anuncio.count({ where }),
    prisma.anuncio.findMany({
      where,
      skip: (pagina - 1) * limite,
      take: limite,
      orderBy: { createdAt: "desc" },
      include: anuncioInclude,
    }),
  ]);

  return {
    anuncios: rows.map(mapAnuncio),
    paginacao: {
      pagina,
      limite,
      total,
      totalPaginas: Math.max(1, Math.ceil(total / limite)),
    },
  };
}

export async function obterPorId(id) {
  const anuncio = await prisma.anuncio.findUnique({
    where: { id },
    include: anuncioInclude,
  });
  if (!anuncio) {
    throw new AppError("Anúncio não encontrado.", 404);
  }
  return mapAnuncio(anuncio);
}

async function resolverCategoriaId({ categoriaId, categoriaSlug }) {
  if (categoriaId) {
    const cat = await prisma.categoria.findUnique({
      where: { id: String(categoriaId) },
    });
    if (!cat) throw new AppError("Categoria não encontrada.", 400);
    return cat.id;
  }
  if (categoriaSlug) {
    const slug = String(categoriaSlug).trim().toLowerCase();
    const cat = await prisma.categoria.findUnique({ where: { slug } });
    if (!cat) throw new AppError("Categoria não encontrada.", 400);
    return cat.id;
  }
  throw new AppError("Informe categoriaId ou categoriaSlug.", 400);
}

async function assertUnidadeDoUsuario(unidadeId, usuarioId) {
  const u = await prisma.unidade.findUnique({
    where: { id: unidadeId },
    select: { usuarioId: true },
  });
  if (!u) throw new AppError("Unidade não encontrada.", 400);
  if (u.usuarioId !== usuarioId) {
    throw new AppError("Esta unidade não pertence ao seu usuário.", 403);
  }
}

function parseFotosInput(fotos) {
  if (!fotos) return [];
  if (!Array.isArray(fotos)) {
    throw new AppError("fotos deve ser um array.", 400);
  }
  return fotos.map((f, i) => {
    if (!f?.url || typeof f.url !== "string") {
      throw new AppError("Cada foto precisa de url (string).", 400);
    }
    return {
      url: f.url.trim(),
      ordem: Number.isFinite(Number(f.ordem)) ? Number(f.ordem) : i,
      legenda: f.legenda?.trim() || null,
    };
  });
}

function parseStatusCriacao(raw) {
  if (raw == null || raw === "") return "ATIVO";
  const s = String(raw).toUpperCase();
  if (!STATUS_CRIACAO.has(s)) {
    throw new AppError("status inicial inválido (use RASCUNHO ou ATIVO).", 400);
  }
  return s;
}

export async function criar(body, usuarioId) {
  const {
    titulo,
    descricao,
    preco,
    moeda,
    categoriaId,
    categoriaSlug,
    unidadeId,
    tipo,
    fotos,
    status: statusBody,
  } = body;

  if (!titulo || String(titulo).trim().length < 3) {
    throw new AppError("Título deve ter pelo menos 3 caracteres.", 400);
  }
  if (!descricao || String(descricao).trim().length < 5) {
    throw new AppError("Descrição deve ter pelo menos 5 caracteres.", 400);
  }

  const categoriaResolved = await resolverCategoriaId({ categoriaId, categoriaSlug });
  const precoDec = parsePreco(preco);
  const tipoVal = tipo != null && tipo !== "" ? parseTipo(tipo) : null;
  const status = parseStatusCriacao(statusBody);
  const moedaVal = moeda ? String(moeda).toUpperCase().slice(0, 3) : "BRL";

  if (unidadeId) {
    await assertUnidadeDoUsuario(String(unidadeId), usuarioId);
  }

  const fotosData = parseFotosInput(fotos);

  const anuncio = await prisma.$transaction(async (tx) => {
    const a = await tx.anuncio.create({
      data: {
        titulo: String(titulo).trim(),
        descricao: String(descricao).trim(),
        preco: precoDec,
        moeda: moedaVal,
        tipo: tipoVal,
        usuarioId,
        categoriaId: categoriaResolved,
        unidadeId: unidadeId ? String(unidadeId) : null,
        status,
        publicadoEm: status === "ATIVO" ? new Date() : null,
        fotos:
          fotosData.length > 0
            ? { create: fotosData }
            : undefined,
      },
      include: anuncioInclude,
    });
    return a;
  });

  return mapAnuncio(anuncio);
}

async function carregarAnuncioOu404(id) {
  const a = await prisma.anuncio.findUnique({ where: { id } });
  if (!a) throw new AppError("Anúncio não encontrado.", 404);
  return a;
}

export async function atualizar(id, body, usuarioId) {
  const existente = await carregarAnuncioOu404(id);
  if (existente.usuarioId !== usuarioId) {
    throw new AppError("Você não pode editar este anúncio.", 403);
  }

  const data = {};

  if (body.titulo !== undefined) {
    if (String(body.titulo).trim().length < 3) {
      throw new AppError("Título deve ter pelo menos 3 caracteres.", 400);
    }
    data.titulo = String(body.titulo).trim();
  }
  if (body.descricao !== undefined) {
    if (String(body.descricao).trim().length < 5) {
      throw new AppError("Descrição deve ter pelo menos 5 caracteres.", 400);
    }
    data.descricao = String(body.descricao).trim();
  }
  if (body.preco !== undefined) {
    data.preco = parsePreco(body.preco);
  }
  if (body.moeda !== undefined) {
    data.moeda = String(body.moeda).toUpperCase().slice(0, 3);
  }
  if (body.tipo !== undefined) {
    data.tipo =
      body.tipo === null || body.tipo === ""
        ? null
        : parseTipo(body.tipo);
  }
  if (body.categoriaId !== undefined || body.categoriaSlug !== undefined) {
    data.categoriaId = await resolverCategoriaId({
      categoriaId: body.categoriaId,
      categoriaSlug: body.categoriaSlug,
    });
  }
  if (body.unidadeId !== undefined) {
    if (body.unidadeId === null || body.unidadeId === "") {
      data.unidadeId = null;
    } else {
      await assertUnidadeDoUsuario(String(body.unidadeId), usuarioId);
      data.unidadeId = String(body.unidadeId);
    }
  }

  let fotosData;
  if (body.fotos !== undefined) {
    fotosData = parseFotosInput(body.fotos);
  }

  if (Object.keys(data).length === 0 && body.fotos === undefined) {
    throw new AppError("Nenhum campo para atualizar.", 400);
  }

  await prisma.$transaction(async (tx) => {
    if (body.fotos !== undefined) {
      await tx.fotoAnuncio.deleteMany({ where: { anuncioId: id } });
      if (fotosData.length > 0) {
        await tx.fotoAnuncio.createMany({
          data: fotosData.map((f) => ({
            anuncioId: id,
            url: f.url,
            ordem: f.ordem,
            legenda: f.legenda,
          })),
        });
      }
    }
    if (Object.keys(data).length > 0) {
      await tx.anuncio.update({ where: { id }, data });
    }
  });

  const anuncio = await prisma.anuncio.findUnique({
    where: { id },
    include: anuncioInclude,
  });

  return mapAnuncio(anuncio);
}

export async function remover(id, usuarioId, isAdmin) {
  const existente = await carregarAnuncioOu404(id);
  if (existente.usuarioId !== usuarioId && !isAdmin) {
    throw new AppError("Você não pode excluir este anúncio.", 403);
  }
  await prisma.anuncio.delete({ where: { id } });
  return { id };
}

function normalizeStatusPatch(raw) {
  if (raw == null) {
    throw new AppError("Campo status é obrigatório.", 400);
  }
  const s = String(raw).toUpperCase();
  const map = { VENDIDO: "VENDIDO", ARQUIVADO: "ARQUIVADO" };
  const v = map[s];
  if (!v) {
    throw new AppError("status inválido. Use vendido ou arquivado.", 400);
  }
  return v;
}

export async function atualizarStatus(id, body, usuarioId, isAdmin) {
  const existente = await carregarAnuncioOu404(id);
  if (existente.usuarioId !== usuarioId && !isAdmin) {
    throw new AppError("Você não pode alterar o status deste anúncio.", 403);
  }

  const status = normalizeStatusPatch(body.status);

  const anuncio = await prisma.anuncio.update({
    where: { id },
    data: { status },
    include: anuncioInclude,
  });

  return mapAnuncio(anuncio);
}
