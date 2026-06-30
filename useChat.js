import { useState, useEffect, useRef, useCallback } from "react";
import { detectExpert, generateResponse, streamText } from "../lib/aiEngine";
import { loadChats, saveChats } from "../lib/storage";

let uid = 0;
const nextId = () => `m${++uid}-${Date.now()}`;

function titleFromText(text) {
  const trimmed = text.trim();
  return trimmed.length > 48 ? trimmed.slice(0, 48) + "…" : trimmed || "New chat";
}

function newChat(expert = "general") {
  return {
    id: `c${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: "New chat",
    expert,
    messages: [],
    updatedAt: Date.now(),
  };
}

/**
 * useChat — owns all conversation state: multi-chat history (persisted to
 * localStorage), the active expert mode, sending/streaming, stop & regenerate,
 * pending attachments, and a thin voice-input wrapper around the Web Speech API.
 */
export function useChat() {
  const [chats, setChats] = useState(() => {
    const saved = loadChats();
    return saved.length ? saved : [newChat()];
  });
  const [activeChatId, setActiveChatId] = useState(() => chats[0].id);
  const [pendingAttachments, setPendingAttachments] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const streamController = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    saveChats(chats);
  }, [chats]);

  const activeChat = chats.find((c) => c.id === activeChatId) ?? chats[0];

  function updateChat(id, updater) {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...updater(c), updatedAt: Date.now() } : c))
    );
  }

  const setExpert = useCallback(
    (expertId) => updateChat(activeChat.id, (c) => ({ ...c, expert: expertId })),
    [activeChat?.id]
  );

  const startNewChat = useCallback(() => {
    const chat = newChat(activeChat?.expert ?? "general");
    setChats((prev) => [chat, ...prev]);
    setActiveChatId(chat.id);
  }, [activeChat?.expert]);

  const selectChat = useCallback((id) => setActiveChatId(id), []);

  const deleteChat = useCallback(
    (id) => {
      setChats((prev) => {
        const next = prev.filter((c) => c.id !== id);
        return next.length ? next : [newChat()];
      });
      if (id === activeChatId) {
        setChats((prev) => {
          if (prev.length) setActiveChatId(prev[0].id);
          return prev;
        });
      }
    },
    [activeChatId]
  );

  function addAttachment(file) {
    setPendingAttachments((prev) => [
      ...prev,
      { id: nextId(), name: file.name, type: file.type, size: file.size },
    ]);
  }

  function removeAttachment(id) {
    setPendingAttachments((prev) => prev.filter((a) => a.id !== id));
  }

  const runAssistantTurn = useCallback(
    (chatId, question, expertId, attachments) => {
      const responseId = nextId();
      const response = generateResponse({ question, expertId, attachments });

      updateChat(chatId, (c) => ({
        ...c,
        messages: [
          ...c.messages,
          { id: responseId, role: "assistant", expert: expertId, streaming: true, partial: "", ...response },
        ],
      }));

      setIsStreaming(true);
      streamController.current = streamText(response.answer, {
        onChunk: (chunk) => {
          updateChat(chatId, (c) => ({
            ...c,
            messages: c.messages.map((m) =>
              m.id === responseId ? { ...m, partial: (m.partial || "") + chunk } : m
            ),
          }));
        },
        onDone: () => {
          updateChat(chatId, (c) => ({
            ...c,
            messages: c.messages.map((m) =>
              m.id === responseId ? { ...m, streaming: false, partial: response.answer } : m
            ),
          }));
          setIsStreaming(false);
        },
      });
    },
    []
  );

  const sendMessage = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      const chatId = activeChat.id;
      const expertId = activeChat.expert === "general" ? detectExpert(trimmed, "general") : activeChat.expert;
      const attachments = pendingAttachments;

      updateChat(chatId, (c) => ({
        ...c,
        title: c.messages.length === 0 ? titleFromText(trimmed) : c.title,
        expert: expertId,
        messages: [
          ...c.messages,
          { id: nextId(), role: "user", text: trimmed, attachments },
        ],
      }));
      setPendingAttachments([]);

      runAssistantTurn(chatId, trimmed, expertId, attachments);
    },
    [activeChat, pendingAttachments, isStreaming, runAssistantTurn]
  );

  const stopGenerating = useCallback(() => {
    streamController.current?.cancel();
    setIsStreaming(false);
    updateChat(activeChat.id, (c) => ({
      ...c,
      messages: c.messages.map((m) => (m.streaming ? { ...m, streaming: false } : m)),
    }));
  }, [activeChat?.id]);

  const regenerate = useCallback(
    (messageId) => {
      const chat = activeChat;
      const idx = chat.messages.findIndex((m) => m.id === messageId);
      if (idx < 1) return;
      const userMsg = [...chat.messages.slice(0, idx)].reverse().find((m) => m.role === "user");
      if (!userMsg) return;

      updateChat(chat.id, (c) => ({
        ...c,
        messages: c.messages.filter((m) => m.id !== messageId),
      }));
      runAssistantTurn(chat.id, userMsg.text, chat.expert, userMsg.attachments ?? []);
    },
    [activeChat, runAssistantTurn]
  );

  function startVoiceInput(onResult) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      onResult?.(null, "Voice input isn't supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      onResult?.(transcript, null);
    };
    recognition.onerror = (e) => onResult?.(null, e.error);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  }

  function stopVoiceInput() {
    recognitionRef.current?.stop();
    setIsListening(false);
  }

  return {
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
  };
}
