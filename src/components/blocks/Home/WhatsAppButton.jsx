"use client";
import { useEffect, useState, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Send } from "lucide-react";

export default function WhatsAppBotWidget() {
  const phoneNumber = "919889101119";
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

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
        { from: "bot", text: `${getGreeting()}, I’m DiscoverArch Bot 👋` },
        {
          from: "bot",
          text: "Ask me anything about registration, competitions, or results.",
        },
      ]);
    }
  }, [isOpen]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newMessages = [...messages, { from: "user", text: trimmed }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botReply = getBotReply(trimmed);
      setMessages([...newMessages, botReply]);
      setIsTyping(false);
    }, 1000);
  };

  const getBotReply = (userMessage) => {
    const msg = userMessage.toLowerCase();

    if (msg.includes("register")) {
      return {
        from: "bot",
        text: "Registrations are closed as of now. Follow us on Instagram for future competitions.",
      };
    } else if (msg.includes("competition")) {
      return {
        from: "bot",
        text: "We organize exciting architecture competitions regularly! Stay tuned on our Instagram.",
      };
    } else if (msg.includes("result") || msg.includes("selected")) {
      return {
        from: "bot",
        text: "You will get an email if you are selected.",
      };
    } else if (msg.includes("jury")) {
      return { from: "bot", text: "The jury is scheduled on 12 June." };
    } else if (msg.includes("submission")) {
      return {
        from: "bot",
        text: "You can view past submissions in the 'Featured' section of our website.",
      };
    } else if (msg.includes("team") && msg.includes("code")) {
      return {
        from: "bot",
        text: "The Unique Identification Code will be mailed to your registered email address along with the confirmation mail.",
      };
    } else if (msg.includes("change") && msg.includes("team")) {
      return {
        from: "bot",
        text: "Teams can add new members up to a total of 4. For changes, email us with your team's unique code and new member details.",
      };
    } else if (msg.includes("file size")) {
      return {
        from: "bot",
        text: "The submission file size should not exceed 50MB.",
      };
    } else if (msg.includes("submit")) {
      return {
        from: "bot",
        text: "You can submit your project through the official DiscoverArch website.",
      };
    } else if (msg.includes("community") && msg.includes("building")) {
      return {
        from: "bot",
        text: "You can design cultural centers, libraries, museums, convention halls, community hubs, public plazas, or any space fostering social interaction.",
      };
    } else if (msg.includes("eligible")) {
      return {
        from: "bot",
        text: "If your design focuses on community interaction or public use, it's likely eligible. If unsure, reach out on our social platforms.",
      };
    } else if (msg.includes("team size")) {
      return {
        from: "bot",
        text: "Each team can have a maximum of four members. Solo participation is also allowed.",
      };
    } else if (msg.includes("who") && msg.includes("participate")) {
      return {
        from: "bot",
        text: "Undergraduate Architecture students from any year can participate.",
      };
    } else if (msg.includes("different university")) {
      return {
        from: "bot",
        text: "Yes, you can form a team with students from different colleges or universities.",
      };
    } else {
      return {
        from: "bot",
        text: (
          <div className="text-sm text-gray-800 space-y-1">
            <p>I didn’t understand that. You can talk to our team below 👇</p>
            <a
              href={`https://api.whatsapp.com/send?phone=${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block bg-green-500 text-white text-xs px-3 py-1 rounded-full hover:bg-green-600 transition"
            >
              💬 Message Us on WhatsApp
            </a>
          </div>
        ),
      };
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {isOpen && (
          <div className="w-80 max-w-sm rounded-xl shadow-xl overflow-hidden mb-3 animate-slide-up border border-gray-200 bg-white">
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <FaWhatsapp size={18} />
              </div>
              <div>
                <div className="font-semibold text-sm">DiscoverArch Bot</div>
                <div className="text-xs text-white/80">online</div>
              </div>
            </div>

            <div
              ref={chatRef}
              className="bg-[#ece5dd] max-h-72 overflow-y-auto px-3 py-3 space-y-2 text-sm"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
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
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="inline-block px-3 py-2 bg-white rounded-xl shadow animate-pulse text-gray-500 text-left max-w-max">
                  typing<span className="animate-bounce">...</span>
                </div>
              )}
            </div>

            <div className="bg-white px-3 py-2 flex items-center gap-2 border-t border-gray-200">
              <input
                type="text"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 text-sm px-3 py-1.5 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button
                onClick={handleSend}
                className="text-green-500 hover:text-green-600 p-2"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-[#25D366] hover:bg-[#1ebe5d] text-white p-4 rounded-full shadow-lg transition-transform duration-300 hover:scale-110"
        >
          <FaWhatsapp size={24} />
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
      `}</style>
    </>
  );
}
