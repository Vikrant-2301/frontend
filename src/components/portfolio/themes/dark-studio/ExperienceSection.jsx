// themes/dark-studio/ExperienceSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function DarkStudioExperienceSection({ portfolio, userProfile }) {
  const experiences = userProfile?.workExperience || [];
  if (!experiences.length || portfolio?.showExperience === false) return null;

  return (
    <section id="experience" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Career</span>
        </div>

        <h2 className="ds-serif font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight text-white/90 mb-16">
          Work Experience
        </h2>

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              className="grid sm:grid-cols-[180px_1fr] gap-8 py-10 ds-border border-x-0 border-t-0 group"
            >
              <div>
                {exp.duration && (
                  <p className="text-xs font-medium text-white/30 tracking-wider mb-2">{exp.duration}</p>
                )}
                <p className="text-sm font-semibold ds-accent">{exp.company}</p>
              </div>
              <div>
                <h3 className="ds-serif font-semibold text-2xl text-white/90 mb-3 italic">{exp.role}</h3>
                {exp.description && (
                  <p className="text-sm text-white/40 leading-relaxed">{exp.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
