"use client";
import React, { useEffect, useState, useRef } from "react"; // Import React
import Link from "next/link"; // Import Link
import { FaWhatsapp } from "react-icons/fa";
// --- FIX: Added 'X' icon for the close button ---
import { Send, Phone, Mail, ThumbsUp, ThumbsDown, X } from "lucide-react";
import toast from "react-hot-toast";
import { getSmarterBotReply } from "@/lib/bot-knowledge-base";

// --- NEW: Markdown Renderer Sub-Component ---
// This component safely parses the bot's markdown responses into HTML.
const MarkdownRenderer = ({ text }) => {
  // If the text isn't a string (e.g., it's already JSX), just return it.
  if (typeof text !== "string") {
    return text;
  }

  // Regex to find links [text](url), bold **text**, and newlines \n
  const regex = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(\n)/g;

  const elements = [];
  let lastIndex = 0;

  // Find all matches
  for (const match of text.matchAll(regex)) {
    const [fullMatch, _link, linkText, linkUrl, _bold, boldText, newline] =
      match;

    // 1. Add any plain text before this match
    if (match.index > lastIndex) {
      elements.push(text.slice(lastIndex, match.index));
    }

    // 2. Add the matched element
    if (linkText && linkUrl) {
      // It's a link
      const isInternal = linkUrl.startsWith("/");
      if (isInternal) {
        elements.push(
          <Link
            key={match.index}
            href={linkUrl}
            className="text-blue-600 font-medium hover:underline"
          >
            {linkText}
          </Link>
        );
      } else {
        elements.push(
          <a
            key={match.index}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-medium hover:underline"
          >
            {linkText}
          </a>
        );
      }
    } else if (boldText) {
      // It's bold text
      elements.push(<strong key={match.index}>{boldText}</strong>);
    } else if (newline) {
      // It's a newline
      elements.push(<br key={match.index} />);
    }

    lastIndex = match.index + fullMatch.length;
  }

  // 3. Add any remaining plain text after the last match
  if (lastIndex < text.length) {
    elements.push(text.slice(lastIndex));
  }

  // Render all elements inside a div that respects spacing
  return (
    <div className="whitespace-pre-wrap leading-relaxed">
      {elements.map((el, i) => (
        <React.Fragment key={i}>{el}</React.Fragment>
      ))}
    </div>
  );
};
// --- END: Markdown Renderer ---

