import { cn } from "../../lib/cn";

export default function Select({ label, options = [], className, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-ink-700">{label}</label>}
      <select
        className={cn(
          "h-10 px-3 rounded-md border border-paper-200 bg-paper-0 text-sm text-ink-900",
          "hover:border-ink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500",
          className
        )}
        {...props}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
