import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "../components/Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function CadastroPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [telefone, setTelefone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register({
        email,
        senha,
        nome: nome.trim() || undefined,
        telefone: telefone.trim() || undefined,
      });
      navigate("/login", {
        replace: false,
        state: { registered: true },
      });
    } catch (err) {
      const msg =
        err.response?.data?.message ??
        err.message ??
        "Não foi possível cadastrar.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-cm-cream">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-xl border border-cm-brown/10 bg-cm-card p-8 shadow-[var(--shadow-cm-card)]">
          <h1 className="text-center text-2xl font-semibold text-cm-ink">
            Criar conta
          </h1>
          <p className="mt-2 text-center text-sm text-cm-brown/75">
            Cadastre-se no CondoMarket. Sua conta ficará pendente de aprovação.
          </p>
          {error && (
            <p
              className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-center text-sm text-red-800"
              role="alert"
            >
              {error}
            </p>
          )}
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <div>
              <label
                htmlFor="nome"
                className="mb-1 block text-sm font-medium text-cm-brown"
              >
                Nome
              </label>
              <input
                id="nome"
                type="text"
                autoComplete="name"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full rounded-xl border border-cm-brown/15 bg-cm-cream/40 px-4 py-3 text-cm-ink outline-none transition-shadow focus:border-cm-sage focus:bg-white focus:ring-2 focus:ring-cm-sage/25"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-cm-brown"
              >
                E-mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-cm-brown/15 bg-cm-cream/40 px-4 py-3 text-cm-ink outline-none transition-shadow focus:border-cm-sage focus:bg-white focus:ring-2 focus:ring-cm-sage/25"
                placeholder="voce@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="telefone"
                className="mb-1 block text-sm font-medium text-cm-brown"
              >
                Telefone (opcional)
              </label>
              <input
                id="telefone"
                type="tel"
                autoComplete="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                className="w-full rounded-xl border border-cm-brown/15 bg-cm-cream/40 px-4 py-3 text-cm-ink outline-none transition-shadow focus:border-cm-sage focus:bg-white focus:ring-2 focus:ring-cm-sage/25"
                placeholder="(00) 00000-0000"
              />
            </div>
            <div>
              <label
                htmlFor="senha"
                className="mb-1 block text-sm font-medium text-cm-brown"
              >
                Senha
              </label>
              <input
                id="senha"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full rounded-xl border border-cm-brown/15 bg-cm-cream/40 px-4 py-3 text-cm-ink outline-none transition-shadow focus:border-cm-sage focus:bg-white focus:ring-2 focus:ring-cm-sage/25"
                placeholder="Mínimo 8 caracteres"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-xl bg-cm-sage py-3 text-sm font-semibold text-white shadow-md shadow-cm-sage/20 transition-colors hover:bg-cm-sage-dark disabled:opacity-60"
            >
              {loading ? "Enviando…" : "Cadastrar"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-cm-brown/65">
            Já tem conta?{" "}
            <Link
              to="/login"
              className="font-semibold text-cm-sage-dark hover:underline"
            >
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
