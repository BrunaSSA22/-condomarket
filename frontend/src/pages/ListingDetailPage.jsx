import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/client.js";
import { formatPrice } from "../utils/formatPrice.js";
import { anuncioImageHint, mapAnuncioToListingCard } from "../utils/mapAnuncioToListingCard.js";
import { ListingCard } from "../components/ListingCard.jsx";

const hintGradients = {
  garage: "from-cm-brown/80 to-cm-ink",
  apartment: "from-cm-sage-dark to-cm-sage",
  service: "from-violet-600/90 to-purple-800/90",
  furniture: "from-amber-600/90 to-orange-800/90",
};

const TIPO_LABEL = {
  VENDA: "Venda",
  ALUGUEL: "Aluguel",
  SERVICO: "Serviço",
  DOACAO: "Doação",
  OUTRO: "Outro",
};

function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date(iso));
  } catch {
    return "—";
  }
}

export function ListingDetailPage() {
  const { id } = useParams();
  const [anuncio, setAnuncio] = useState(null);
  const [outros, setOutros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) { setLoading(false); setNotFound(true); return; }
    let cancelled = false;
    setLoading(true); setNotFound(false); setError(null);

    (async () => {
      try {
        const { data } = await api.get(`/api/anuncios/${id}`);
        if (cancelled) return;
        if (!data?.success || !data?.data?.anuncio) throw new Error(data?.message ?? "Resposta inválida.");
        setAnuncio(data.data.anuncio);

        // buscar outros anúncios
        try {
          const res = await api.get(`/api/anuncios?limite=5&pagina=1`);
          if (!cancelled && res.data?.success) {
            const lista = res.data.data.anuncios.filter(a => a.id !== id).slice(0, 4);
            setOutros(lista);
          }
        } catch { /* silencioso */ }

      } catch (e) {
        if (cancelled) return;
        if (e.response?.status === 404) { setNotFound(true); setAnuncio(null); }
        else { setError(e.response?.data?.message ?? e.message ?? "Não foi possível carregar o anúncio."); setAnuncio(null); }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-cm-brown/10 bg-cm-card py-20 text-cm-brown/70" role="status">
          <span className="h-10 w-10 animate-spin rounded-full border-2 border-cm-sage border-t-transparent" />
          <p className="text-sm font-medium">Carregando anúncio…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <p className="text-cm-brown/80">{error}</p>
        <Link to="/feed" className="mt-6 inline-block rounded-xl bg-cm-sage px-5 py-2.5 text-sm font-semibold text-white hover:bg-cm-sage-dark">Voltar ao feed</Link>
      </div>
    );
  }

  if (notFound || !anuncio) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-cm-ink">Anúncio não encontrado</h1>
        <p className="mt-2 text-cm-brown/75">Esse anúncio pode ter sido removido ou o link está incorreto.</p>
        <Link to="/feed" className="mt-6 inline-block rounded-xl bg-cm-sage px-5 py-2.5 text-sm font-semibold text-white hover:bg-cm-sage-dark">Ver todos os anúncios</Link>
      </div>
    );
  }

  const hint = anuncioImageHint(anuncio.tipo);
  const gradient = hintGradients[hint] ?? "from-cm-brown/60 to-cm-ink";
  const fotoUrl = anuncio.fotos?.[0]?.url ?? null;
  const categoriaNome = anuncio.categoria?.nome ?? "—";
  const tipoLabel = anuncio.tipo != null ? (TIPO_LABEL[anuncio.tipo] ?? anuncio.tipo) : "—";
  const vendedorNome = anuncio.usuario?.nome ?? "Anunciante";
  const telefone = anuncio.usuario?.telefone ?? null;
  const dataRef = anuncio.publicadoEm ?? anuncio.createdAt;

  return (
    <div className="bg-cm-cream min-h-screen">
      {/* breadcrumb */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <Link to="/feed" className="inline-flex items-center gap-1 text-sm font-medium text-cm-sage-dark hover:underline">
          ← Voltar ao feed
        </Link>
      </div>

      {/* conteúdo principal */}
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">

          {/* coluna esquerda — foto */}
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-cm-cream/50 lg:aspect-auto lg:min-h-[480px]">
            {fotoUrl ? (
              <img src={fotoUrl} alt={anuncio.titulo} className="h-full w-full object-cover" />
            ) : (
              <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`} aria-hidden>
                <span className="text-3xl font-bold text-white/90 drop-shadow-md">{categoriaNome}</span>
              </div>
            )}
            <span className="absolute left-4 top-4 rounded-full bg-cm-card/95 px-3 py-1 text-xs font-semibold text-cm-brown shadow-sm backdrop-blur-sm">
              {categoriaNome}
            </span>
          </div>

          {/* coluna direita — informações */}
          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-wide text-cm-brown/50">{tipoLabel}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-cm-ink">{anuncio.titulo}</h1>
            <p className="mt-3 text-4xl font-bold text-cm-brown">{formatPrice(anuncio.preco, anuncio.moeda || "BRL")}</p>
            <p className="mt-1 text-xs text-cm-brown/50">Publicado em {formatDate(dataRef)}</p>

            {/* descrição */}
            <div className="mt-6 rounded-xl border border-cm-brown/10 bg-white p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-cm-brown/50 mb-2">Descrição</h2>
              <p className="whitespace-pre-wrap leading-relaxed text-cm-ink/90 text-sm">{anuncio.descricao}</p>
            </div>

            {/* vendedor */}
            <div className="mt-4 rounded-xl border border-cm-brown/10 bg-white p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-cm-brown/50 mb-3">Vendedor</h2>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cm-sage/20 text-cm-sage-dark font-bold text-sm flex-shrink-0">
                  {vendedorNome.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-cm-ink">{vendedorNome}</p>
                  {telefone && (
                    <a href={`tel:${telefone}`} className="mt-0.5 flex items-center gap-1 text-sm text-cm-sage-dark hover:underline">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      {telefone}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* botão */}
            <div className="mt-6">
              <Link
                to="/chat"
                className="block w-full rounded-xl bg-cm-sage px-5 py-3.5 text-center text-sm font-semibold text-white shadow-md shadow-cm-sage/20 hover:bg-cm-sage-dark transition-colors"
              >
                Entrar em contato
              </Link>
            </div>
          </div>
        </div>

        {/* outros anúncios */}
        {outros.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-cm-ink mb-6">Outros anúncios no condomínio</h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {outros.map(a => (
                <ListingCard key={a.id} {...mapAnuncioToListingCard(a)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
