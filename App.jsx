import { useState } from "react";
import Landing from "./pages/Landing";
import Chat from "./pages/Chat";
import KnowledgeBase from "./pages/KnowledgeBase";
import RiskAssessment from "./pages/RiskAssessment";
import Inspection from "./pages/Inspection";
import Investigation from "./pages/Investigation";
import EmployerDashboard from "./pages/EmployerDashboard";
import InspectorDashboard from "./pages/InspectorDashboard";
import Analytics from "./pages/Analytics";

export default function App() {
  const [view, setView] = useState("landing");
  const go = (id) => setView(id || "chat");

  return (
    <div className="relative">
      {view === "landing" && <Landing onAsk={() => setView("chat")} onQuickAction={go} onNavigate={go} />}
      {view === "chat" && <Chat onNavigate={go} />}
      {view === "knowledge" && <KnowledgeBase onNavigate={go} />}
      {view === "risk" && <RiskAssessment onNavigate={go} />}
      {view === "inspection" && <Inspection onNavigate={go} />}
      {view === "investigation" && <Investigation onNavigate={go} />}
      {view === "employer" && <EmployerDashboard onNavigate={go} />}
      {view === "inspector" && <InspectorDashboard onNavigate={go} />}
      {view === "analytics" && <Analytics onNavigate={go} />}

      <button
        onClick={() => setView("landing")}
        className="fixed bottom-4 right-4 z-40 text-xs px-3 py-1.5 rounded-full shadow-raised bg-ink-900 text-paper-0/90 hover:bg-ink-700 transition-colors"
      >
        🛡 Home
      </button>
    </div>
  );
}
