/** Dados de exemplo até integrar com a API */
export const mockListings = [
  {
    id: "1",
    title: "Vaga coberta — Bloco B",
    description:
      "Vaga de garagem coberta, próxima ao elevador. Acesso por tag. Documentação em dia.",
    price: 180,
    currency: "BRL",
    category: "Garagem",
    condoName: "Residencial Aurora",
    tower: "Bloco B",
    publishedAt: "2025-03-18T10:00:00.000Z",
    imageHint: "garage",
    rating: 4.7,
    reviewCount: 12,
  },
  {
    id: "2",
    title: "Apartamento 2 quartos — semi-mobiliado",
    description:
      "Apartamento ensolarado, varanda com vista para área de lazer. Aceita pet pequeno.",
    price: 3200,
    currency: "BRL",
    category: "Aluguel",
    condoName: "Parque das Águas",
    tower: "Torre 3",
    publishedAt: "2025-03-15T14:30:00.000Z",
    imageHint: "apartment",
    rating: 4.9,
    reviewCount: 28,
  },
  {
    id: "3",
    title: "Serviço de pet care no condomínio",
    description:
      "Passeio e day care para cães. Atendimento apenas moradores. Agende pelo app.",
    price: 45,
    currency: "BRL",
    category: "Serviço",
    condoName: "Vila Verde",
    tower: "—",
    publishedAt: "2025-03-20T09:00:00.000Z",
    imageHint: "service",
    rating: 4.5,
    reviewCount: 6,
  },
  {
    id: "4",
    title: "Móveis planejados — cozinha completa",
    description:
      "Armários em ótimo estado, desmontagem por conta do comprador. Só retirada no local.",
    price: 2200,
    currency: "BRL",
    category: "Móveis",
    condoName: "Edifício Horizonte",
    tower: "Único",
    publishedAt: "2025-03-10T18:00:00.000Z",
    imageHint: "furniture",
    rating: 4.2,
    reviewCount: 9,
  },
];

export function getListingById(id) {
  return mockListings.find((l) => l.id === id) ?? null;
}

export { formatPrice } from "../utils/formatPrice.js";
