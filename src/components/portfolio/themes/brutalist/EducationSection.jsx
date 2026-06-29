// themes/brutalist/EducationSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function BrutalistEducationSection({ portfolio, userProfile }) {
  const education = userProfile?.education || [];
  if (!education.length || portfolio?.showEducation === false) return null;

  return (
    <section id="education" className="py-20 border-b-2 border-black/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">Background</span>
          <div className="flex-1 h-px bg-black/10" />
        </div>

        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-16 uppercase">Education</h2>

        <div className="space-y-0">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="grid sm:grid-cols-[120px_1fr] gap-6 border-b-2 border-black/10 py-8"
            >
              <div>
                <span className="brut-mono text-[#FF2D6B] font-bold text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {edu.year && (
                  <p className="brut-mono text-[11px] text-black/40 font-bold mt-1">{edu.year}</p>
                )}
              </div>
              <div>
                <h3 className="font-black text-xl text-black mb-1">{edu.degree}</h3>
                <p className="brut-mono text-sm font-bold text-[#FF2D6B]">{edu.institution}</p>
                {edu.description && (
                  <p className="text-sm text-black/50 leading-relaxed mt-2">{edu.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
