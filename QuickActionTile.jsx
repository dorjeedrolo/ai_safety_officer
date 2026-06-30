import { cn } from "../../lib/cn";

/** QuickActionTile — single tappable action on the homepage grid. */
export default function QuickActionTile({ emoji, label, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex flex-col items-start gap-2.5 p-4 rounded-lg border border-paper-200",
        "bg-paper-50 hover:bg-paper-0 hover:border-saffron-500/60 hover:shadow-card",
        "transition-all duration-150 text-left",
        className
      )}
    >
      <span className="text-xl">{emoji}</span>
      <span className="text-sm font-medium text-ink-900 group-hover:text-saffron-600 transition-colors">
        {label}
      </span>
    </button>
  );
}
