import { forwardRef } from "react";
import { cn } from "../../lib/cn";

export const Input = forwardRef(function Input(
  { className, label, hint, error, id, ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-ink-700">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={cn(
          "h-10 px-3 rounded-md border bg-paper-0 text-sm text-ink-900",
          "placeholder:text-ink-300 transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500",
          error ? "border-maroon-500" : "border-paper-200 hover:border-ink-300",
          className
        )}
        {...props}
      />
      {hint && !error && <span className="text-xs text-ink-500">{hint}</span>}
      {error && <span className="text-xs text-maroon-600">{error}</span>}
    </div>
  );
});

export const Textarea = forwardRef(function Textarea(
  { className, label, hint, error, id, ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-ink-700">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        className={cn(
          "px-3 py-2 rounded-md border bg-paper-0 text-sm text-ink-900 min-h-[88px]",
          "placeholder:text-ink-300 transition-colors resize-y",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500",
          error ? "border-maroon-500" : "border-paper-200 hover:border-ink-300",
          className
        )}
        {...props}
      />
      {hint && !error && <span className="text-xs text-ink-500">{hint}</span>}
      {error && <span className="text-xs text-maroon-600">{error}</span>}
    </div>
  );
});
