import { cn } from "../../lib/cn";

/** UserBubble — right-aligned user message in the chat thread. */
export default function UserBubble({ children, className }) {
  return (
    <div className={cn("flex justify-end", className)}>
      <div className="max-w-[75%] bg-ink-900 text-paper-0 text-sm leading-relaxed rounded-lg rounded-tr-sm px-4 py-2.5">
        {children}
      </div>
    </div>
  );
}
