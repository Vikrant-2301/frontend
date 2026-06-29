// themes/dark-studio/SpecializationsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function DarkStudioSpecializationsSection({ portfolio }) {
  const specs = portfolio?.specializations || [];
  if (!specs.length || portfolio?.showSpecializations === false) return null;

  return (
    <section id="specializations" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Expertise</span>
        </div>

        <div className="flex flex-wrap gap-3">
          {specs.map((spec, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="ds-serif ds-tag text-base py-2.5 px-6 italic cursor-default hover:bg-[#C9A84C]/10 transition-colors"
            >
              {spec}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
