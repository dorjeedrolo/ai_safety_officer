import { Card, CardBody, CardHeader, CardTitle, Badge, Button, PageHeader, ModulePage } from "../components/ui";
import { cn } from "../lib/cn";

const INSPECTOR_QUEUE = [
  { id: 1, employer: "Druk Construction Pvt Ltd", industry: "Construction", date: "2026-06-12", status: "Open" },
  { id: 2, employer: "Thimphu Textiles", industry: "Manufacturing", date: "2026-06-18", status: "Closed" },
  { id: 3, employer: "Paro Hotel Group", industry: "Hospitality", date: "2026-06-22", status: "Open" },
];

export default function InspectorDashboard({ onNavigate }) {
  return (
    <ModulePage activeId="inspector" onNavigate={onNavigate} onNewChat={() => onNavigate("chat")}>
      <PageHeader
        eyebrow="Inspector Mode"
        title="Inspector Dashboard"
        description="Your assigned inspections at a glance."
        action={<Button onClick={() => onNavigate("inspection")}>New Inspection</Button>}
      />

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card><CardBody><p className="text-xs text-ink-500 mb-1">Open Cases</p><p className="font-display text-2xl font-semibold text-ink-900">{INSPECTOR_QUEUE.filter((i) => i.status === "Open").length}</p></CardBody></Card>
        <Card><CardBody><p className="text-xs text-ink-500 mb-1">Closed This Month</p><p className="font-display text-2xl font-semibold text-ink-900">{INSPECTOR_QUEUE.filter((i) => i.status === "Closed").length}</p></CardBody></Card>
        <Card><CardBody><p className="text-xs text-ink-500 mb-1">Total Assigned</p><p className="font-display text-2xl font-semibold text-ink-900">{INSPECTOR_QUEUE.length}</p></CardBody></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Assigned Inspections</CardTitle></CardHeader>
        <CardBody className="flex flex-col gap-0">
          {INSPECTOR_QUEUE.map((item, i) => (
            <div key={item.id} className={cn("flex items-center justify-between gap-3 py-3", i < INSPECTOR_QUEUE.length - 1 && "border-b border-paper-200")}>
              <div>
                <p className="text-sm font-medium text-ink-900">{item.employer}</p>
                <p className="text-xs text-ink-500">{item.industry} · {item.date}</p>
              </div>
              <Badge tone={item.status === "Open" ? "maroon" : "sage"}>{item.status}</Badge>
            </div>
          ))}
        </CardBody>
      </Card>
    </ModulePage>
  );
}
