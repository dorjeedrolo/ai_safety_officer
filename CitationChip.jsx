import { cn } from "../../lib/cn";

/**
 * CitationChip — the signature element of the design system.
 * Renders a legal reference in bracketed monospace, e.g. [OHS Reg. §4.2].
 * Used anywhere the AI cites Bhutanese law, standards, or internal SOPs.
 *
 * source: "law" | "standard" | "internal"  — controls accent color
 */
const sourceStyles = {
  law: "text-maroon-600 bg-maroon-50 border-maroon-100",
  standard: "text-saffron-600 bg-saffron-50 border-saffron-100",
  internal: "text-ink-700 bg-paper-100 border-paper-200",
};

export default function CitationChip({ source = "law", children, onClick, className }) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "inline-flex items-center font-mono text-xs px-2 py-0.5 rounded-sm border",
        "tracking-tight whitespace-nowrap",
        onClick && "hover:brightness-95 cursor-pointer",
        sourceStyles[source],
        className
      )}
    >
      [{children}]
    </Tag>
  );
}
