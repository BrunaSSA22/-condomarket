import { useCallback, useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../api/client.js";
import { ListingCard } from "../components/ListingCard.jsx";
import { CategoryPills } from "../components/CategoryPills.jsx";
import { mapAnuncioToListingCard } from "../utils/mapAnuncioToListingCard.js";

const BUSCA_DEBOUNCE_MS = 400;

export function FeedPage() {
  const { searchQuery = "" } = useOutletContext() ?? {};
  const [debouncedBusca, setDebouncedBusca] = useState("");

  const [categorias, setCategorias] = useState([]);
  const [categorySlug, setCategorySlug] = useState(null);

  const [anuncios, setAnuncios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedBusca(searchQuery.trim());
    }, BUSCA_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get("/api/categorias");
        if (cancelled) return;
        if (data?.success && Array.isArray(data.data?.categorias)) {
          setCategorias(data.data.categorias);
        } else {
          setCategorias([]);
        }
      } catch {
        if (!cancelled) setCategorias([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const fetchAnuncios = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { pagina: 1, limite: 24 };
      if (categorySlug) {
        params.categoria = categorySlug;
      }
      if (debouncedBusca) {
        params.busca = debouncedBusca;
      }
      const { data } = await api.get("/api/anuncios", { params });
      if (!data?.success) {
        throw new Error(data?.message ?? "Resposta inválida da API.");
      }
      setAnuncios(data.data?.anuncios ?? []);
    } catch (e) {
      setAnuncios([]);
      setError(
        e.response?.data?.message ??
          e.message ??
          "Não foi possível carregar os anúncios.",
      );
    } finally {
      setLoading(false);
    }
  }, [categorySlug, debouncedBusca]);

  useEffect(() => {
    fetchAnuncios();
  }, [fetchAnuncios]);

  const categoryOptions = useMemo(
    () => [
      { label: "Todos", value: null },
      ...categorias.map((c) => ({
        label: c.nome,
        value: c.slug,
      })),
    ],
    [categorias],
  );

  const listings = useMemo(
    () => anuncios.map(mapAnuncioToListingCard),
    [anuncios],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-6 border-b border-cm-brown/10 pb-4">
        <CategoryPills
          options={categoryOptions}
          activeValue={categorySlug}
          onChange={setCategorySlug}
        />
      </div>

      {loading && (
        <div
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-cm-brown/10 bg-cm-card py-16 text-cm-brown/70 shadow-[0_4px_24px_-4px_rgb(61_43_31/0.08)]"
          role="status"
          aria-live="polite"
        >
          <span className="h-10 w-10 animate-spin rounded-full border-2 border-cm-sage border-t-transparent" />
          <p className="text-sm font-medium">Carregando anúncios…</p>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50/80 p-6 text-center">
          <p className="text-sm text-red-900">{error}</p>
          <button
            type="button"
            onClick={() => fetchAnuncios()}
            className="mt-4 rounded-xl bg-cm-sage px-4 py-2 text-sm font-semibold text-white hover:bg-cm-sage-dark"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && listings.length === 0 && (
        <p className="rounded-xl border border-cm-brown/10 bg-cm-card p-8 text-center text-cm-brown/75 shadow-[0_4px_24px_-4px_rgb(61_43_31/0.08)]">
          Nenhum anúncio encontrado
        </p>
      )}

      {!loading && !error && listings.length > 0 && (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {listings.map((listing) => (
            <li key={listing.id}>
              <ListingCard listing={listing} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
