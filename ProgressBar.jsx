import { cn } from "../../lib/cn";

/**
 * ProgressBar — used for compliance scores, risk levels, completion.
 * tone auto-derives from value unless overridden.
 */
export default function ProgressBar({ value = 0, label, tone, className }) {
  const pct = Math.max(0, Math.min(100, value));
  const autoTone = pct >= 75 ? "sage" : pct >= 40 ? "saffron" : "maroon";
  const resolvedTone = tone || autoTone;

  const barColor = {
    sage: "bg-sage-500",
    saffron: "bg-saffron-500",
    maroon: "bg-maroon-500",
  }[resolvedTone];

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <div className="flex justify-between items-baseline mb-1.5">
          <span className="text-sm font-medium text-ink-700">{label}</span>
          <span className="font-mono text-sm text-ink-900">{pct}%</span>
        </div>
      )}
      <div className="h-2 w-full bg-paper-100 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-500", barColor)}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
