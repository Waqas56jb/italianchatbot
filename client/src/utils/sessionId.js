const STORAGE_KEY = "bella_napoli_session_id";

// I use this so the same guest keeps one order on the server until they hit Reset
export function getSessionId() {
  let id = localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}

// I use this when the user clicks Reset — new id means a fresh conversation on the backend
export function resetSessionId() {
  const id = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  localStorage.setItem(STORAGE_KEY, id);
  return id;
}
