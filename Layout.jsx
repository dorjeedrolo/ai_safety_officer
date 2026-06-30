import Sidebar from "./Sidebar";
import Badge from "./Badge";
import { cn } from "../../lib/cn";

/** PageHeader — consistent header used at the top of every module page. */
export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
      <div>
        {eyebrow && (
          <Badge tone="saffron" className="mb-2">
            {eyebrow}
          </Badge>
        )}
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink-900">{title}</h1>
        {description && <p className="text-ink-500 mt-1.5 max-w-xl text-sm">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** ModulePage — shared shell: sidebar + scrollable content area used by every module. */
export function ModulePage({ activeId, onNavigate, onNewChat, children }) {
  return (
    <div className="min-h-screen flex bg-paper-0">
      <Sidebar
        activeId={activeId}
        onSelect={onNavigate}
        onNewChat={onNewChat}
        recentChats={[]}
        darkMode={false}
        onToggleDark={() => {}}
        className="hidden lg:flex"
      />
      <main className="flex-1 overflow-y-auto px-6 md:px-10 py-10 max-w-5xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}

/** BarChart — minimal inline bar chart, no charting library dependency. */
export function BarChart({ data, valueKey = "value", labelKey = "label", color = "#C98A2E", height = 160, className }) {
  const max = Math.max(...data.map((d) => d[valueKey]), 1);
  return (
    <div className={cn("flex items-end gap-3", className)} style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2">
          <span className="font-mono text-xs text-ink-700">{d[valueKey]}</span>
          <div
            className="w-full rounded-t-sm transition-all duration-500"
            style={{ height: `${(d[valueKey] / max) * (height - 40)}px`, background: color }}
          />
          <span className="text-xs text-ink-500 text-center">{d[labelKey]}</span>
        </div>
      ))}
    </div>
  );
}
