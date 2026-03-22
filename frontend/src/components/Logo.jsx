import { Link } from "react-router-dom";

export function Logo({ to = "/feed", className = "" }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-2.5 shrink-0 ${className}`}
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-cm-sage text-cm-brown shadow-sm"
        aria-hidden
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-cm-brown"
        >
          <path
            d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9 8.5h6l-1.5 2h-3L9 8.5z"
            fill="currentColor"
            opacity="0.85"
          />
        </svg>
      </span>
      <span className="text-xl font-semibold tracking-tight text-cm-brown">
        CondoMarket
      </span>
    </Link>
  );
}
