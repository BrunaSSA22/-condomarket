import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const emptyForm = {
  title: "",
  description: "",
  price: "",
  category: "Serviço",
  condoName: "",
  tower: "",
};

const inputClass =
  "w-full rounded-xl border border-cm-brown/15 bg-cm-cream/40 px-4 py-3 text-cm-ink outline-none transition-shadow focus:border-cm-sage focus:bg-white focus:ring-2 focus:ring-cm-sage/25";

export function CreateListingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/feed", { replace: false });
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-cm-ink">
        Criar anúncio
      </h1>
      <p className="mt-2 text-cm-brown/75">
        Publique ofertas para moradores do condomínio.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-xl border border-cm-brown/10 bg-cm-card p-6 shadow-[0_4px_24px_-4px_rgb(61_43_31/0.08),0_2px_8px_-2px_rgb(61_43_31/0.06)] sm:p-8"
      >
        <div>
          <label
            htmlFor="title"
            className="mb-1 block text-sm font-medium text-cm-brown"
          >
            Título
          </label>
          <input
            id="title"
            required
            value={form.title}
            onChange={update("title")}
            className={inputClass}
            placeholder="Ex.: Vaga coberta — Bloco A"
          />
        </div>
        <div>
          <label
            htmlFor="description"
            className="mb-1 block text-sm font-medium text-cm-brown"
          >
            Descrição
          </label>
          <textarea
            id="description"
            required
            rows={5}
            value={form.description}
            onChange={update("description")}
            className={`${inputClass} resize-y`}
            placeholder="Detalhes, condições e forma de contato..."
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="price"
              className="mb-1 block text-sm font-medium text-cm-brown"
            >
              Preço (R$)
            </label>
            <input
              id="price"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={update("price")}
              className={inputClass}
              placeholder="0"
            />
          </div>
          <div>
            <label
              htmlFor="category"
              className="mb-1 block text-sm font-medium text-cm-brown"
            >
              Categoria
            </label>
            <select
              id="category"
              value={form.category}
              onChange={update("category")}
              className={inputClass}
            >
              <option>Garagem</option>
              <option>Aluguel</option>
              <option>Serviço</option>
              <option>Móveis</option>
              <option>Outro</option>
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="condoName"
              className="mb-1 block text-sm font-medium text-cm-brown"
            >
              Condomínio
            </label>
            <input
              id="condoName"
              required
              value={form.condoName}
              onChange={update("condoName")}
              className={inputClass}
              placeholder="Nome do condomínio"
            />
          </div>
          <div>
            <label
              htmlFor="tower"
              className="mb-1 block text-sm font-medium text-cm-brown"
            >
              Bloco / torre (opcional)
            </label>
            <input
              id="tower"
              value={form.tower}
              onChange={update("tower")}
              className={inputClass}
              placeholder="Ex.: Torre 2"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            className="rounded-xl bg-cm-sage px-5 py-3 text-sm font-semibold text-white shadow-md shadow-cm-sage/20 hover:bg-cm-sage-dark"
          >
            Publicar anúncio
          </button>
          <Link
            to="/feed"
            className="inline-flex items-center rounded-xl border border-cm-brown/15 px-5 py-3 text-sm font-semibold text-cm-brown hover:bg-cm-cream"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}
