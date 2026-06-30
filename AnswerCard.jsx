import { useState } from "react";
import { ChevronDown, FileText, BookOpen, ClipboardList, Lightbulb, Link2, Copy, RotateCcw, Check } from "lucide-react";
import { cn } from "../../lib/cn";
import CitationChip from "./CitationChip";

/**
 * AnswerCard — the structured AI response template referenced across
 * the chat experience: Answer, Applicable Law, Standard, Inspection
 * Notes, Recommendations, Related Documents, Follow-ups.
 *
 * Each section is optional and collapses if no data is passed, so the
 * same component serves short and exhaustive answers alike.
 */
function Section({ icon: Icon, title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-paper-200 first:border-t-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-2.5 text-left group"
      >
        <span className="flex items-center gap-2 text-sm font-medium text-ink-700">
          <Icon size={15} className="text-ink-500" />
          {title}
        </span>
        <ChevronDown
          size={15}
          className={cn(
            "text-ink-300 transition-transform duration-150",
            open && "rotate-180"
          )}
        />
      </button>
      {open && <div className="px-5 pb-4 -mt-1">{children}</div>}
    </div>
  );
}

export default function AnswerCard({
  answer,
  streaming = false,
  partial,
  law = [],
  standards = [],
  inspectionNotes,
  recommendations = [],
  documents = [],
  followUps = [],
  onFollowUp,
  onRegenerate,
}) {
  const [copied, setCopied] = useState(false);
  const displayText = streaming ? partial : answer;

  function handleCopy() {
    navigator.clipboard?.writeText(answer).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="bg-paper-50 border border-paper-200 rounded-lg shadow-card overflow-hidden">
      <div className="px-5 pt-4 pb-3">
        <p className="text-sm leading-relaxed text-ink-900 whitespace-pre-wrap">
          {displayText}
          {streaming && <span className="inline-block w-1.5 h-3.5 bg-ink-300 ml-0.5 align-middle animate-pulse" />}
        </p>
      </div>

      {law.length > 0 && !streaming && (
        <Section icon={BookOpen} title="Applicable Bhutan Law">
          <div className="flex flex-wrap gap-1.5">
            {law.map((item, i) => (
              <CitationChip key={i} source="law">{item}</CitationChip>
            ))}
          </div>
        </Section>
      )}

      {standards.length > 0 && !streaming && (
        <Section icon={FileText} title="International Standard">
          <div className="flex flex-wrap gap-1.5">
            {standards.map((item, i) => (
              <CitationChip key={i} source="standard">{item}</CitationChip>
            ))}
          </div>
        </Section>
      )}

      {inspectionNotes && !streaming && (
        <Section icon={ClipboardList} title="Inspection Notes" defaultOpen={false}>
          <p className="text-sm text-ink-700 leading-relaxed">{inspectionNotes}</p>
        </Section>
      )}

      {recommendations.length > 0 && !streaming && (
        <Section icon={Lightbulb} title="Recommendations" defaultOpen={false}>
          <ul className="space-y-1.5">
            {recommendations.map((rec, i) => (
              <li key={i} className="flex gap-2 text-sm text-ink-700">
                <span className="text-saffron-500 mt-0.5">—</span>
                {rec}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {documents.length > 0 && !streaming && (
        <Section icon={Link2} title="Related Documents" defaultOpen={false}>
          <div className="flex flex-col gap-1.5">
            {documents.map((doc, i) => (
              <a
                key={i}
                href={doc.href || "#"}
                className="text-sm text-saffron-600 hover:underline"
              >
                {doc.label}
              </a>
            ))}
          </div>
        </Section>
      )}

      {followUps.length > 0 && !streaming && (
        <div className="px-5 pt-3 pb-2 border-t border-paper-200 flex flex-wrap gap-2">
          {followUps.map((q, i) => (
            <button
              key={i}
              onClick={() => onFollowUp?.(q)}
              className="text-xs px-3 py-1.5 rounded-full border border-paper-200 text-ink-700 hover:border-saffron-500 hover:text-saffron-600 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {!streaming && (
        <div className="px-5 pb-3 flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-xs text-ink-300 hover:text-ink-700 transition-colors p-1.5"
            aria-label="Copy answer"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copied" : "Copy"}
          </button>
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="inline-flex items-center gap-1 text-xs text-ink-300 hover:text-ink-700 transition-colors p-1.5"
              aria-label="Regenerate answer"
            >
              <RotateCcw size={13} />
              Regenerate
            </button>
          )}
        </div>
      )}
    </div>
  );
}
