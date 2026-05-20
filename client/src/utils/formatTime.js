// I use this to show the time under each bubble in the chat list (professor requirement)
export function formatTime(isoOrDate) {
  const date = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// I use this to give each message a unique key in React without duplicate ids
export function createMessageId() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
