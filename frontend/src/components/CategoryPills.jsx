const base =
  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200";

/**
 * @param {{ label: string, value: string | null }[]} options — value null = “Todos”
 * @param {string | null} activeValue
 */
export function CategoryPills({ options, activeValue, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {options.map((opt) => {
        const isActive =
          (opt.value === null && activeValue === null) ||
          (opt.value !== null && opt.value === activeValue);
        return (
          <button
            key={opt.value ?? "__todos__"}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`${base} ${
              isActive
                ? "bg-cm-sage text-white shadow-md shadow-cm-sage/25"
                : "border border-cm-brown/10 bg-cm-card text-cm-brown shadow-[0_4px_24px_-4px_rgb(61_43_31/0.08)] hover:border-cm-sage/40"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
