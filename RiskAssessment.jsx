import { useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, CardDescription, CardFooter, Select, Checkbox, Badge, Button, PageHeader, ModulePage } from "../components/ui";

const HAZARD_OPTIONS = ["Working at height", "Electrical exposure", "Chemical exposure", "Fire", "Excavation", "Machine guarding", "Manual handling", "Housekeeping"];
const SEVERITY = ["Low", "Medium", "High"];
const LIKELIHOOD = ["Rare", "Possible", "Likely"];
const RISK_COLOR = {
  "Low-Rare": "sage", "Low-Possible": "sage", "Medium-Rare": "saffron", "Low-Likely": "saffron",
  "Medium-Possible": "saffron", "High-Rare": "saffron", "Medium-Likely": "maroon", "High-Possible": "maroon", "High-Likely": "maroon",
};

export default function RiskAssessment({ onNavigate }) {
  const [industry, setIndustry] = useState("Construction");
  const [hazards, setHazards] = useState(["Working at height"]);
  const [generated, setGenerated] = useState(null);

  function toggleHazard(h) {
    setHazards((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));
  }

  function generate() {
    const rows = hazards.map((h) => {
      const sev = SEVERITY[Math.floor(Math.random() * SEVERITY.length)];
      const like = LIKELIHOOD[Math.floor(Math.random() * LIKELIHOOD.length)];
      return { hazard: h, severity: sev, likelihood: like, tone: RISK_COLOR[`${sev}-${like}`] || "saffron" };
    });
    setGenerated({ industry, rows });
  }

  return (
    <ModulePage activeId="risk" onNavigate={onNavigate} onNewChat={() => onNavigate("chat")}>
      <PageHeader
        eyebrow="Generate"
        title="Risk Assessment"
        description="Select an industry and the hazards present on-site to generate a scored risk matrix and control recommendations."
      />

      <Card className="mb-8">
        <CardBody className="flex flex-col gap-4">
          <Select label="Industry" options={["Construction", "Manufacturing", "Hospitality", "Agriculture", "Mining"]} value={industry} onChange={(e) => setIndustry(e.target.value)} />
          <div>
            <label className="text-sm font-medium text-ink-700 mb-2 block">Hazards present</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {HAZARD_OPTIONS.map((h) => (
                <Checkbox key={h} label={h} checked={hazards.includes(h)} onChange={() => toggleHazard(h)} />
              ))}
            </div>
          </div>
        </CardBody>
        <CardFooter>
          <Button onClick={generate} disabled={hazards.length === 0}>Generate Risk Matrix</Button>
        </CardFooter>
      </Card>

      {generated && (
        <Card accent="maroon">
          <CardHeader>
            <CardTitle>Risk Matrix — {generated.industry}</CardTitle>
            <CardDescription>Severity × likelihood, scored per identified hazard</CardDescription>
          </CardHeader>
          <CardBody>
            <div className="flex flex-col gap-2">
              {generated.rows.map((r, i) => (
                <div key={i} className="flex items-center justify-between gap-3 py-2 border-b border-paper-200 last:border-0">
                  <span className="text-sm text-ink-900">{r.hazard}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge tone="neutral">{r.likelihood}</Badge>
                    <Badge tone="neutral">{r.severity}</Badge>
                    <Badge tone={r.tone}>{r.tone === "maroon" ? "High Risk" : r.tone === "saffron" ? "Medium Risk" : "Low Risk"}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
          <CardFooter>
            <Button variant="outline" size="sm" onClick={() => window.print()}>Export PDF</Button>
            <Button variant="ghost" size="sm" onClick={() => onNavigate("chat")}>Discuss with AI</Button>
          </CardFooter>
        </Card>
      )}
    </ModulePage>
  );
}
