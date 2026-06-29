// themes/brutalist/SoftwareSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

const LEVEL_COLORS = {
  learning:   { label: "Learning",   pct: "20%", color: "#FFD60A" },
  familiar:   { label: "Familiar",   pct: "45%", color: "#00D4FF" },
  proficient: { label: "Proficient", pct: "72%", color: "#FF2D6B" },
  expert:     { label: "Expert",     pct: "96%", color: "#0D0D0D" },
};

// Icon initials color map
const ICON_COLORS = [
  "#00D4FF", "#FFD60A", "#FF2D6B", "#7C3AED", "#059669",
  "#EA580C", "#0369A1", "#DC2626",
];

export default function BrutalistSoftwareSection({ portfolio }) {
  const list = portfolio?.softwareList || [];
  if (!list.length || portfolio?.showSoftware === false) return null;

  return (
    <section id="software" className="py-20 bg-[#F5F5F0] border-b-2 border-black/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">
            Tools &amp; Technology
          </span>
          <div className="flex-1 h-px bg-black/15" />
        </div>

        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-12 uppercase">
          Software &amp; Languages
        </h2>

        {/* Icon grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mb-16">
          {list.map((item, i) => {
            const color = ICON_COLORS[i % ICON_COLORS.length];
            const initials = item.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className="w-14 h-14 flex items-center justify-center border-2 border-black/20 shadow-[3px_3px_0_#0D0D0D] text-white font-black text-sm"
                  style={{ background: color }}
                >
                  {initials}
                </div>
                <span className="brut-mono text-[10px] font-bold text-center text-black/70 uppercase tracking-wide leading-tight">
                  {item.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Progress bars */}
        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
          {list.map((item, i) => {
            const cfg = LEVEL_COLORS[item.level] || LEVEL_COLORS.proficient;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm text-black">{item.name}</span>
                  <span className="brut-mono text-[11px] font-bold text-black/50">{cfg.label}</span>
                </div>
                <div className="h-2.5 bg-black/10 border border-black/15 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: cfg.pct }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.05 + 0.2, ease: "easeOut" }}
                    className="h-full"
                    style={{ background: cfg.color }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
