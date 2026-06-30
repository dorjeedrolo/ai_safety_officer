import { cn } from "../../lib/cn";

const tones = {
  neutral: "bg-paper-100 text-ink-700",
  saffron: "bg-saffron-100 text-saffron-600",
  maroon: "bg-maroon-100 text-maroon-600",
  sage: "bg-sage-100 text-sage-600",
  ink: "bg-ink-900 text-paper-0",
};

/** Badge — status / severity / category label. */
export default function Badge({ tone = "neutral", className, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
