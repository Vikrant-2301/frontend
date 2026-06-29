// src/components/portfolio/themes/minimal/ResearchSection.jsx
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ExternalLink, ChevronDown } from "lucide-react";

export default function MinimalResearchSection({ portfolio }) {
  const research = portfolio?.researchList || [];
  const [open, setOpen] = useState(null);
  if (!research.length || portfolio?.showResearch === false) return null;

  return (
    <section id="research" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="w-16 h-16 mx-auto bg-white/[0.03] border border-white/[0.06] rounded-2xl flex items-center justify-center text-white/30 mb-6">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Publications & Research</h2>
          <p className="text-white/40 max-w-lg mx-auto">Selected academic papers, articles, and research contributions.</p>
        </motion.div>

        <div className="space-y-4">
          {research.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-[#111] border border-white/[0.04] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 sm:p-8 text-left group hover:bg-white/[0.02] transition-colors"
                >
                  <div className="pr-6">
                    <h3 className="font-bold text-white text-lg group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-sm">
                      <span className="text-white/60 font-medium">{item.publication}</span>
                      {item.year && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="text-white/30 font-bold">{item.year}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/40 shrink-0 group-hover:text-white transition-colors"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (item.description || item.url) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0 border-t border-white/[0.04] mt-2">
                        {item.description && (
                          <p className="text-[15px] text-white/50 leading-relaxed mb-6 pt-6">
                            {item.description}
                          </p>
                        )}
                        {item.url && (
                          <a href={item.url} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-xl transition-colors">
                            Read Publication <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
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
