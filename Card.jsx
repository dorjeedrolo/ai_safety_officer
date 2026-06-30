import { cn } from "../../lib/cn";

const accentBar = {
  none: "",
  saffron: "border-t-2 border-t-saffron-500",
  maroon: "border-t-2 border-t-maroon-500",
  sage: "border-t-2 border-t-sage-500",
  ink: "border-t-2 border-t-ink-900",
};

/**
 * Card — base surface. `accent` adds a top accent bar to signal
 * the category of content (risk = maroon, compliance = sage, etc).
 */
export default function Card({ accent = "none", className, children, ...props }) {
  return (
    <div
      className={cn(
        "bg-paper-50 border border-paper-200 rounded-lg shadow-card",
        accentBar[accent],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn("px-5 pt-4 pb-2", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }) {
  return (
    <h3
      className={cn("font-display text-lg font-semibold text-ink-900", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn("text-sm text-ink-500 mt-1", className)} {...props}>
      {children}
    </p>
  );
}

export function CardBody({ className, children, ...props }) {
  return (
    <div className={cn("px-5 py-3", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "px-5 py-3 border-t border-paper-200 flex items-center gap-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
