import { Link } from "react-router-dom";
import { Logo } from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function MarketHeader({ searchQuery, onSearchChange }) {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-cm-brown/10 bg-cm-card shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex items-center justify-between gap-4 lg:contents">
          <Logo />
          <div className="flex items-center gap-1 sm:gap-2 lg:order-last lg:shrink-0">
            <button
              type="button"
              className="rounded-xl p-2.5 text-cm-brown/70 transition-colors hover:bg-cm-cream hover:text-cm-brown"
              aria-label="Notificações"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            {isAuthenticated ? (
              <>
              <Link
                to="/chat"
                className="rounded-xl p-2.5 text-cm-brown/70 transition-colors hover:bg-cm-cream hover:text-cm-brown"
                aria-label="Mensagens"
                title="Mensagens"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </Link>
              <Link
                to="/perfil"
                className="rounded-xl p-2 text-cm-brown/70 transition-colors hover:bg-cm-cream hover:text-cm-brown"
                aria-label="Perfil"
                title={user?.nome ?? user?.email ?? "Perfil"}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cm-sage/35 text-sm font-semibold text-cm-brown">
                  {(user?.nome?.[0] ?? user?.email?.[0] ?? "?").toUpperCase()}
                </span>
              </Link>
              </>
            ) : (
              <Link
                to="/login"
                className="rounded-xl px-3 py-2 text-sm font-medium text-cm-brown transition-colors hover:bg-cm-cream"
              >
                Entrar
              </Link>
            )}
            {isAuthenticated && (
              <button
                type="button"
                onClick={logout}
                className="hidden rounded-xl px-3 py-2 text-sm font-medium text-cm-brown/80 hover:bg-cm-cream sm:inline"
              >
                Sair
              </button>
            )}
          </div>
        </div>

        <div className="w-full flex-1 lg:max-w-xl lg:mx-auto">
          <label className="sr-only" htmlFor="market-search">
            Buscar anúncios
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-cm-brown/40">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              id="market-search"
              type="search"
              placeholder="Buscar no CondoMarket..."
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="w-full rounded-xl border border-cm-brown/15 bg-cm-cream/50 py-2.5 pl-10 pr-4 text-sm text-cm-ink placeholder:text-cm-brown/40 outline-none transition-shadow focus:border-cm-sage focus:bg-white focus:ring-2 focus:ring-cm-sage/30"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