export default function WhatsAppBotWidget() {
  const phoneNumber = "919889101119";
  const emailAddress = "contact.discoverarch@gmail.com";
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  // --- NEW: State for interactive forms & feedback ---
  const [botState, setBotState] = useState("chatting"); // 'chatting', 'awaiting_team_id', 'awaiting_email', 'verifying'
  const [pendingInquiry, setPendingInquiry] = useState(null); // Stores temporary data (like teamId)
  const [feedbackGiven, setFeedbackGiven] = useState(new Set()); // Tracks feedback

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Good morning ☀️";
    if (hour >= 12 && hour < 17) return "Good afternoon 🌤️";
    if (hour >= 17 && hour < 21) return "Good evening 🌇";
    return "Good night 🌙";
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: Date.now() + 1,
          from: "bot",
          text: `${getGreeting()}, I’m DiscoverArch Bot 👋`,
          needsFeedback: false,
        },
        {
          id: Date.now() + 2,
          from: "bot",
          text: "Ask me about competitions, deadlines, results, or how to get your certificate.",
          needsFeedback: false,
        },
      ]);
    }
  }, [isOpen]);

  // --- NEW: Handle Certificate Form Flow ---
  const handleCertificateFlow = (userMessage) => {
    if (botState === "awaiting_team_id") {
      setPendingInquiry(userMessage); // Store the Team ID
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          from: "bot",
          text: "Got it. And what's your **registered email address**?",
          needsFeedback: false,
        },
      ]);
      setBotState("awaiting_email");
    } else if (botState === "awaiting_email") {
      const teamId = pendingInquiry;
      const email = userMessage;

      setBotState("verifying");
      setIsTyping(true);

      // Simulate API call / data check
      setTimeout(() => {
        // This is the "private" function from the knowledge base
        // We call the main reply function with a special internal keyword
        const result = getSmarterBotReply(
          `__internal_certificate_check:${teamId}:${email}`
        );

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            from: "bot",
            text: result.text,
            needsFeedback: true,
          },
        ]);
        setIsTyping(false);
        setBotState("chatting");
        setPendingInquiry(null);
      }, 1500);
    }
  };

  // --- NEW: Handle Feedback ---
  const handleFeedback = (messageId, feedbackType) => {
    setFeedbackGiven((prev) => new Set(prev).add(messageId));
    toast.success("Thanks for your feedback!");
    // In a real app, you'd send this to your analytics:
    console.log(`Feedback for message ${messageId}: ${feedbackType}`);
  };

  // --- MODIFIED: handleSend to manage state ---
  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newMessages = [
      ...messages,
      { id: Date.now(), from: "user", text: trimmed },
    ];
    setMessages(newMessages);
    setInput("");

    // If in an interactive form, handle it differently
    if (botState.startsWith("awaiting_")) {
      handleCertificateFlow(trimmed);
      return;
    }

    // Normal chat flow
    setIsTyping(true);
    setTimeout(() => {
      const botReply = getSmarterBotReply(trimmed);

      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);

      // If the reply triggered a new state (e.g., certificate flow)
      if (botReply.state && botReply.state !== "chatting") {
        setBotState(botReply.state);
      }
    }, 1000);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {isOpen && (
          <div className="w-80 max-w-sm rounded-xl shadow-xl overflow-hidden mb-3 animate-slide-up border border-gray-200 bg-white">
            {/* --- MODIFIED HEADER WITH CLOSE BUTTON --- */}
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <FaWhatsapp size={18} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">DiscoverArch Bot</div>
                <div className="text-xs text-white/80">Online</div>
              </div>
              {/* --- NEW X BUTTON --- */}
              <button
                onClick={() => setIsOpen(false)}
                className="ml-auto p-1 rounded-full text-white/80 hover:bg-white/20 transition-colors"
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
              {/* --- END NEW X BUTTON --- */}
            </div>

            <div
              ref={chatRef}
              className="bg-[#ece5dd] h-72 overflow-y-auto px-3 py-3 space-y-2 text-sm"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`${
                    m.from === "user"
                      ? "text-right ml-10"
                      : "text-left mr-10 text-gray-800"
                  }`}
                >
                  <div
                    className={`inline-block px-3 py-2 rounded-xl shadow ${
                      m.from === "user"
                        ? "bg-[#dcf8c6] text-gray-900"
                        : "bg-white"
                    }`}
                  >
                    {/* --- MODIFIED: Use the renderer --- */}
                    <MarkdownRenderer text={m.text} />

                    {/* --- NEW: Feedback Buttons --- */}
                    {m.from === "bot" &&
                      m.needsFeedback &&
                      !feedbackGiven.has(m.id) && (
                        <div className="mt-2 pt-2 border-t border-gray-200 flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            Was this helpful?
                          </span>
                          <button
                            onClick={() => handleFeedback(m.id, "helpful")}
                            className="p-1 rounded-full hover:bg-green-100"
                            title="Helpful"
                          >
                            <ThumbsUp className="h-4 w-4 text-green-600" />
                          </button>
                          <button
                            onClick={() => handleFeedback(m.id, "unhelpful")}
                            className="p-1 rounded-full hover:bg-red-100"
                            title="Not helpful"
                          >
                            <ThumbsDown className="h-4 w-4 text-red-600" />
                          </button>
                        </div>
                      )}
                    {/* --- End Feedback Buttons --- */}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="inline-block px-3 py-2 bg-white rounded-xl shadow text-gray-500 text-left max-w-max">
                  <div className="flex items-center">
                    <div className="dot-flashing mr-2"></div>
                    <span>Typing...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white px-3 py-2 flex items-center gap-2 border-t border-gray-200">
              <input
                type="text"
                placeholder={
                  botState.startsWith("awaiting_")
                    ? "Type your reply..."
                    : "Type your message..."
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 text-sm px-3 py-1.5 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
                disabled={isTyping || botState === "verifying"}
              />
              <button
                onClick={handleSend}
                className="text-green-500 hover:text-green-600 p-2"
                disabled={isTyping || botState === "verifying"}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`bg-[#25D366] hover:bg-[#1ebe5d] text-white p-4 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 ${
            !isOpen ? "animate-pulse-ring" : ""
          }`}
        >
          <FaWhatsapp
            size={24}
            className={!isOpen ? "animate-gentle-bounce" : ""}
          />
        </button>
      </div>

      <style jsx global>{`
        @keyframes slide-up {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out forwards;
        }

        .animate-pulse-ring {
          animation: pulse-ring 2s infinite;
        }
        .animate-gentle-bounce {
          animation: gentle-bounce 1.5s ease-in-out infinite;
        }
        @keyframes pulse-ring {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7);
          }
          70% {
            box-shadow: 0 0 0 12px rgba(37, 211, 102, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
          }
        }
        @keyframes gentle-bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        .dot-flashing {
          position: relative;
          width: 5px;
          height: 5px;
          border-radius: 5px;
          background-color: #9880ff;
          color: #9880ff;
          animation: dotFlashing 1s infinite linear alternate;
          animation-delay: 0.5s;
        }

        .dot-flashing::before,
        .dot-flashing::after {
          content: "";
          display: inline-block;
          position: absolute;
          top: 0;
        }

        .dot-flashing::before {
          left: -10px;
          width: 5px;
          height: 5px;
          border-radius: 5px;
          background-color: #9880ff;
          color: #9880ff;
          animation: dotFlashing 1s infinite alternate;
          animation-delay: 0s;
        }

        .dot-flashing::after {
          left: 10px;
          width: 5px;
          height: 5px;
          border-radius: 5px;
          background-color: #9880ff;
          color: #9880ff;
          animation: dotFlashing 1s infinite alternate;
          animation-delay: 1s;
        }

        @keyframes dotFlashing {
          0% {
            background-color: #9880ff;
          }
          50%,
          100% {
            background-color: #ebe6ff;
          }
        }
      `}</style>
    </>
  );
}
