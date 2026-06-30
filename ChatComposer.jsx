import { useState, useRef } from "react";
import { Paperclip, Camera, Mic, Smile, ArrowUp, Square, X, FileText } from "lucide-react";
import { cn } from "../../lib/cn";

function AttachmentChip({ name, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-paper-100 border border-paper-200 rounded-md px-2 py-1 text-xs text-ink-700">
      <FileText size={12} />
      <span className="max-w-[140px] truncate">{name}</span>
      <button onClick={onRemove} className="text-ink-300 hover:text-maroon-500 transition-colors" aria-label={`Remove ${name}`}>
        <X size={12} />
      </button>
    </span>
  );
}

/**
 * ChatComposer — floating message input, ChatGPT-style.
 * Supports pending attachment chips, streaming/stop state, and voice input.
 */
export default function ChatComposer({
  onSend,
  placeholder = "Ask AI Safety Officer...",
  className,
  attachments = [],
  onAttach,
  onRemoveAttachment,
  isStreaming = false,
  onStop,
  isListening = false,
  onVoiceStart,
  onVoiceStop,
}) {
  const [value, setValue] = useState("");
  const taRef = useRef(null);
  const fileRef = useRef(null);
  const photoRef = useRef(null);

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || isStreaming) return;
    onSend?.(trimmed);
    setValue("");
    if (taRef.current) taRef.current.style.height = "auto";
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function autoGrow(e) {
    setValue(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
  }

  function handleFileChange(e) {
    Array.from(e.target.files || []).forEach((file) => onAttach?.(file));
    e.target.value = "";
  }

  return (
    <div className={cn("bg-paper-0 border border-paper-200 rounded-lg shadow-raised", className)}>
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-3 pt-2.5">
          {attachments.map((a) => (
            <AttachmentChip key={a.id} name={a.name} onRemove={() => onRemoveAttachment?.(a.id)} />
          ))}
        </div>
      )}

      <div className="flex items-end gap-2 px-3 py-2.5">
        <input ref={fileRef} type="file" multiple hidden onChange={handleFileChange} accept=".pdf,.docx,.xlsx,.csv" />
        <input ref={photoRef} type="file" multiple hidden onChange={handleFileChange} accept="image/*" />

        <button type="button" onClick={() => fileRef.current?.click()} className="text-ink-500 hover:text-ink-900 transition-colors p-1.5" aria-label="Attach file">
          <Paperclip size={18} />
        </button>
        <button type="button" onClick={() => photoRef.current?.click()} className="text-ink-500 hover:text-ink-900 transition-colors p-1.5" aria-label="Attach photo">
          <Camera size={18} />
        </button>

        <textarea
          ref={taRef}
          rows={1}
          value={value}
          onChange={autoGrow}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening…" : placeholder}
          className="flex-1 resize-none bg-transparent text-sm text-ink-900 placeholder:text-ink-300 focus:outline-none py-1.5 max-h-40"
        />

        <button type="button" className="text-ink-500 hover:text-ink-900 transition-colors p-1.5" aria-label="Insert emoji">
          <Smile size={18} />
        </button>
        <button
          type="button"
          onClick={isListening ? onVoiceStop : onVoiceStart}
          className={cn(
            "transition-colors p-1.5",
            isListening ? "text-maroon-500" : "text-ink-500 hover:text-ink-900"
          )}
          aria-label="Voice input"
        >
          <Mic size={18} className={isListening ? "animate-pulse" : ""} />
        </button>

        {isStreaming ? (
          <button
            type="button"
            onClick={onStop}
            className="h-8 w-8 rounded-full flex items-center justify-center bg-ink-900 text-paper-0 hover:bg-ink-700 transition-colors shrink-0"
            aria-label="Stop generating"
          >
            <Square size={12} fill="currentColor" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={!value.trim()}
            className={cn(
              "h-8 w-8 rounded-full flex items-center justify-center transition-colors shrink-0",
              value.trim() ? "bg-saffron-500 text-paper-0 hover:bg-saffron-600" : "bg-paper-100 text-ink-300"
            )}
            aria-label="Send"
          >
            <ArrowUp size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
