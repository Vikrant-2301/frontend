// themes/dark-studio/HeroSection.jsx
"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ArrowDown, Linkedin } from "lucide-react";

const AVAIL = {
  available:           { text: "Available for Work",    dot: "bg-emerald-400" },
  open:                { text: "Open to Opportunities", dot: "bg-blue-400" },
  busy:                { text: "Currently Busy",        dot: "bg-amber-400" },
  "prefer-not-to-say": { text: null,                   dot: "" },
};

export default function DarkStudioHeroSection({ portfolio, userProfile }) {
  const fullName = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ") || "Architect";
  const avail = AVAIL[portfolio?.contactAvailability] || AVAIL["prefer-not-to-say"];
  const headline = portfolio?.headline || userProfile?.professionalTitle || "";

  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(201,168,76,0.08) 0%, transparent 70%), #080808" }}>

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6">
        <span className="ds-serif text-lg font-semibold tracking-widest ds-accent">
          {userProfile?.firstName?.[0]}{userProfile?.lastName?.[0] || "A"}
        </span>
        <div className="flex items-center gap-8">
          {["About", "Work", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="text-xs font-medium uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
        {avail.text && (
          <div className="flex items-center gap-2 ds-border rounded-full px-4 py-1.5">
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${avail.dot}`} />
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">{avail.text}</span>
          </div>
        )}
      </nav>

      {/* Main */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-8 w-full">
          <div className="flex flex-col lg:flex-row items-start gap-16">

            {/* Text */}
            <div className="flex-1 pt-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="ds-divider mb-10 block" />

                <h1 className="ds-serif font-bold leading-[1] mb-6"
                  style={{ fontSize: "clamp(4rem, 11vw, 9rem)" }}>
                  <em className="ds-accent">{userProfile?.firstName || "—"}</em><br/>
                  <span className="text-white/90">{userProfile?.lastName || ""}</span>
                </h1>

                {headline && (
                  <p className="text-white/40 font-light text-lg leading-relaxed mb-10 max-w-md">
                    {headline}
                  </p>
                )}

                {userProfile?.currentLocation && (
                  <p className="flex items-center gap-1.5 text-sm text-white/30 mb-10">
                    <MapPin className="w-3.5 h-3.5" /> {userProfile.currentLocation}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <button onClick={() => { const el = document.querySelector("#projects"); if(el) el.scrollIntoView({behavior:"smooth"}); }}
                    className="px-7 py-3.5 bg-[#C9A84C] text-black font-semibold text-sm tracking-wider hover:bg-[#E5C06A] transition-colors">
                    View Work
                  </button>
                  <button onClick={() => { const el = document.querySelector("#contact"); if(el) el.scrollIntoView({behavior:"smooth"}); }}
                    className="px-7 py-3.5 ds-border text-white/70 font-medium text-sm tracking-wider hover:text-white hover:border-white/30 transition-colors">
                    Get In Touch
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Photo */}
            {userProfile?.profilePic && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="lg:w-80 flex-shrink-0"
              >
                <div className="relative">
                  <div className="absolute -inset-px bg-gradient-to-b from-[#C9A84C]/30 to-transparent rounded-none" />
                  <div className="w-full aspect-[4/5] overflow-hidden border border-white/10 relative">
                    <Image src={userProfile.profilePic} alt={fullName} fill
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  {/* Gold corner accents */}
                  {["-top-2 -left-2", "-top-2 -right-2", "-bottom-2 -left-2", "-bottom-2 -right-2"].map((pos, i) => (
                    <div key={i} className={`absolute ${pos} w-4 h-4`}
                      style={{ borderColor: "#C9A84C", borderWidth: i < 2 ? "1px 0 0 1px" : "0 1px 1px 0", borderStyle: "solid" }} />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/20">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown className="w-3.5 h-3.5 text-white/20" />
        </motion.div>
      </motion.div>
    </section>
  );
}
