// src/components/portfolio/themes/minimal/EducationSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function MinimalEducationSection({ portfolio, userProfile }) {
  const education = userProfile?.education || [];
  if (!education.length || portfolio?.showEducation === false) return null;

  return (
    <section id="education" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Glow from the left */}
      <div className="absolute top-0 left-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:w-1/3 lg:sticky lg:top-32"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">Academic</p>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-8">Education</h2>
            <div className="hidden lg:block w-12 h-px bg-white/20" />
          </motion.div>

          <div className="lg:w-2/3 space-y-6">
            {education.map((edu, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative bg-[#111] border border-white/[0.04] p-8 sm:p-10 rounded-3xl hover:border-white/10 transition-colors"
              >
                {/* Glow behind the card on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1.5">{edu.degree}</h3>
                    <p className="text-sm font-semibold text-white/50">{edu.institution}</p>
                  </div>
                  {edu.year && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/30 bg-white/[0.04] px-3.5 py-1.5 rounded-full shrink-0 border border-white/[0.06]">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {edu.year}
                    </span>
                  )}
                </div>
                {edu.description && (
                  <p className="relative z-10 text-[15px] text-white/40 leading-[1.8] mt-6 border-t border-white/[0.04] pt-6">
                    {edu.description}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
