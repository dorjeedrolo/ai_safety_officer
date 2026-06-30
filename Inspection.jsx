import { useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, CardDescription, CardFooter, Input, Textarea, Select, Button, CitationChip, PageHeader, ModulePage } from "../components/ui";

export default function Inspection({ onNavigate }) {
  const [form, setForm] = useState({ employer: "", date: "", industry: "Construction", workers: "", hazards: "", recommendations: "" });
  const [notice, setNotice] = useState(false);
  const [report, setReport] = useState(false);
  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <ModulePage activeId="inspection" onNavigate={onNavigate} onNewChat={() => onNavigate("chat")}>
      <PageHeader
        eyebrow="Inspector Mode"
        title="Workplace Inspection"
        description="Record findings from a site visit, then generate a formal notice or inspection report citing the applicable law."
      />

      <Card className="mb-6">
        <CardBody className="grid md:grid-cols-2 gap-4">
          <Input label="Employer" placeholder="e.g. Druk Construction Pvt Ltd" value={form.employer} onChange={set("employer")} />
          <Input label="Inspection Date" type="date" value={form.date} onChange={set("date")} />
          <Select label="Industry" options={["Construction", "Manufacturing", "Hospitality", "Agriculture", "Mining"]} value={form.industry} onChange={set("industry")} />
          <Input label="Number of Workers" type="number" placeholder="e.g. 24" value={form.workers} onChange={set("workers")} />
          <Textarea label="Hazards Observed" className="md:col-span-2" placeholder="Describe hazards observed on-site..." value={form.hazards} onChange={set("hazards")} />
          <Textarea label="Recommendations" className="md:col-span-2" placeholder="Corrective actions required..." value={form.recommendations} onChange={set("recommendations")} />
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-ink-700 mb-1.5 block">Photos</label>
            <div className="border border-dashed border-paper-200 rounded-md px-4 py-6 text-center text-sm text-ink-300">
              Drop inspection photos here — AI will flag unsafe PPE, scaffolding issues, electrical hazards, and more
            </div>
          </div>
        </CardBody>
        <CardFooter className="flex-wrap">
          <Button onClick={() => setNotice(true)} disabled={!form.employer}>Generate Notice</Button>
          <Button variant="secondary" onClick={() => setReport(true)} disabled={!form.employer}>Generate Report</Button>
          <Button variant="outline" onClick={() => window.print()}>Export PDF</Button>
        </CardFooter>
      </Card>

      {notice && (
        <Card accent="maroon" className="mb-6">
          <CardHeader><CardTitle>Inspection Notice</CardTitle></CardHeader>
          <CardBody className="text-sm text-ink-700 leading-relaxed">
            <p>To: <strong>{form.employer}</strong> — Industry: {form.industry}</p>
            <p className="mt-2">
              Hazards observed during the inspection on {form.date || "[date]"} require corrective action under{" "}
              <CitationChip source="law">Labour & Employment Act 2007, §45</CitationChip>: {form.hazards || "[hazards]"}.
            </p>
            <p className="mt-2">Required corrective action: {form.recommendations || "[recommendations]"}.</p>
          </CardBody>
        </Card>
      )}

      {report && (
        <Card accent="sage">
          <CardHeader>
            <CardTitle>Inspection Report</CardTitle>
            <CardDescription>{form.workers || "—"} workers on site, {form.industry}</CardDescription>
          </CardHeader>
          <CardBody className="text-sm text-ink-700 leading-relaxed">
            <p>{form.hazards || "No hazards recorded."}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <CitationChip source="law">Inspection SOP §3.1</CitationChip>
              <CitationChip source="standard">ISO 45001:2018</CitationChip>
            </div>
          </CardBody>
        </Card>
      )}
    </ModulePage>
  );
}
