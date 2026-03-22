const tipoHints = {
  VENDA: "apartment",
  ALUGUEL: "apartment",
  SERVICO: "service",
  DOACAO: "furniture",
  OUTRO: "garage",
};

/** Chave visual para gradiente (mesmo padrão do card do feed). */
export function anuncioImageHint(tipo) {
  return tipoHints[tipo] ?? "garage";
}

function unidadeLabel(unidade) {
  if (!unidade) return { condoName: "—", tower: "—" };
  const parts = [unidade.bloco, unidade.numero].filter(Boolean);
  return {
    condoName: unidade.condominioNome ?? "—",
    tower: parts.length ? parts.join(" · ") : "—",
  };
}

/**
 * Normaliza o anúncio retornado pela API para o formato esperado pelo ListingCard.
 */
export function mapAnuncioToListingCard(anuncio) {
  const { condoName, tower } = unidadeLabel(anuncio.unidade);
  const foto = anuncio.fotos?.[0]?.url ?? null;

  return {
    id: anuncio.id,
    title: anuncio.titulo,
    description: anuncio.descricao,
    price: anuncio.preco,
    currency: anuncio.moeda || "BRL",
    category: anuncio.categoria?.nome ?? "—",
    condoName,
    tower,
    imageUrl: foto,
    imageHint: tipoHints[anuncio.tipo] ?? "garage",
    rating: 0,
    reviewCount: undefined,
  };
}
