import { useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, CardDescription, Checkbox, Button, ProgressBar, CitationChip, PageHeader, ModulePage } from "../components/ui";

const EMPLOYER_CHECKLIST = [
  { id: "committee", label: "OHS Committee", done: true },
  { id: "risk", label: "Risk Assessment", done: false },
  { id: "drill", label: "Fire Drill", done: false },
  { id: "firstaid", label: "First Aid", done: true },
  { id: "ppe", label: "PPE Training", done: false },
];

export default function EmployerDashboard({ onNavigate }) {
  const [checklist, setChecklist] = useState(EMPLOYER_CHECKLIST);
  const [planReady, setPlanReady] = useState(false);
  const score = Math.round((checklist.filter((c) => c.done).length / checklist.length) * 100);
  const missing = checklist.filter((c) => !c.done);

  return (
    <ModulePage activeId="employer" onNavigate={onNavigate} onNewChat={() => onNavigate("chat")}>
      <PageHeader
        eyebrow="Employer Mode"
        title="Compliance Dashboard"
        description="Track your organization's OHS compliance status and generate a corrective action plan."
      />

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card accent={score >= 75 ? "sage" : score >= 40 ? "saffron" : "maroon"} className="md:col-span-1">
          <CardBody><ProgressBar value={score} label="Compliance Score" /></CardBody>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader><CardTitle>Checklist</CardTitle></CardHeader>
          <CardBody className="flex flex-col gap-2">
            {checklist.map((item) => (
              <Checkbox
                key={item.id}
                label={item.label}
                checked={item.done}
                onChange={() => setChecklist((prev) => prev.map((c) => (c.id === item.id ? { ...c, done: !c.done } : c)))}
              />
            ))}
          </CardBody>
        </Card>
      </div>

      <Button onClick={() => setPlanReady(true)} disabled={missing.length === 0}>Generate Action Plan</Button>

      {planReady && missing.length > 0 && (
        <Card accent="saffron" className="mt-6">
          <CardHeader>
            <CardTitle>Action Plan</CardTitle>
            <CardDescription>{missing.length} item(s) require attention</CardDescription>
          </CardHeader>
          <CardBody className="flex flex-col gap-3">
            {missing.map((item) => (
              <div key={item.id} className="flex items-start gap-2 text-sm text-ink-700">
                <span className="text-maroon-500 mt-0.5">—</span>
                <span>
                  Establish <strong>{item.label}</strong> per <CitationChip source="law">OHS Regulation 2022</CitationChip>.
                </span>
              </div>
            ))}
          </CardBody>
        </Card>
      )}
      {planReady && missing.length === 0 && (
        <p className="text-sm text-sage-600 mt-6">All checklist items complete — no action plan needed.</p>
      )}
    </ModulePage>
  );
}
