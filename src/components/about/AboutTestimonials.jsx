"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const quotes = [
  {
    text: "It was truly a global showcase of ideas - a world tour of architectural thinking. The level of work presented by students across different schools was exceptional, reflecting a very high standard of competition.",
    name: "Ar. Yatin Pandya",
    role: "Founder, RMA Architects",
    tag: "Jury, Student Project Awards,2025",
  },
  {
    text: "It was an incredible competition to judge, given the diversity in ideas, scales, and approaches. Students have clearly invested significant time and detail into their work, resulting in truly high-quality outcomes. It is inspiring to see such commitment and potential across participants.",
    name: "Ar. Amrutha Kishor",
    role: "Founder, Elemental",
    tag: "Jury, Student Project Awards,2025",
  },
  {
    text: "This platform offers a unique opportunity to explore a wide range of ideas across different topics, contexts, and scales—from product design to large landscapes. What makes it truly valuable is not just the competition, but the exposure to diverse approaches from students around the world. It encourages participants to step beyond their immediate circles and broaden their perspective.",
    name: "Dr. Silvia Covarino",
    role: "Associate Professor, German University Cairo",
    tag: "Jury, Student Project Awards,2025",
  },
  {
    text: "Congratulations to the team for conducting this program so effectively. It is clear that an immense amount of hard work has gone into framing and organizing this platform so thoughtfully. Initiatives like this hold great relevance and should certainly continue in the future, as they provide meaningful opportunities for learning, growth, and recognition.",
    name: "Ar. Jeet Kumar Gupta",
    role: "Former Chief Town Planner, Sharda Prime Ltd.",
    tag: "Jury, The Social Hub",
  },
  {
    text: "It is evident that every participant has worked incredibly hard—there is not a single design that lacks merit. The dedication, presentation, and thought behind each project truly stand out. What is important to remember is that any of these ideas has the potential to evolve into something meaningful in the future.",
    name: "Ar. Ruchipurna Jena",
    role: "Principal Architect at Prakriti Architects",
    tag: "Jury, The Social Hub",
  },
];

/* ─── Progress dots ─────────────────────────────────────────── */
function Dots({ total, active, onSelect }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className="relative h-1 rounded-full transition-all duration-500 overflow-hidden"
          style={{ width: i === active ? "28px" : "8px", background: "rgba(255,255,255,0.1)" }}
        >
          {i === active && (
            <motion.div
              layoutId="dot"
              className="absolute inset-0 rounded-full"
              style={{ background: "#2563eb" }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

export default function AboutTestimonials() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => setActive(p => (p + 1) % quotes.length), 6000);
    return () => clearInterval(timer);
  }, []);

  // GSAP section reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    gsap.fromTo(el.querySelector(".gs-header"),
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" } }
    );
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  const q = quotes[active];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #02091a 0%, #04102a 100%)" }}
    >
      {/* Grain */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }} />

      {/* Ambient orbs */}
      <div className="absolute -top-48 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(29,78,216,0.12) 0%, transparent 70%)" }} />
      <div className="absolute -bottom-48 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(29,78,216,0.08) 0%, transparent 70%)" }} />

      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(29,78,216,0.5), transparent)" }} />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        {/* Label */}
        <div className="gs-header mb-16 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-5 h-px bg-blue-600" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-400">Words from the Experts</span>
            <div className="w-5 h-px bg-blue-600" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            What the community says.
          </h2>
        </div>

        {/* Animated quote card */}
        <div
          className="relative rounded-2xl border overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(32px)",
            borderColor: "rgba(255,255,255,0.07)",
            minHeight: "320px",
          }}
        >
          {/* Decorative corner glow */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(29,78,216,0.14) 0%, transparent 70%)", transform: "translate(-30%, -30%)" }} />
          <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)", transform: "translate(30%, 30%)" }} />

          <div className="relative z-10 p-8 md:p-12">
            {/* Tag */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active + "-tag"}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.35 }}
              >
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold tracking-[0.18em] uppercase border mb-8"
                  style={{ borderColor: "rgba(29,78,216,0.3)", background: "rgba(29,78,216,0.1)", color: "#60a5fa" }}
                >
                  {q.tag}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Quote text */}
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active + "-quote"}
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg md:text-xl lg:text-2xl text-white/85 font-light leading-relaxed tracking-wide mb-10"
              >
                &ldquo;{q.text}&rdquo;
              </motion.blockquote>
            </AnimatePresence>

            {/* Attribution + nav */}
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active + "-attr"}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold text-white border"
                    style={{ background: "rgba(29,78,216,0.25)", borderColor: "rgba(29,78,216,0.3)" }}
                  >
                    {q.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white tracking-tight">{q.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{q.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center gap-4">
                <Dots total={quotes.length} active={active} onSelect={setActive} />
                <div className="flex gap-2">
                  <button
                    onClick={() => setActive(p => (p - 1 + quotes.length) % quotes.length)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/10"
                    style={{ borderColor: "rgba(255,255,255,0.1)" }}
                  >
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" className="text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => setActive(p => (p + 1) % quotes.length)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/10"
                    style={{ borderColor: "rgba(255,255,255,0.1)" }}
                  >
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" className="text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Auto-progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: "rgba(255,255,255,0.05)" }}>
            <motion.div
              key={active}
              className="h-full"
              style={{ background: "linear-gradient(90deg, #1d4ed8, #3b82f6)" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
            />
          </div>
        </div>

        {/* Surrounding mini quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          {quotes.filter((_, i) => i !== active).slice(0, 3).map((q2, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              onClick={() => setActive(quotes.indexOf(q2))}
              className="text-left p-4 rounded-xl border transition-all duration-300 hover:border-blue-500/30 hover:bg-white/[0.03]"
              style={{ borderColor: "rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.015)" }}
            >
              <p className="text-slate-500 text-[12px] leading-relaxed line-clamp-2">&ldquo;{q2.text.slice(0, 70)}…&rdquo;</p>
              <p className="text-[10px] font-semibold text-slate-600 mt-2">{q2.name}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
