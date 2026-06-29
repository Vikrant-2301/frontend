// themes/brutalist/SpecializationsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

const TAG_CLASSES = [
  "brut-tag-cyan",
  "brut-tag-yellow",
  "brut-tag-magenta",
  "brut-tag-black",
  "brut-tag-white",
];

export default function BrutalistSpecializationsSection({ portfolio }) {
  const specs = portfolio?.specializations || [];
  if (!specs.length || portfolio?.showSpecializations === false) return null;

  return (
    <section id="specializations" className="py-20 border-b-2 border-black/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">
            Expertise
          </span>
          <div className="flex-1 h-px bg-black/10" />
        </div>

        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-12 uppercase">
          Specializations
        </h2>

        <div className="flex flex-wrap gap-4">
          {specs.map((spec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85, rotate: -1 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-center gap-2"
            >
              <span className={`brut-mono text-sm font-bold uppercase tracking-wider px-5 py-3 shadow-[3px_3px_0_#0D0D0D] ${TAG_CLASSES[i % TAG_CLASSES.length]}`}>
                {spec}
              </span>
              {/* Decorative asterisk between tags */}
              {i < specs.length - 1 && (
                <span className="text-black/20 text-xl font-black select-none">✳</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
