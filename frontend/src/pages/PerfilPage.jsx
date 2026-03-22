import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function PerfilPage() {
  const { user, logout } = useAuth();

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-cm-ink">Perfil</h1>
      <p className="mt-1 text-sm text-cm-brown/70">
        Dados da sua conta CondoMarket.
      </p>

      <div className="mt-8 space-y-4 rounded-xl border border-cm-brown/10 bg-cm-card p-6 shadow-[var(--shadow-cm-card)]">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-cm-brown/50">
            Nome
          </p>
          <p className="mt-1 text-cm-ink">{user?.nome ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-cm-brown/50">
            E-mail
          </p>
          <p className="mt-1 text-cm-ink">{user?.email ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-cm-brown/50">
            Status
          </p>
          <p className="mt-1 capitalize text-cm-ink">
            {user?.status?.toLowerCase() ?? "—"}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-cm-brown/10 pt-6">
          <Link
            to="/feed"
            className="rounded-xl border border-cm-brown/15 px-4 py-2.5 text-sm font-medium text-cm-brown hover:bg-cm-cream"
          >
            Ir ao feed
          </Link>
          <button
            type="button"
            onClick={logout}
            className="rounded-xl bg-cm-brown px-4 py-2.5 text-sm font-semibold text-white hover:bg-cm-ink"
          >
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  );
}
