const MAX_HISTORY = 20;

const sessions = new Map();

// I use this to start a fresh order object when someone begins or resets a chat
function emptyOrder() {
  return { items: [], drinks: [], desserts: [], service: null, name: "", phone: "", address: "" };
}

// I use this when a new guest connects — empty cart and conversation stage "welcome"
function createSession() {
  return {
    stage: "welcome",
    order: emptyOrder(),
    history: [],
    softFails: 0,
    lastBot: "",
    pending: null,
  };
}

// I use this so each browser tab keeps its own order — required for "remember conversation" feature
function getSession(sessionId) {
  if (!sessionId) sessionId = "default";
  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, createSession());
  }
  return sessions.get(sessionId);
}

// I use this for the Reset button — wipes order and starts Luca from the beginning again
function resetSession(sessionId) {
  const fresh = createSession();
  sessions.set(sessionId || "default", fresh);
  return fresh;
}

// I use this to store chat turns in memory so the bot can remember what was said in this session
function pushHistory(session, role, text) {
  session.history.push({ role, text, at: new Date().toISOString() });
  if (session.history.length > MAX_HISTORY) {
    session.history = session.history.slice(-MAX_HISTORY);
  }
}

module.exports = {
  getSession,
  resetSession,
  pushHistory,
  MAX_HISTORY,
};
