import { Link } from "react-router-dom";

export function ChatPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-cm-ink">Mensagens</h1>
      <p className="mt-1 text-sm text-cm-brown/70">
        Suas conversas com anunciantes aparecerão aqui.
      </p>

      <div className="mt-8 rounded-xl border border-dashed border-cm-brown/20 bg-cm-card p-12 text-center shadow-[var(--shadow-cm-card)]">
        <p className="text-cm-brown/75">
          Nenhuma conversa ainda. Entre em contato a partir de um anúncio no
          feed.
        </p>
        <Link
          to="/feed"
          className="mt-6 inline-flex rounded-xl bg-cm-sage px-5 py-2.5 text-sm font-semibold text-white hover:bg-cm-sage-dark"
        >
          Ver anúncios
        </Link>
      </div>
    </div>
  );
}
