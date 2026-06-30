import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";

export const EXPERTS = [
  { id: "general", label: "General OHS", emoji: "🟢" },
  { id: "construction", label: "Construction Safety", emoji: "🦺" },
  { id: "electrical", label: "Electrical Safety", emoji: "⚡" },
  { id: "chemical", label: "Chemical Safety", emoji: "🧪" },
  { id: "fire", label: "Fire Safety", emoji: "🔥" },
  { id: "machine", label: "Machine Safety", emoji: "🏗" },
  { id: "health", label: "Occupational Health", emoji: "🏥" },
  { id: "law", label: "Labour Law", emoji: "📚" },
  { id: "employer", label: "Employer Compliance", emoji: "👷" },
  { id: "inspector", label: "Labour Inspector", emoji: "🔍" },
  { id: "risk", label: "Risk Assessment", emoji: "📋" },
  { id: "investigation", label: "Accident Investigation", emoji: "🚑" },
  { id: "training", label: "Safety Training", emoji: "🎓" },
  { id: "foreign", label: "Foreign Workers", emoji: "🌍" },
];

/** ExpertSelector — dropdown for switching the active AI specialist mode. */
export default function ExpertSelector({ value, onChange, className }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = EXPERTS.find((e) => e.id === value) || EXPERTS[0];

  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className={cn("relative", className)} ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex items-center gap-2 h-9 px-3 rounded-md border border-paper-200",
          "bg-paper-0 text-sm font-medium text-ink-900 hover:border-ink-300 transition-colors"
        )}
      >
        <span>{current.emoji}</span>
        <span>{current.label}</span>
        <ChevronDown size={14} className="text-ink-500" />
      </button>
      {open && (
        <div
          className={cn(
            "absolute left-0 mt-1.5 w-64 max-h-80 overflow-y-auto z-20",
            "bg-paper-0 border border-paper-200 rounded-md shadow-raised py-1"
          )}
        >
          {EXPERTS.map((expert) => (
            <button
              key={expert.id}
              onClick={() => {
                onChange?.(expert.id);
                setOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 text-sm text-left transition-colors",
                expert.id === value
                  ? "bg-saffron-50 text-saffron-600 font-medium"
                  : "text-ink-700 hover:bg-paper-50"
              )}
            >
              <span>{expert.emoji}</span>
              <span>{expert.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
