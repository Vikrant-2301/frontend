"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaTimes } from "react-icons/fa";
import { ArrowRight, Sparkles } from "lucide-react";

const alertVariants = {
  hidden: { opacity: 0, x: 50, scale: 0.95, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 400, damping: 30, mass: 1 },
  },
  exit: {
    opacity: 0,
    x: 20,
    scale: 0.95,
    filter: "blur(10px)",
    transition: { duration: 0.2 },
  },
};

export default function CommunityAlert() {
  const [isVisible, setIsVisible] = useState(false);

  // Delay appearance slightly to not overwhelm the user immediately on load
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={alertVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          // Positioned below navbar (approx top-24), with responsive margins
          className="fixed top-24 right-4 z-[9990] w-full max-w-[22rem]"
        >
          <div className="relative group">
            {/* Absolute Glow Effect behind the card */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-400 to-emerald-600 rounded-2xl opacity-30 blur-md group-hover:opacity-60 transition duration-500"></div>

            <div className="relative overflow-hidden bg-white/90 backdrop-blur-xl border border-white/60 shadow-2xl shadow-green-900/10 rounded-2xl">
              {/* Decorative Background Elements */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl"></div>

              <div className="flex p-1.5">
                <a
                  href="https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center gap-4 p-3 pr-8 rounded-xl transition-all duration-300 hover:bg-green-50/50 group/link"
                >
                  {/* Icon Container */}
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 group-hover/link:scale-110 transition-transform duration-300">
                      <FaWhatsapp size={24} />
                    </div>
                    {/* Pulsing Ring for Attention */}
                    <div className="absolute inset-0 rounded-full border-2 border-green-500/50 animate-ping opacity-20"></div>
                    <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                      <div className="bg-red-500 w-2.5 h-2.5 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Sparkles size={10} className="text-amber-500" />
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                        New Community
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-950 leading-tight">
                      Don't miss announcements!
                    </h3>
                    <div className="flex items-center gap-1 mt-1 text-xs font-medium text-slate-500 group-hover/link:text-emerald-600 transition-colors">
                      <span>Join WhatsApp Channel</span>
                      <ArrowRight
                        size={12}
                        className="transition-transform duration-300 group-hover/link:translate-x-1"
                      />
                    </div>
                  </div>
                </a>

                {/* Close Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setIsVisible(false);
                  }}
                  className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors z-10"
                  aria-label="Close alert"
                >
                  <FaTimes size={12} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
