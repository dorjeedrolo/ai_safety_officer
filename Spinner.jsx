import { cn } from "../../lib/cn";

export function Spinner({ className }) {
  return (
    <div
      className={cn(
        "h-4 w-4 rounded-full border-2 border-paper-200 border-t-saffron-500 animate-spin",
        className
      )}
    />
  );
}

/** TypingDots — used while the AI is composing a response. */
export function TypingDots({ className }) {
  return (
    <div className={cn("flex items-center gap-1 px-1 py-2", className)}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-ink-300 animate-bounce"
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </div>
  );
}
