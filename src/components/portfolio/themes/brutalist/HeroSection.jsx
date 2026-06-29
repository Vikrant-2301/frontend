// themes/brutalist/HeroSection.jsx
"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Briefcase, ArrowDown } from "lucide-react";

const AVAIL = {
  available:           { text: "Available for projects", color: "bg-emerald-400" },
  open:                { text: "Open to opportunities", color: "bg-blue-400" },
  busy:                { text: "Currently busy",         color: "bg-amber-400" },
  "prefer-not-to-say": { text: null,                    color: "" },
};

// Ruler tick marks
function Ruler() {
  const ticks = Array.from({ length: 30 }, (_, i) => i * 50);
  return (
    <div className="absolute top-0 left-0 right-0 h-8 border-b-2 border-black/15 flex items-end overflow-hidden select-none pointer-events-none z-10">
      {ticks.map((t, i) => (
        <div key={i} style={{ left: t }} className="absolute bottom-0 flex flex-col items-center">
          <span className="text-[8px] font-mono text-black/30 mb-0.5">{t}</span>
          <div className={`bg-black/20 ${i % 2 === 0 ? "h-2 w-px" : "h-1 w-px"}`} />
        </div>
      ))}
    </div>
  );
}

export default function BrutalistHeroSection({ portfolio, userProfile }) {
  const fullName = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ") || "Architect";
  const avail = AVAIL[portfolio?.contactAvailability] || AVAIL["prefer-not-to-say"];
  const currentOrg = userProfile?.nameOfOrganisation;
  const location = userProfile?.currentLocation;
  const headline = portfolio?.headline || userProfile?.professionalTitle || "";

  const scrollDown = () => {
    const el = document.querySelector("#about") || document.querySelector("#projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen brut-grid-bg flex flex-col overflow-hidden">
      <Ruler />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-8 pt-12 pb-6 mt-6">
        <div className="flex items-center gap-6">
          {["Home","About","Work","Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="brut-mono text-[11px] font-bold uppercase tracking-widest text-black/50 hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </div>
        {avail.text && (
          <div className="flex items-center gap-2 border-2 border-black/20 rounded-full px-4 py-1.5">
            <span className={`w-2 h-2 rounded-full animate-pulse ${avail.color}`} />
            <span className="brut-mono text-[10px] font-bold uppercase tracking-widest text-black/60">
              {avail.text}
            </span>
          </div>
        )}
      </nav>

      {/* Main hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">

        {/* Sticky note badges */}
        <div className="relative w-full max-w-4xl mb-6">
          {currentOrg && (
            <motion.div
              initial={{ opacity: 0, rotate: -3, y: 10 }}
              animate={{ opacity: 1, rotate: -1.5, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute left-4 sm:left-16 top-0 brut-sticky"
            >
              Currently at {currentOrg}
            </motion.div>
          )}
          {location && (
            <motion.div
              initial={{ opacity: 0, rotate: 3, y: 10 }}
              animate={{ opacity: 1, rotate: 1.2, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute right-4 sm:right-16 top-0 brut-sticky brut-sticky-cyan"
            >
              <MapPin className="inline w-3 h-3 mr-1" />{location}
            </motion.div>
          )}
          <div className="h-10" />
        </div>

        {/* "my name is" cursive label */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "'Dancing Script', cursive", fontSize: "clamp(1rem, 2.5vw, 1.4rem)" }}
          className="text-black/50 mb-2"
        >
          my name is
        </motion.p>

        {/* Big name in selection box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-block mb-8"
        >
          {/* Selection handles */}
          {["tl","tr","bl","br"].map(pos => (
            <span key={pos} className={`absolute w-3 h-3 bg-[#00D4FF] border-2 border-black
              ${pos.includes("t") ? "-top-1.5" : "-bottom-1.5"}
              ${pos.includes("l") ? "-left-1.5" : "-right-1.5"}`}
            />
          ))}
          <div className="border-2 border-dashed border-[#00D4FF] px-4 py-2">
            <h1
              className="brut-mono font-bold text-[clamp(3rem,12vw,9rem)] leading-none tracking-tighter uppercase"
              style={{ letterSpacing: "-0.04em" }}
            >
              {fullName}
            </h1>
          </div>
        </motion.div>

        {/* Headline */}
        {headline && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="brut-mono text-xs font-bold uppercase tracking-[0.3em] text-black/50 mb-10 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
            {headline}
          </motion.p>
        )}

        {/* Profile photo as Polaroid */}
        {userProfile?.profilePic && (
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 3 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block"
          >
            <div className="bg-white border-2 border-black/20 p-2.5 pb-8 shadow-[6px_6px_0_rgba(0,0,0,0.15)] rotate-2">
              <div className="w-36 h-36 overflow-hidden">
                <Image src={userProfile.profilePic} alt={fullName} width={160} height={160}
                  className="object-cover w-full h-full" />
              </div>
              <p className="brut-mono text-[10px] text-black/40 text-center mt-2">2026</p>
            </div>
          </motion.div>
        )}

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => { const el = document.querySelector("#contact"); if(el) el.scrollIntoView({behavior:"smooth"}); }}
            className="brut-mono text-sm font-bold uppercase tracking-wider px-8 py-3.5 bg-[#00D4FF] border-2 border-black hover:bg-[#FFD60A] transition-colors duration-200 shadow-[4px_4px_0_#0D0D0D]"
          >
            Contact Me
          </button>
          <button
            onClick={() => { const el = document.querySelector("#projects"); if(el) el.scrollIntoView({behavior:"smooth"}); }}
            className="brut-mono text-sm font-bold uppercase tracking-wider px-8 py-3.5 bg-white border-2 border-black hover:bg-black hover:text-white transition-colors duration-200 shadow-[4px_4px_0_#0D0D0D]"
          >
            View Work
          </button>
        </motion.div>
      </div>

      {/* Scroll nudge */}
      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="brut-mono text-[9px] uppercase tracking-[0.3em] text-black/30">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown className="w-4 h-4 text-black/30" />
        </motion.div>
      </motion.button>
    </section>
  );
}
