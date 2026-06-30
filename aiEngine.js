import { EXPERTS } from "../components/ui";

/**
 * aiEngine — mock AI logic layer for the OHS assistant.
 *
 * In production this swaps out for real API calls (per-expert system
 * prompts + the Bhutan Knowledge Engine retrieval pipeline from a later
 * prompt). For now it simulates: keyword-based topic detection, expert
 * auto-suggestion, and a structured response with citations.
 */

const KEYWORD_EXPERT_MAP = [
  { keywords: ["scaffold", "excavation", "fall", "construction", "site"], expert: "construction" },
  { keywords: ["electric", "wiring", "shock", "voltage"], expert: "electrical" },
  { keywords: ["chemical", "msds", "spill", "toxic"], expert: "chemical" },
  { keywords: ["fire", "extinguisher", "evacuation", "smoke"], expert: "fire" },
  { keywords: ["machine", "guard", "lockout", "tagout"], expert: "machine" },
  { keywords: ["health", "ergonomic", "exposure", "disease"], expert: "health" },
  { keywords: ["law", "act", "regulation", "section", "penalty"], expert: "law" },
  { keywords: ["compliance", "employer", "audit"], expert: "employer" },
  { keywords: ["inspector", "notice", "violation"], expert: "inspector" },
  { keywords: ["risk assessment", "hazard", "likelihood"], expert: "risk" },
  { keywords: ["accident", "investigation", "incident", "injury"], expert: "investigation" },
  { keywords: ["training", "toolbox talk", "induction"], expert: "training" },
  { keywords: ["foreign worker", "migrant", "work permit"], expert: "foreign" },
];

const LAW_LIBRARY = {
  construction: ["Labour & Employment Act 2007, §27", "OHS Regulation 2022, Rule 14", "Construction Safety Guideline §2.3"],
  electrical: ["OHS Regulation 2022, Rule 21", "Electrical Safety Guideline §1.4"],
  chemical: ["Chemical Safety Guideline §3.1", "OHS Regulation 2022, Rule 18"],
  fire: ["Fire Safety Guideline §2.1", "OHS Regulation 2022, Rule 25"],
  machine: ["OHS Regulation 2022, Rule 16", "Machine Guarding Guideline §1.2"],
  health: ["Labour & Employment Act 2007, §31", "National OHS Strategy §4"],
  law: ["Labour & Employment Act 2007", "Civil Service Act 2010 (Internal Service Rules)"],
  employer: ["Labour & Employment Act 2007, §27", "Department Circular 2023/04"],
  inspector: ["Inspection SOP §3.1", "Labour & Employment Act 2007, §45"],
  risk: ["OHS Regulation 2022, Rule 9", "ISO 45001:2018, Cl. 6.1"],
  investigation: ["Labour & Employment Act 2007, §48", "Accident Investigation SOP §1.1"],
  training: ["OHS Regulation 2022, Rule 11"],
  foreign: ["Labour & Employment Act 2007, §52", "Foreign Worker Guideline §2"],
  general: ["Labour & Employment Act 2007, §27", "OHS Regulation 2022"],
};

const STANDARDS_LIBRARY = {
  default: ["ISO 45001:2018"],
  chemical: ["GHS Rev. 9", "ISO 45001:2018, Cl. 8.1"],
  fire: ["NFPA 101"],
  electrical: ["IEC 60364"],
};

/** Detect the most relevant expert for free text, falling back to current. */
export function detectExpert(text, fallback = "general") {
  const lower = text.toLowerCase();
  for (const entry of KEYWORD_EXPERT_MAP) {
    if (entry.keywords.some((kw) => lower.includes(kw))) return entry.expert;
  }
  return fallback;
}

/** Detect hazard tags from an uploaded image's filename (stand-in for vision detection). */
export function detectHazardsFromFilename(name = "") {
  const lower = name.toLowerCase();
  const found = [];
  if (lower.includes("ppe")) found.push("Unsafe PPE");
  if (lower.includes("scaffold")) found.push("Scaffolding issue");
  if (lower.includes("electric")) found.push("Electrical hazard");
  if (lower.includes("fire")) found.push("Fire hazard");
  if (lower.includes("excavat") || lower.includes("trench")) found.push("Excavation risk");
  if (lower.includes("machine")) found.push("Machine guarding gap");
  if (lower.includes("mess") || lower.includes("clutter")) found.push("Housekeeping");
  return found;
}

function expertLabel(expertId) {
  return EXPERTS.find((e) => e.id === expertId)?.label ?? "General OHS";
}

/** Build a structured mock response object for the given question + expert. */
export function generateResponse({ question, expertId, attachments = [] }) {
  const law = LAW_LIBRARY[expertId] ?? LAW_LIBRARY.general;
  const standards = STANDARDS_LIBRARY[expertId] ?? STANDARDS_LIBRARY.default;

  const hazardNotes = attachments
    .flatMap((a) => detectHazardsFromFilename(a.name))
    .filter(Boolean);

  const answer = `As your ${expertLabel(expertId)} specialist: regarding "${question}", current Bhutanese regulation generally requires a documented control measure, a named responsible person, and periodic review logged on-site.${
    hazardNotes.length ? ` From the attached image, I flagged: ${hazardNotes.join(", ")}.` : ""
  }`;

  return {
    answer,
    law,
    standards,
    inspectionNotes: hazardNotes.length
      ? `Photo review suggests follow-up on: ${hazardNotes.join(", ")}.`
      : "No outstanding inspection items detected from this exchange.",
    recommendations: [
      "Document the control measure and assign an owner.",
      "Review again at the next toolbox talk or scheduled inspection.",
    ],
    documents: [{ label: `${expertLabel(expertId)} Guideline (PDF)` }],
    followUps: [
      "What's the penalty for non-compliance?",
      "Generate a checklist for this",
      "Who is responsible for enforcing this?",
    ],
  };
}

/**
 * streamText — splits text into word chunks and invokes onChunk progressively,
 * simulating a streaming AI response. Returns a controller with `.cancel()`.
 */
export function streamText(text, { onChunk, onDone, speed = 18 }) {
  const words = text.split(" ");
  let i = 0;
  let cancelled = false;

  function tick() {
    if (cancelled) return;
    if (i >= words.length) {
      onDone?.();
      return;
    }
    const next = words.slice(i, i + 3).join(" ");
    i += 3;
    onChunk?.(next + " ");
    setTimeout(tick, speed);
  }
  tick();

  return {
    cancel() {
      cancelled = true;
    },
  };
}
