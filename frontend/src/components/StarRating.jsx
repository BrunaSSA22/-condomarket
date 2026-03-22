export function StarRating({ value = 0, reviewCount }) {
  const rounded = Math.round(value);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="flex text-base leading-none" title={`${value} de 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={
              i <= rounded ? "text-amber-500" : "text-cm-brown/20"
            }
            aria-hidden
          >
            ★
          </span>
        ))}
      </span>
      <span className="text-xs font-medium text-cm-brown/60">
        {value.toFixed(1)}
        {reviewCount != null ? ` (${reviewCount})` : ""}
      </span>
    </div>
  );
}
