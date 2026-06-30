import { useEffect, useRef } from "react";
import { Shield, MessageSquare, Trash2 } from "lucide-react";
import {
  ExpertSelector,
  EXPERTS,
  AnswerCard,
  ChatComposer,
  UserBubble,
} from "../components/ui";
import { useChat } from "../hooks/useChat";
import { cn } from "../lib/cn";

function ChatSidebar({ chats, activeChatId, onSelect, onNew, onDelete }) {
  return (
    <aside className="hidden lg:flex flex-col h-full w-64 bg-ink-900 text-paper-0 shrink-0">
      <div className="flex items-center gap-2 px-4 pt-5 pb-4">
        <Shield size={20} className="text-saffron-500" />
        <span className="font-display font-semibold text-base">AI Safety Officer</span>
      </div>
      <div className="px-3">
        <button
          onClick={onNew}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium border border-paper-0/15 hover:bg-paper-0/10 transition-colors"
        >
          <MessageSquare size={16} />
          New Chat
        </button>
      </div>
      <div className="px-4 pt-5 pb-1">
        <span className="text-xs uppercase tracking-wide text-paper-0/40">Conversations</span>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 pb-3 flex flex-col gap-0.5">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={cn(
              "group flex items-center gap-1.5 rounded-md px-2 py-1.5 transition-colors",
              chat.id === activeChatId ? "bg-saffron-500/15" : "hover:bg-paper-0/10"
            )}
          >
            <button
              onClick={() => onSelect(chat.id)}
              className={cn(
                "flex-1 text-left text-sm truncate",
                chat.id === activeChatId ? "text-saffron-500 font-medium" : "text-paper-0/80"
              )}
            >
              {chat.title}
            </button>
            <button
              onClick={() => onDelete(chat.id)}
              className="opacity-0 group-hover:opacity-100 text-paper-0/40 hover:text-maroon-400 transition-opacity"
              aria-label="Delete chat"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default function Chat({ onNavigate }) {
  const {
    chats,
    activeChat,
    activeChatId,
    isStreaming,
    isListening,
    pendingAttachments,
    setExpert,
    startNewChat,
    selectChat,
    deleteChat,
    sendMessage,
    stopGenerating,
    regenerate,
    addAttachment,
    removeAttachment,
    startVoiceInput,
    stopVoiceInput,
  } = useChat();

  const threadRef = useRef(null);

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: "smooth" });
  }, [activeChat?.messages, isStreaming]);

  function handleVoice() {
    startVoiceInput((transcript, error) => {
      if (transcript) sendMessage(transcript);
    });
  }

  return (
    <div className="h-screen flex bg-paper-0">
      <ChatSidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelect={selectChat}
        onNew={startNewChat}
        onDelete={deleteChat}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between gap-3 px-4 md:px-6 h-14 border-b border-paper-200 shrink-0">
          <div className="flex items-center gap-2 lg:hidden">
            <Shield size={18} className="text-saffron-500" />
            <span className="font-display font-semibold text-sm text-ink-900">AI Safety Officer</span>
          </div>
          <div className="hidden lg:block text-sm text-ink-500">Current Expert</div>
          <ExpertSelector value={activeChat?.expert ?? "general"} onChange={setExpert} />
        </header>

        <div ref={threadRef} className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
          <div className="max-w-2xl mx-auto flex flex-col gap-5">
            {(!activeChat || activeChat.messages.length === 0) && (
              <div className="text-center text-ink-300 text-sm py-16">
                Ask a question, or pick an expert above to get started.
              </div>
            )}

            {activeChat?.messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex flex-col items-end gap-1.5">
                  {m.attachments?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 justify-end">
                      {m.attachments.map((a) => (
                        <span key={a.id} className="text-xs bg-paper-100 border border-paper-200 rounded-md px-2 py-1 text-ink-500">
                          📎 {a.name}
                        </span>
                      ))}
                    </div>
                  )}
                  <UserBubble>{m.text}</UserBubble>
                </div>
              ) : (
                <div key={m.id} className="flex flex-col gap-1.5">
                  <span className="text-xs text-ink-300 px-1">
                    {EXPERTS.find((e) => e.id === m.expert)?.emoji}{" "}
                    {EXPERTS.find((e) => e.id === m.expert)?.label}
                  </span>
                  <AnswerCard
                    answer={m.answer}
                    streaming={m.streaming}
                    partial={m.partial}
                    law={m.law}
                    standards={m.standards}
                    inspectionNotes={m.inspectionNotes}
                    recommendations={m.recommendations}
                    documents={m.documents}
                    followUps={m.followUps}
                    onFollowUp={sendMessage}
                    onRegenerate={() => regenerate(m.id)}
                  />
                </div>
              )
            )}
          </div>
        </div>

        <div className="px-4 md:px-6 pb-5 pt-2 shrink-0">
          <div className="max-w-2xl mx-auto">
            <ChatComposer
              onSend={sendMessage}
              attachments={pendingAttachments}
              onAttach={addAttachment}
              onRemoveAttachment={removeAttachment}
              isStreaming={isStreaming}
              onStop={stopGenerating}
              isListening={isListening}
              onVoiceStart={handleVoice}
              onVoiceStop={stopVoiceInput}
            />
            <p className="text-center text-xs text-ink-300 mt-2">
              AI Safety Officer can make mistakes. Verify critical guidance against the cited source.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
