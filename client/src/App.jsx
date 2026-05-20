import { useCallback, useRef, useState } from "react";
import NavbarComponent from "./components/NavbarComponent.jsx";
import ChatWindowComponent from "./components/ChatWindowComponent.jsx";
import FooterStrip from "./components/FooterStrip.jsx";
import ExportModal from "./components/ExportModal.jsx";
import { useSocket } from "./hooks/useSocket.js";
import { createMessageId } from "./utils/formatTime.js";
import { downloadConversationJson } from "./utils/exportConversation.js";

const WELCOME_MESSAGE = {
  id: "welcome",
  sender: "bot",
  text:
    "Buonasera! 🍕 Tap a button below or say **hi** — **Luca** will guide your order at *Bella Napoli*.",
  timestamp: new Date().toISOString(),
};

const OFFLINE_REPLY =
  "Mi dispiace! I can't reach the kitchen right now. Please make sure the server is running. 🔧";

// I use this as the main screen — wires chat UI, socket, export, and reset together
export default function App() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const unlockTimerRef = useRef(null);

  // I use this so the input unlocks if the server never answers (safety timeout)
  const clearUnlockTimer = () => {
    if (unlockTimerRef.current) {
      clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  };

  // I use this to add user or bot lines to the chat list with a timestamp on each
  const addMessage = useCallback((sender, text, timestamp) => {
    setMessages((prev) => [
      ...prev,
      {
        id: createMessageId(),
        sender,
        text,
        timestamp: timestamp || new Date().toISOString(),
      },
    ]);
  }, []);

  // I use this when Luca's reply arrives — stops typing dots and shows the message
  const handleBotMessage = useCallback(
    (text, timestamp) => {
      setIsTyping(false);
      addMessage("bot", text, timestamp);
      setInputDisabled(false);
      clearUnlockTimer();
    },
    [addMessage]
  );

  const { connectionStatus, sendUserMessage, resetOnServer } = useSocket({
    onBotMessage: handleBotMessage,
    onBotTyping: setIsTyping,
  });

  // I use this when the user sends text or taps a quick-reply chip
  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed || inputDisabled) return;

      addMessage("user", trimmed);
      setInputDisabled(true);
      setIsTyping(true);
      clearUnlockTimer();

      const sent = await sendUserMessage(trimmed);

      if (!sent) {
        setIsTyping(false);
        addMessage("bot", OFFLINE_REPLY);
        setInputDisabled(false);
        return;
      }

      unlockTimerRef.current = setTimeout(() => {
        setIsTyping(false);
        setInputDisabled(false);
      }, 15000);
    },
    [addMessage, inputDisabled, sendUserMessage]
  );

  // I use this for the Export button — saves the whole conversation as JSON
  const handleExport = () => {
    if (messages.length === 0) {
      window.alert("No messages to export yet!");
      return;
    }
    downloadConversationJson(messages);
    setShowExportModal(true);
  };

  // I use this for the Reset button — clears UI and restarts Luca on the server
  const handleReset = async () => {
    if (!window.confirm("Reset conversation and start over? 🍕")) return;
    clearUnlockTimer();
    setMessages([
      {
        ...WELCOME_MESSAGE,
        id: createMessageId(),
        timestamp: new Date().toISOString(),
      },
    ]);
    setIsTyping(false);
    setInputDisabled(false);
    await resetOnServer();
  };

  return (
    <>
      <NavbarComponent
        connectionStatus={connectionStatus}
        onExport={handleExport}
        onReset={handleReset}
      />
      <ChatWindowComponent
        messages={messages}
        isTyping={isTyping}
        inputDisabled={inputDisabled}
        connectionStatus={connectionStatus}
        onSend={sendMessage}
        onQuickReply={sendMessage}
      />
      <FooterStrip />
      <ExportModal
        show={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </>
  );
}
