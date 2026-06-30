import { cn } from "../../lib/cn";

export default function Checkbox({ label, className, ...props }) {
  return (
    <label className={cn("inline-flex items-center gap-2 text-sm text-ink-700 cursor-pointer", className)}>
      <input
        type="checkbox"
        className={cn(
          "h-4 w-4 rounded-sm border border-paper-200 accent-saffron-500",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500"
        )}
        {...props}
      />
      {label}
    </label>
  );
}
