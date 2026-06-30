import { useState } from "react";
import { Card, CardBody, CardFooter, Input, Textarea, Select, Button, AnswerCard, PageHeader, ModulePage } from "../components/ui";

export default function Investigation({ onNavigate }) {
  const [form, setForm] = useState({ employer: "", date: "", workerName: "", injury: "", description: "", rootCause: "" });
  const [reportReady, setReportReady] = useState(false);
  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <ModulePage activeId="investigation" onNavigate={onNavigate} onNewChat={() => onNavigate("chat")}>
      <PageHeader
        eyebrow="Accident Investigation"
        title="Investigation Report"
        description="Document the incident, identify root cause, and generate a formal investigation report."
      />

      <Card className="mb-6">
        <CardBody className="grid md:grid-cols-2 gap-4">
          <Input label="Employer" value={form.employer} onChange={set("employer")} />
          <Input label="Date of Incident" type="date" value={form.date} onChange={set("date")} />
          <Input label="Worker Involved" value={form.workerName} onChange={set("workerName")} />
          <Select label="Injury Severity" options={["First aid only", "Medical treatment", "Lost time", "Fatality"]} value={form.injury} onChange={set("injury")} />
          <Textarea label="Description of Incident" className="md:col-span-2" value={form.description} onChange={set("description")} />
          <Textarea label="Suspected Root Cause" className="md:col-span-2" value={form.rootCause} onChange={set("rootCause")} />
        </CardBody>
        <CardFooter>
          <Button onClick={() => setReportReady(true)} disabled={!form.employer}>Generate Investigation Report</Button>
          <Button variant="outline" onClick={() => window.print()}>Export PDF</Button>
        </CardFooter>
      </Card>

      {reportReady && (
        <AnswerCard
          answer={`Investigation summary for ${form.workerName || "the affected worker"} at ${form.employer}: ${form.description || "[incident description]"} Root cause assessed as: ${form.rootCause || "[root cause]"}.`}
          law={["Labour & Employment Act 2007, §48", "Accident Investigation SOP §1.1"]}
          standards={["ISO 45001:2018, Cl. 10.2"]}
          inspectionNotes={`Severity classification: ${form.injury || "Not specified"}.`}
          recommendations={[
            "Implement corrective action addressing the root cause.",
            "Update the relevant risk assessment.",
            "Brief affected workers via toolbox talk.",
          ]}
          documents={[{ label: "Accident Investigation SOP (PDF)" }]}
          followUps={["Draft a corrective action plan", "What are the reporting deadlines?"]}
        />
      )}
    </ModulePage>
  );
}
