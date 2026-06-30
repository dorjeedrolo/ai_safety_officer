import { Card, CardBody, CardHeader, CardTitle, ProgressBar, PageHeader, ModulePage, BarChart } from "../components/ui";

const ANALYTICS = {
  inspections: [
    { label: "Jan", value: 12 }, { label: "Feb", value: 18 }, { label: "Mar", value: 15 },
    { label: "Apr", value: 22 }, { label: "May", value: 19 }, { label: "Jun", value: 27 },
  ],
  industries: [
    { label: "Construction", value: 38 }, { label: "Mfg.", value: 24 }, { label: "Hospitality", value: 16 },
    { label: "Agri.", value: 12 }, { label: "Mining", value: 10 },
  ],
};

export default function Analytics({ onNavigate }) {
  return (
    <ModulePage activeId="analytics" onNavigate={onNavigate} onNewChat={() => onNavigate("chat")}>
      <PageHeader eyebrow="Reporting" title="Analytics" description="National OHS indicators, updated from inspection and incident records." />

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card><CardBody><p className="text-xs text-ink-500 mb-1">Total Inspections</p><p className="font-display text-2xl font-semibold text-ink-900">113</p></CardBody></Card>
        <Card accent="maroon"><CardBody><p className="text-xs text-ink-500 mb-1">Accidents</p><p className="font-display text-2xl font-semibold text-ink-900">9</p></CardBody></Card>
        <Card><CardBody><p className="text-xs text-ink-500 mb-1">Occupational Diseases</p><p className="font-display text-2xl font-semibold text-ink-900">3</p></CardBody></Card>
        <Card accent="sage"><CardBody><ProgressBar value={78} label="Compliance Rate" /></CardBody></Card>
        <Card><CardBody><p className="text-xs text-ink-500 mb-1">Foreign Workers</p><p className="font-display text-2xl font-semibold text-ink-900">1,240</p></CardBody></Card>
        <Card><CardBody><p className="text-xs text-ink-500 mb-1">High Risk Industries</p><p className="font-display text-2xl font-semibold text-ink-900">3</p></CardBody></Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card><CardHeader><CardTitle>Inspections per Month</CardTitle></CardHeader><CardBody><BarChart data={ANALYTICS.inspections} color="#C98A2E" /></CardBody></Card>
        <Card><CardHeader><CardTitle>Inspections by Industry</CardTitle></CardHeader><CardBody><BarChart data={ANALYTICS.industries} color="#7A2E2E" /></CardBody></Card>
      </div>
    </ModulePage>
  );
}
