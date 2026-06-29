// themes/dark-studio/EducationSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function DarkStudioEducationSection({ portfolio, userProfile }) {
  const education = userProfile?.education || [];
  if (!education.length || portfolio?.showEducation === false) return null;

  return (
    <section id="education" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Academic Background</span>
        </div>

        <h2 className="ds-serif font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight text-white/90 mb-16">
          Education
        </h2>

        <div className="space-y-0">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              className="grid sm:grid-cols-[180px_1fr] gap-8 py-10 ds-border border-x-0 border-t-0"
            >
              <div>
                {edu.year && (
                  <p className="text-xs font-medium text-white/30 tracking-wider mb-2">{edu.year}</p>
                )}
                <p className="text-sm font-semibold ds-accent">{edu.institution}</p>
              </div>
              <div>
                <h3 className="ds-serif font-semibold text-2xl text-white/90 italic mb-2">{edu.degree}</h3>
                {edu.description && (
                  <p className="text-sm text-white/40 leading-relaxed mt-2">{edu.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
