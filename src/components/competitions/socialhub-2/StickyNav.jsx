"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ArrowUpRight } from "lucide-react";

const navItems = [
  { id: "hero",          label: "Overview" },
  { id: "sustainability",label: "Sustainability" },
  { id: "timeline",      label: "Timeline" },
  { id: "prizes",        label: "Prizes" },
  { id: "brief",         label: "Brief" },
  { id: "process",       label: "Process" },
  { id: "jury",          label: "Jury" },
  { id: "rules",         label: "Rules" },
  { id: "winners",       label: "Winners" },
  { id: "faq",           label: "FAQ" },
];

export default function StickyNav({ isRegOpen }) {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 400);

      for (const item of [...navItems].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 88, behavior: "smooth" });
    }
  };

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/assets/competitions/socialhub-2/the%20social%20hub%20brief%202.0.pdf";
    a.download = "the social hub brief 2.0.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <>
      {/* Top navigation — appears after scrolling past hero */}
      <AnimatePresence>
        {isScrolled && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 inset-x-0 z-40 hidden lg:flex items-center justify-center px-8 py-2.5 bg-[#f5f3ee]/95 backdrop-blur-md border-b border-stone-300/80"
            style={{ marginTop: "var(--navbar-height, 60px)" }}
          >
            <div className="max-w-[1400px] w-full flex items-center justify-between">
              {/* Left spacer for optical center balance */}
              <div className="w-[180px] hidden xl:block flex-shrink-0" />

              {/* Center aligned section links */}
              <div className="flex-1 flex items-center justify-center gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors rounded ${
                      activeSection === item.id
                        ? "text-[#064e3b] bg-emerald-50 font-bold"
                        : "text-stone-400 hover:text-stone-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Actions on right */}
              <div className="flex items-center justify-end gap-3 flex-shrink-0 w-[180px]">
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-stone-500 hover:text-[#064e3b] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Brief
                </button>
                <a
                  href="/register?competition=socialhub-2"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064e3b] text-white text-[11px] font-mono uppercase tracking-wider rounded-full hover:bg-[#043d2e] transition-colors"
                >
                  Register
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Bottom floating action bar — mobile only */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed bottom-4 inset-x-4 z-40"
            style={{ bottom: "max(1rem, env(safe-area-inset-bottom, 1rem))" }}
          >
            <div className="flex items-center gap-2 p-2 bg-[#061a12]/95 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl">
              <button
                onClick={handleDownload}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 text-xs font-mono uppercase tracking-wider text-stone-400 hover:text-white transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Brief
              </button>
              <div className="w-px h-5 bg-white/10" />
              <a
                href="/register?competition=socialhub-2"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-[#064e3b] text-white text-xs font-mono uppercase tracking-wider rounded-xl transition-colors"
              >
                Register
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
