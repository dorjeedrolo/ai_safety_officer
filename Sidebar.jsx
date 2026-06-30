import { Plus, Moon, Sun, Shield } from "lucide-react";
import { cn } from "../../lib/cn";

const NAV_ITEMS = [
  { id: "chat", label: "AI Chat", emoji: "💬" },
  { id: "knowledge", label: "Knowledge Base", emoji: "📚" },
  { id: "risk", label: "Risk Assessment", emoji: "🦺" },
  { id: "inspection", label: "Inspection", emoji: "📋" },
  { id: "investigation", label: "Investigation", emoji: "⚠" },
  { id: "employer", label: "Employer Dashboard", emoji: "👷" },
  { id: "inspector", label: "Inspector Dashboard", emoji: "🔍" },
  { id: "analytics", label: "Analytics", emoji: "📈" },
];

/** Sidebar — primary navigation rail. */
export default function Sidebar({
  activeId,
  onSelect,
  onNewChat,
  recentChats = [],
  darkMode,
  onToggleDark,
  className,
}) {
  return (
    <aside
      className={cn(
        "flex flex-col h-full w-64 bg-ink-900 text-paper-0 shrink-0",
        className
      )}
    >
      <div className="flex items-center gap-2 px-4 pt-5 pb-4">
        <Shield size={20} className="text-saffron-500" />
        <span className="font-display font-semibold text-base">AI Safety Officer</span>
      </div>

      <div className="px-3">
        <button
          onClick={onNewChat}
          className={cn(
            "w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium",
            "border border-paper-0/15 hover:bg-paper-0/10 transition-colors"
          )}
        >
          <Plus size={16} />
          New Chat
        </button>
      </div>

      {recentChats.length > 0 && (
        <div className="px-4 pt-5 pb-1">
          <span className="text-xs uppercase tracking-wide text-paper-0/40">Recent Chats</span>
          <div className="mt-2 flex flex-col gap-0.5">
            {recentChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onSelect?.(chat.id)}
                className="text-left text-sm text-paper-0/80 hover:text-paper-0 hover:bg-paper-0/10 rounded-md px-2 py-1.5 truncate transition-colors"
              >
                {chat.title}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="h-px bg-paper-0/10 mx-3 mt-3" />

      <nav className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-0.5">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect?.(item.id)}
            className={cn(
              "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors text-left",
              activeId === item.id
                ? "bg-saffron-500/15 text-saffron-500 font-medium"
                : "text-paper-0/75 hover:bg-paper-0/10 hover:text-paper-0"
            )}
          >
            <span>{item.emoji}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="h-px bg-paper-0/10 mx-3" />

      <button
        onClick={onToggleDark}
        className="flex items-center gap-2.5 px-3 py-3 mx-3 my-2 rounded-md text-sm text-paper-0/75 hover:bg-paper-0/10 hover:text-paper-0 transition-colors"
      >
        {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </aside>
  );
}
