// src/components/portfolio/themes/minimal/ExperienceSection.jsx
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ChevronDown } from "lucide-react";

export default function MinimalExperienceSection({ portfolio, userProfile }) {
  const experiences = userProfile?.workExperience || [];
  const [open, setOpen] = useState(null);
  if (!experiences.length || portfolio?.showExperience === false) return null;

  return (
    <section id="experience" className="py-32 bg-[#111] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex items-end gap-12 mb-20 flex-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">Career Path</p>
            <h2 className="text-4xl lg:text-5xl font-black text-white">Work Experience</h2>
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="hidden lg:block text-sm text-white/20 font-medium mb-3"
          >
            {experiences.length} position{experiences.length !== 1 ? "s" : ""}
          </motion.span>
        </div>

        {/* Timeline list */}
        <div className="space-y-0 divide-y divide-white/[0.05]">
          {experiences.map((exp, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between py-7 text-left group hover:bg-white/[0.02] px-0 transition-colors rounded-xl"
                >
                  <div className="flex items-center gap-6">
                    {/* Index */}
                    <span className="text-xs font-black text-white/15 tabular-nums w-6 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-black text-white text-lg group-hover:text-white transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-white/40 font-medium mt-0.5">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    {exp.duration && (
                      <span className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-white/30 bg-white/[0.04] border border-white/[0.06] px-3.5 py-1.5 rounded-full">
                        <Calendar className="w-3 h-3" /> {exp.duration}
                      </span>
                    )}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/40 group-hover:text-white group-hover:bg-white/10 transition-colors"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && exp.description && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-12 pr-4">
                        <p className="text-[15px] text-white/40 leading-[1.9]">{exp.description}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
