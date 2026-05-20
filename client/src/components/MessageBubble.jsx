import { formatTime } from "../utils/formatTime.js";

// I use this so Luca can show **bold** and line breaks in bot bubbles
function formatBotText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");
}

// I use this to keep user messages safe while still showing plain text
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
}

// I use this for one row in the chat — user/bot avatar, text, and timestamp
export default function MessageBubble({ sender, text, timestamp }) {
  const isBot = sender === "bot";
  const avatar = isBot ? "🧑‍🍳" : "👤";
  const name = isBot ? "Luca" : "You";
  const html = isBot ? formatBotText(text) : escapeHtml(text);

  return (
    <div className={`msg-row ${sender}`}>
      <div className="msg-avatar" aria-hidden="true">
        {avatar}
      </div>
      <div className="msg-content">
        <div className="msg-name">{name}</div>
        <div
          className="msg-bubble"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <div className="msg-time">{formatTime(timestamp)}</div>
      </div>
    </div>
  );
}
