"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { end: 1200, suffix: "+", label: "Participants", sub: "Season 1.0 global registrations" },
  { end: 25,   suffix: "+", label: "Countries",    sub: "Worldwide student representation" },
  { end: 3,    suffix: "",  label: "Jury Experts", sub: "International architects & planners" },
  { end: 20,   suffix: "K", label: "Prize Pool",   sub: "₹ Cash directly transferred", prefix: "₹" },
  { end: 100,  suffix: "+", label: "Entries",       sub: "Designs submitted for review" },
  { end: 10,   suffix: "",  label: "Honorable\nMentions", sub: "Published in annual e-book" },
];

function CountUp({ end, suffix = "", prefix = "", duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);
  const startTime = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!isInView) return;

    const step = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / (duration * 1000), 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * end));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setVal(end);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{val}{suffix}
    </span>
  );
}

export default function AnimatedStats() {
  return (
    <section id="stats" className="relative bg-[#f5f3ee] overflow-hidden">
      {/* Top accent line in emerald */}
      <div className="w-full h-px bg-stone-300/60" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-stone-300/70 mb-16"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
            By the Numbers
          </h2>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            The Social Hub 1.0 in data — a benchmark for what Season 2.0 aims to surpass.
          </p>
        </motion.div>

        {/* Stat grid — no cards, just oversized numbers over thin rules */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 divide-x divide-stone-300/50 border border-stone-300/50">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex flex-col p-6 sm:p-8 lg:p-10 border-b sm:border-b-0 border-stone-300/50 last:border-b-0"
            >
              {/* Big number */}
              <div className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-none tracking-tight text-slate-900 mb-3">
                <CountUp end={s.end} suffix={s.suffix} prefix={s.prefix || ""} />
              </div>

              {/* Label */}
              <div className="text-sm font-semibold text-slate-700 mb-1 whitespace-pre-line">
                {s.label}
              </div>
              <div className="text-[11px] text-stone-400 font-light leading-snug">
                {s.sub}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
