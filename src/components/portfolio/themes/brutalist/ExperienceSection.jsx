// themes/brutalist/ExperienceSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function BrutalistExperienceSection({ portfolio, userProfile }) {
  const experiences = userProfile?.workExperience || [];
  if (!experiences.length || portfolio?.showExperience === false) return null;

  return (
    <section id="experience" className="py-20 bg-[#0D0D0D] text-white border-b-2 border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Career Path</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-16 uppercase">
          Work Experience
        </h2>

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              className="grid sm:grid-cols-[120px_1fr] gap-6 border-b border-white/10 py-8 group"
            >
              {/* Number + date */}
              <div className="flex sm:flex-col gap-3 sm:gap-1">
                <span className="brut-mono text-[#00D4FF] font-bold text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {exp.duration && (
                  <span className="brut-mono text-xs text-white/30 font-bold">
                    {exp.duration}
                  </span>
                )}
              </div>

              {/* Content */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h3 className="font-black text-xl text-white">{exp.role}</h3>
                  <span className="brut-mono text-xs font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1.5 self-start">
                    {exp.company}
                  </span>
                </div>
                {exp.description && (
                  <p className="text-sm text-white/50 leading-relaxed">{exp.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
