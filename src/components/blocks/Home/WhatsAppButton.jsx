"use client";
import { useEffect, useState, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Send, Phone, Mail } from "lucide-react";

export default function WhatsAppBotWidget() {
  const phoneNumber = "919889101119";
  const emailAddress = "contact.discoverarch@gmail.com";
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
  }, [isOpen, messages.length]);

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

  const keywordResponses = {
    register:
      "Registrations for 'The Social Hub' are now closed. You can check out our upcoming competition, 'Student Project Awards 2025' on our competitions page.",
    competition:
      "Our upcoming competition is the 'Student Project Awards 2025'. You can find more details on our competitions page. We also have past competitions like 'The Social Hub', 'ARCHIVEDA', and 'ARCHITOPIA' that you can explore in our archives.",
    result:
      "The results for 'The Social Hub' have been published! You can view the winning entries in the 'Featured' section of our website. You can also download your certificate from the 'Get Certificate' section.",
    selected:
      "The results for 'The Social Hub' have been published! You can view the winning entries in the 'Featured' section of our website. You can also download your certificate from the 'Get Certificate' section.",
    jury: "The final jury for 'The Social Hub' was successfully conducted on July 12th, 2025. You can watch a recording of the jury on our YouTube channel.",
    submission:
      "You can view past winning submissions in the 'Featured' section of our website. There you can find the winning entries for 'The Social Hub', 'ARCHIVEDA', and 'ARCHITOPIA'.",
    "team code":
      "Your unique team identification code will be emailed to you along with your registration confirmation.",
    "change team":
      "You can add new members to your team as long as the total does not exceed four. To request changes, please email us with your team's unique code and the new member's details.",
    "file size":
      "The maximum file size for submissions is 50MB. Please ensure your file is optimized before uploading.",
    submit:
      "You can submit your project through the official DiscoverArch website. The submission portal will be open during the submission period.",
    "community building":
      "You can design a variety of community-focused buildings, including cultural centers, libraries, museums, convention halls, community hubs, and public plazas.",
    eligible:
      "If your design focuses on community interaction, cultural engagement, or public use, it is likely eligible. If you're unsure, feel free to reach out to us on our social media platforms for clarification.",
    "team size":
      "Each team can have a maximum of four members. Solo participation is also welcome.",
    participate:
      "Our competitions are open to all undergraduate architecture students.",
    "different university":
      "Yes, you can form a team with students from different colleges or universities.",
    certificate:
      "You can download your certificate from the 'Get Certificate' section on our website. You will need to enter your name, email, and team ID to verify your identity.",
  };

  const getBotReply = (userMessage) => {
    const msg = userMessage.toLowerCase();
    const keywords = Object.keys(keywordResponses);
    const matchedKeyword = keywords.find((keyword) => msg.includes(keyword));

    if (matchedKeyword) {
      return { from: "bot", text: keywordResponses[matchedKeyword] };
    }

    return {
      from: "bot",
      text: (
        <div className="text-sm text-gray-800 space-y-2">
          <p>
            I'm sorry, I don't have the answer to that. You can try asking
            another question or contacting our team directly.
          </p>
          <div className="flex space-x-2">
            <a
              href={`https://api.whatsapp.com/send?phone=${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center bg-green-500 text-white text-xs px-3 py-2 rounded-full hover:bg-green-600 transition"
            >
              Message Us
            </a>
            <a
              href={`mailto:${emailAddress}`}
              className="flex-1 text-center bg-blue-500 text-white text-xs px-3 py-2 rounded-full hover:bg-blue-600 transition"
            >
              Email Us
            </a>
          </div>
        </div>
      ),
    };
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
                <div className="text-xs text-white/80">Online</div>
              </div>
            </div>

            <div
              ref={chatRef}
              className="bg-[#ece5dd] h-72 overflow-y-auto px-3 py-3 space-y-2 text-sm"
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
