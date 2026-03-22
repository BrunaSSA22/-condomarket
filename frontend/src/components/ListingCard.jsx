import { Link } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice.js";
import { StarRating } from "./StarRating.jsx";

const hintGradients = {
  garage: "from-cm-brown/80 to-cm-ink",
  apartment: "from-cm-sage-dark to-cm-sage",
  service: "from-violet-600/90 to-purple-800/90",
  furniture: "from-amber-600/90 to-orange-800/90",
};

export function ListingCard({ listing }) {
  const gradient = hintGradients[listing.imageHint] ?? "from-cm-brown/60 to-cm-ink";
  const rating = listing.rating ?? 0;
  const reviewCount = listing.reviewCount;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-cm-card shadow-[0_4px_24px_-4px_rgb(61_43_31/0.08),0_2px_8px_-2px_rgb(61_43_31/0.06)] transition-shadow duration-300 hover:shadow-lg hover:shadow-cm-brown/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-cm-cream/50">
        <Link to={`/anuncio/${listing.id}`} className="block h-full w-full">
          {listing.imageUrl ? (
            <img
              src={listing.imageUrl}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <>
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-500 group-hover:scale-105`}
                aria-hidden
              />
              <div className="absolute inset-0 flex items-center justify-center p-4 opacity-30">
                <span className="text-4xl font-bold text-white drop-shadow-lg">
                  {listing.category}
                </span>
              </div>
            </>
          )}
          <span className="absolute left-3 top-3 z-[1] rounded-full bg-cm-card/95 px-3 py-1 text-xs font-semibold text-cm-brown shadow-sm backdrop-blur-sm">
            {listing.category}
          </span>
        </Link>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-xs font-medium text-cm-brown/70">
          {listing.condoName}
          {listing.tower && listing.tower !== "—" ? ` · ${listing.tower}` : ""}
        </p>
        <Link to={`/anuncio/${listing.id}`}>
          <h2 className="line-clamp-2 text-base font-semibold leading-snug text-cm-ink transition-colors group-hover:text-cm-sage-dark">
            {listing.title}
          </h2>
        </Link>
        <StarRating value={rating} reviewCount={reviewCount} />
        <p className="text-xl font-bold text-cm-brown">
          {formatPrice(listing.price, listing.currency)}
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-1 sm:flex-row">
          <Link
            to={`/anuncio/${listing.id}`}
            className="inline-flex flex-1 items-center justify-center rounded-xl border border-cm-brown/15 bg-cm-cream/40 px-4 py-2.5 text-center text-sm font-semibold text-cm-brown transition-colors hover:border-cm-sage hover:bg-cm-sage/15"
          >
            Ver detalhes
          </Link>
          <Link
            to="/chat"
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-cm-sage px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cm-sage-dark"
          >
            Entrar em contato
          </Link>
        </div>
      </div>
    </article>
  );
}
