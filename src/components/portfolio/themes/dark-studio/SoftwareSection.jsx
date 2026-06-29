// themes/dark-studio/SoftwareSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

const LEVEL = {
  learning:   { label: "Learning",   pct: "20%", color: "#6B7280" },
  familiar:   { label: "Familiar",   pct: "45%", color: "#9CA3AF" },
  proficient: { label: "Proficient", pct: "72%", color: "#C9A84C" },
  expert:     { label: "Expert",     pct: "96%", color: "#E5C06A" },
};

export default function DarkStudioSoftwareSection({ portfolio }) {
  const list = portfolio?.softwareList || [];
  if (!list.length || portfolio?.showSoftware === false) return null;

  return (
    <section id="software" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Tools &amp; Technology</span>
        </div>

        <h2 className="ds-serif font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight text-white/90 mb-16">
          Software &amp; Languages
        </h2>

        <div className="grid sm:grid-cols-2 gap-x-16 gap-y-8">
          {list.map((item, i) => {
            const cfg = LEVEL[item.level] || LEVEL.proficient;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-medium text-sm text-white/80">{item.name}</span>
                  <span className="text-[11px] font-medium" style={{ color: cfg.color }}>{cfg.label}</span>
                </div>
                <div className="h-px bg-white/8 relative overflow-visible">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: cfg.pct }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: i * 0.06 + 0.25, ease: "easeOut" }}
                    className="absolute top-0 h-px"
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
