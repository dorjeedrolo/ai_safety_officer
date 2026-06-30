const KEY = "aso-bhutan:chats:v1";

/** Load all saved chats from localStorage. Returns [] on any failure. */
export function loadChats() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Persist all chats to localStorage. Silently no-ops on failure (e.g. private mode quota). */
export function saveChats(chats) {
  try {
    localStorage.setItem(KEY, JSON.stringify(chats));
  } catch {
    /* ignore — non-critical */
  }
}
