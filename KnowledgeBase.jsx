import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card, CardBody, CardTitle, CitationChip, Input, Button, PageHeader, ModulePage } from "../components/ui";

const KNOWLEDGE_PIPELINE = [
  { id: "act", label: "Bhutan Labour Act", desc: "Labour & Employment Act of Bhutan 2007 — primary statute" },
  { id: "ohs", label: "OHS Regulation", desc: "Occupational Health & Safety Regulation 2022" },
  { id: "isr", label: "Internal Service Rules", desc: "Civil Service & sector-specific service rules" },
  { id: "strategy", label: "National OHS Strategy", desc: "Multi-year national strategy & targets" },
  { id: "construction", label: "Construction Safety Guideline", desc: "Site-specific construction safety standards" },
  { id: "chemical", label: "Chemical Guideline", desc: "Storage, handling, GHS labelling requirements" },
  { id: "sop", label: "Inspection SOP", desc: "Standard procedure followed by labour inspectors" },
  { id: "circular", label: "Department Circulars", desc: "Latest clarifications & enforcement notices" },
];

const KB_RESULTS_DEMO = [
  { q: "scaffold inspection", law: "Labour & Employment Act 2007, §27", standard: "ISO 45001:2018", snippet: "Scaffolding above 2 metres requires inspection by a competent person before each shift." },
  { q: "PPE requirement", law: "OHS Regulation 2022, Rule 11", standard: "ISO 45001:2018, Cl. 8.1", snippet: "Employer shall provide PPE appropriate to identified hazards at no cost to the worker." },
  { q: "fire drill frequency", law: "Fire Safety Guideline §2.1", standard: "NFPA 101", snippet: "Workplaces with over 20 occupants shall conduct a fire drill at least twice yearly." },
];

export default function KnowledgeBase({ onNavigate }) {
  const [query, setQuery] = useState("");
  const [openPipeline, setOpenPipeline] = useState(true);

  const results = query.trim()
    ? KB_RESULTS_DEMO.filter(
        (r) => r.q.toLowerCase().includes(query.toLowerCase()) || r.snippet.toLowerCase().includes(query.toLowerCase())
      )
    : KB_RESULTS_DEMO;

  return (
    <ModulePage activeId="knowledge" onNavigate={onNavigate} onNewChat={() => onNavigate("chat")}>
      <PageHeader
        eyebrow="Bhutan Knowledge Engine"
        title="Knowledge Base"
        description="Instead of a generic AI, every query is checked against an ordered stack of Bhutanese sources before an answer is composed."
      />

      <div className="flex gap-2 mb-8">
        <Input
          className="flex-1"
          placeholder="Search the knowledge base — e.g. 'scaffold inspection'"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button variant="primary">Search</Button>
      </div>

      <Card className="mb-8">
        <button onClick={() => setOpenPipeline((o) => !o)} className="w-full flex items-center justify-between px-5 py-4">
          <CardTitle>Retrieval Pipeline</CardTitle>
          <ChevronDown size={16} className={`text-ink-300 transition-transform ${openPipeline ? "rotate-180" : ""}`} />
        </button>
        {openPipeline && (
          <CardBody className="pt-0">
            <p className="text-sm text-ink-500 mb-4">
              Sources are searched in this order, then synthesized into a single sourced answer.
            </p>
            <div className="flex flex-col gap-2">
              {KNOWLEDGE_PIPELINE.map((step, i) => (
                <div key={step.id} className="flex items-center gap-3">
                  <span className="font-mono text-xs text-saffron-600 bg-saffron-50 border border-saffron-100 rounded px-1.5 py-0.5 w-7 text-center shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-900">{step.label}</p>
                    <p className="text-xs text-ink-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        )}
      </Card>

      <h2 className="font-display text-lg font-semibold text-ink-900 mb-3">Results</h2>
      <div className="flex flex-col gap-3">
        {results.length === 0 && <p className="text-sm text-ink-500">No matches — try a different term.</p>}
        {results.map((r, i) => (
          <Card key={i} accent="saffron">
            <CardBody>
              <p className="text-sm text-ink-900 leading-relaxed mb-3">{r.snippet}</p>
              <div className="flex flex-wrap gap-1.5">
                <CitationChip source="law">{r.law}</CitationChip>
                <CitationChip source="standard">{r.standard}</CitationChip>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </ModulePage>
  );
}
