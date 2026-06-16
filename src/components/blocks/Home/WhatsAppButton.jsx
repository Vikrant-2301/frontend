"use client";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Send, Phone, Mail, ThumbsUp, ThumbsDown, X } from "lucide-react";
import { toast } from "sonner";
import { getSmarterBotReply } from "@/lib/bot-knowledge-base";
import { usePathname } from "next/navigation";

// --- Markdown Renderer ---
const MarkdownRenderer = ({ text }) => {
  if (typeof text !== "string") {
    return text;
  }

  const regex = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(\n)/g;
  const elements = [];
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const [fullMatch, _link, linkText, linkUrl, _bold, boldText, newline] =
      match;

    if (match.index > lastIndex) {
      elements.push(text.slice(lastIndex, match.index));
    }

    if (linkText && linkUrl) {
      const isInternal = linkUrl.startsWith("/");
      if (isInternal) {
        elements.push(
          <Link
            key={match.index}
            href={linkUrl}
            className="text-blue-600 font-medium hover:underline"
          >
            {linkText}
          </Link>,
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
          </a>,
        );
      }
    } else if (boldText) {
      elements.push(<strong key={match.index}>{boldText}</strong>);
    } else if (newline) {
      elements.push(<br key={match.index} />);
    }

    lastIndex = match.index + fullMatch.length;
  }

  if (lastIndex < text.length) {
    elements.push(text.slice(lastIndex));
  }

  return (
    <div className="whitespace-pre-wrap leading-relaxed">
      {elements.map((el, i) => (
        <React.Fragment key={i}>{el}</React.Fragment>
      ))}
    </div>
  );
};

export default function WhatsAppBotWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  // Hide on all dashboard pages — checked AFTER all hooks
  const isDashboard =
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/admin");

  // --- State for interactive forms & feedback ---
  const [botState, setBotState] = useState("chatting");
  const [pendingInquiry, setPendingInquiry] = useState({
    name: "",
    teamId: "",
  });
  const [feedbackGiven, setFeedbackGiven] = useState(new Set());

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
          text: "📢 **Join our Community Channel** for instant announcements: [Join Here](https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K)\n\nYou can also ask me about competitions, deadlines, results, or how to get your certificate.",
          needsFeedback: false,
        },
      ]);
    }
  }, [isOpen]);

  // --- Handle Certificate Form Flow ---
  const handleCertificateFlow = async (userMessage) => {
    if (botState === "awaiting_name") {
      setPendingInquiry((prev) => ({ ...prev, name: userMessage }));
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          from: "bot",
          text: "Thanks. Now, please enter your **Team Unique ID** (e.g., archi_12345).",
          needsFeedback: false,
        },
      ]);
      setBotState("awaiting_team_id");
    } else if (botState === "awaiting_team_id") {
      setPendingInquiry((prev) => ({ ...prev, teamId: userMessage }));
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          from: "bot",
          text: "Got it. Finally, what is your **registered email address**?",
          needsFeedback: false,
        },
      ]);
      setBotState("awaiting_email");
    } else if (botState === "awaiting_email") {
      const email = userMessage;
      const { name, teamId } = pendingInquiry;

      setBotState("verifying");
      setIsTyping(true);

      try {
        // Secure Server-Side Check
        const response = await fetch("/api/verify-certificate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, teamId }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now(),
              from: "bot",
              text: `🎉 **Certificate Found!**\n\nWe found a certificate for **${name}** (${data.type}).\n\n[Click here to view and download](/competitions/get-certificate/${data.certificateId})`,
              needsFeedback: true,
            },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now(),
              from: "bot",
              text:
                data.error ||
                "❌ Sorry, we couldn't find a matching certificate. Please check your details and try again.",
              needsFeedback: false,
            },
          ]);
        }
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            from: "bot",
            text: "⚠️ Something went wrong while connecting to the server. Please try again later.",
            needsFeedback: false,
          },
        ]);
      }

      setIsTyping(false);
      setBotState("chatting");
      setPendingInquiry({ name: "", teamId: "" });
    }
  };

  const handleFeedback = (messageId, feedbackType) => {
    setFeedbackGiven((prev) => new Set(prev).add(messageId));
    toast.success("Thanks for your feedback!");
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newMessages = [
      ...messages,
      { id: Date.now(), from: "user", text: trimmed },
    ];
    setMessages(newMessages);
    setInput("");

    if (botState.startsWith("awaiting_")) {
      handleCertificateFlow(trimmed);
      return;
    }

    setIsTyping(true);
    setTimeout(() => {
      const botReply = getSmarterBotReply(trimmed);
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
      if (botReply.state && botReply.state !== "chatting") {
        setBotState(botReply.state);
      }
    }, 1000);
  };

  if (isDashboard) return null;

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {isOpen && (
          <div className="w-80 max-w-sm rounded-xl shadow-xl overflow-hidden mb-3 animate-slide-up border border-gray-200 bg-white">
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <FaWhatsapp size={18} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">DiscoverArch Bot</div>
                <div className="text-xs text-white/80">Online</div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="ml-auto p-1 rounded-full text-white/80 hover:bg-white/20 transition-colors"
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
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
                    <MarkdownRenderer text={m.text} />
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
