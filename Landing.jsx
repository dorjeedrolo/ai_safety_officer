import { useState } from "react";
import { ArrowUp, Paperclip, Camera, Mic } from "lucide-react";
import {
  Sidebar,
  QuickActionTile,
  CitationChip,
} from "../components/ui";
import { cn } from "../lib/cn";

const QUICK_ACTIONS = [
  { id: "risk", emoji: "🦺", label: "Risk Assessment" },
  { id: "inspection", emoji: "🔍", label: "Workplace Inspection" },
  { id: "investigation", emoji: "⚠", label: "Accident Investigation" },
  { id: "knowledge", emoji: "📚", label: "Labour Laws" },
  { id: "chat", emoji: "🏗", label: "Construction Safety" },
  { id: "chat", emoji: "🧪", label: "Chemical Safety" },
  { id: "chat", emoji: "📋", label: "Toolbox Talk" },
  { id: "chat", emoji: "📄", label: "Generate SOP" },
];

const SAMPLE_CITATIONS = [
  { source: "law", label: "Labour & Employment Act 2007, §27" },
  { source: "standard", label: "ISO 45001:2018" },
  { source: "internal", label: "Inspection SOP §3.1" },
];

/** Ridgeline — thin contour-line motif referencing Himalayan topography. */
function Ridgeline({ className }) {
  return (
    <svg
      viewBox="0 0 1200 220"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 170 L90 110 L150 150 L230 60 L300 130 L370 90 L460 160 L540 70 L620 140 L700 40 L790 120 L870 80 L960 150 L1050 95 L1130 135 L1200 100"
        fill="none"
        stroke="var(--color-paper-200)"
        strokeWidth="1.5"
      />
      <path
        d="M0 200 L100 150 L180 190 L260 110 L340 175 L420 130 L500 195 L590 105 L670 180 L760 90 L850 165 L940 120 L1030 185 L1110 135 L1200 170"
        fill="none"
        stroke="var(--color-saffron-100)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function Landing({ onAsk, onQuickAction, onNavigate }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    onAsk?.(query.trim());
  }

  return (
    <div className="min-h-screen flex bg-paper-0">
      <Sidebar
        activeId="home"
        onSelect={onNavigate}
        onNewChat={() => onAsk?.("")}
        recentChats={[
          { id: "1", title: "Scaffolding inspection — Thimphu site" },
          { id: "2", title: "PPE matrix for chemical plant" },
        ]}
        darkMode={false}
        onToggleDark={() => {}}
        className="hidden lg:flex"
      />

      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-paper-200">
          <Ridgeline className="absolute bottom-0 left-0 w-full h-28 md:h-36 opacity-80" />

          <div className="relative px-6 md:px-10 pt-20 pb-28 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium font-mono tracking-wide text-saffron-600 bg-saffron-50 border border-saffron-100 rounded-full px-3 py-1">
              🛡 AI Safety Officer Bhutan
            </span>

            <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink-900 leading-tight text-balance">
              Your intelligent occupational
              <br className="hidden md:block" /> health &amp; safety assistant
            </h1>

            <p className="text-ink-500 max-w-lg">
              Every answer is sourced — cross-checked against Bhutan's Labour Act,
              OHS Regulation, and international standards before it reaches you.
            </p>

            <form
              onSubmit={handleSubmit}
              className="w-full max-w-xl mt-2 bg-paper-50 border border-paper-200 rounded-lg shadow-raised flex items-center gap-2 px-3 py-2.5"
            >
              <button type="button" className="text-ink-500 hover:text-ink-900 p-1.5 transition-colors" aria-label="Attach file">
                <Paperclip size={18} />
              </button>
              <button type="button" className="text-ink-500 hover:text-ink-900 p-1.5 transition-colors" aria-label="Attach photo">
                <Camera size={18} />
              </button>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything about workplace safety..."
                className="flex-1 bg-transparent text-sm text-ink-900 placeholder:text-ink-300 focus:outline-none py-1.5"
              />
              <button type="button" className="text-ink-500 hover:text-ink-900 p-1.5 transition-colors" aria-label="Voice input">
                <Mic size={18} />
              </button>
              <button
                type="submit"
                disabled={!query.trim()}
                className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center transition-colors shrink-0",
                  query.trim() ? "bg-saffron-500 text-paper-0 hover:bg-saffron-600" : "bg-paper-100 text-ink-300"
                )}
                aria-label="Send"
              >
                <ArrowUp size={16} />
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-1">
              <span className="text-xs text-ink-300 mr-1">Sourced from</span>
              {SAMPLE_CITATIONS.map((c) => (
                <CitationChip key={c.label} source={c.source}>{c.label}</CitationChip>
              ))}
            </div>
          </div>
        </section>

        {/* Quick actions */}
        <section className="px-6 md:px-10 py-12 max-w-4xl mx-auto w-full">
          <h2 className="font-display text-xl font-semibold text-ink-900 mb-1">Quick Actions</h2>
          <p className="text-sm text-ink-500 mb-5">Jump straight into a task instead of typing it out.</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {QUICK_ACTIONS.map((action, i) => (
              <QuickActionTile
                key={action.label + i}
                emoji={action.emoji}
                label={action.label}
                onClick={() => onQuickAction?.(action.id)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
