"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";

const typologies = [
  {
    id: "community",
    name: "Community & Cultural Center",
    summary: "Design flexible communal spaces that encourage neighborhood empowerment, cross-generational interaction, local crafts, and artistic expression.",
    questions: ["How does the spatial layout facilitate multi-purpose community events?", "How are passive shading and ventilation integrated into public gathering zones?"],
  },
  {
    id: "library",
    name: "Public Library & Knowledge Hub",
    summary: "Transform the traditional silent repository into an active community knowledge center with open access, collaborative study pods, and digital literacy tools.",
    questions: ["How are quiet reading zones balanced with collaborative tech zones?", "How does glare-free natural daylight illuminate study areas?"],
  },
  {
    id: "heritage",
    name: "Memorial & Heritage Pavilion",
    summary: "Honor regional cultural memory, historical events, or architectural heritage through sensory spatial journeys, light, shadow, and tactile material palettes.",
    questions: ["How does the journey guide the visitor through emotional narrative?", "What relationship is established between historic site artifacts and new additions?"],
  },
  {
    id: "urban",
    name: "Public Plaza & Urban Intervention",
    summary: "Reclaim underutilized urban ground to create accessible public plazas with landscape integration, pedestrian priority, and micro-climate buffering.",
    questions: ["How does the project integrate with urban transit and pedestrian flow?", "What passive shading strategies enhance comfort during extreme summer seasons?"],
  },
];

const criteria = [
  { title: "Concept & Architectural Narrative", weight: 20 },
  { title: "Community Impact & Inclusivity", weight: 20 },
  { title: "IGBC Green Building & Sustainability", weight: 20 },
  { title: "Contextual Sensitivity & Site Integration", weight: 15 },
  { title: "Spatial Adaptability & Feasibility", weight: 15 },
  { title: "Visual Presentation Quality", weight: 10 },
];

const PageThree = () => {
  const [selected, setSelected] = useState(0);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/assets/competitions/socialhub/Brief.pdf";
    a.download = "Brief-social-hub-2.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section id="brief" className="relative bg-[#f5f3ee] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-stone-300/70 mb-16"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
            Design Brief
          </h2>
          <button
            onClick={handleDownload}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#064e3b] hover:text-[#043d2e] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Full PDF Brief</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Section 1: Typologies */}
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-8"
          >
            01 — Project Typologies
          </motion.p>

          {/* Tab strip + content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Left: selector as plain text tabs */}
            <div className="lg:col-span-4 flex flex-col gap-0 divide-y divide-stone-300/50 border-t border-stone-300/50">
              {typologies.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setSelected(i)}
                  className={`text-left py-4 flex items-center justify-between gap-4 transition-colors group ${
                    selected === i ? "text-slate-900" : "text-stone-400 hover:text-stone-700"
                  }`}
                >
                  <span className={`text-sm font-semibold ${selected === i ? "text-slate-900" : ""}`}>
                    {t.name}
                  </span>
                  {selected === i && (
                    <ArrowRight className="w-4 h-4 text-[#064e3b] flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-light mb-8">
                    {typologies[selected].summary}
                  </p>
                  <div className="space-y-4">
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-400">
                      Key Design Questions
                    </p>
                    {typologies[selected].questions.map((q, qi) => (
                      <div key={qi} className="flex items-start gap-4 border-l-2 border-[#064e3b]/30 pl-4">
                        <p className="text-sm text-stone-600 font-light leading-relaxed">{q}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Section 2: Submission specs + Judging */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-stone-300/70 pt-16">

          {/* Judging */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-8"
            >
              02 — Evaluation Criteria
            </motion.p>

            <div className="divide-y divide-stone-300/50">
              {criteria.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between gap-6 py-4"
                >
                  <span className="text-sm text-stone-700 font-light">{c.title}</span>
                  <span className="text-sm font-bold text-slate-900 font-mono flex-shrink-0">{c.weight}%</span>
                </motion.div>
              ))}
              <div className="flex items-center justify-between py-4">
                <span className="text-sm font-semibold text-slate-900">Total</span>
                <span className="text-sm font-black text-[#064e3b] font-mono">100%</span>
              </div>
            </div>
          </div>

          {/* Submission requirements */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-8"
            >
              03 — Submission Requirements
            </motion.p>

            <div className="space-y-5">
              {[
                ["Format", "2 × A1 Sheets — PDF"],
                ["File Size", "Max 50 MB total"],
                ["Anonymity", "UID on top-right only"],
                ["Language", "English"],
                ["Resolution", "150–300 DPI"],
                ["Contents", "Plans, sections, renders, diagrams, material notes"],
              ].map(([label, val]) => (
                <div key={label} className="flex items-start justify-between gap-4 border-b border-stone-300/50 pb-4 last:border-0">
                  <span className="text-xs font-mono uppercase tracking-wider text-stone-400">{label}</span>
                  <span className="text-xs sm:text-sm text-stone-700 font-light text-right max-w-[55%]">{val}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PageThree;
