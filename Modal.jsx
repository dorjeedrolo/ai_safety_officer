import { X } from "lucide-react";
import { cn } from "../../lib/cn";

/** Modal — simple controlled dialog overlay. */
export default function Modal({ open, onClose, title, children, footer, className }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-ink-900/40 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div
        className={cn(
          "relative bg-paper-0 rounded-lg shadow-raised border border-paper-200",
          "w-full max-w-lg max-h-[85vh] flex flex-col",
          className
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-paper-200">
          <h3 className="font-display text-lg font-semibold text-ink-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-ink-500 hover:text-ink-900 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-4 overflow-y-auto">{children}</div>
        {footer && (
          <div className="px-5 py-3 border-t border-paper-200 flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
