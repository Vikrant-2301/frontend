"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";

const typologies = [
  {
    id: "museums",
    name: "Museums & Memorials",
    summary: "Spaces that preserve memories, celebrate heritage, and tell compelling stories of the places they belong to through sensory spatial journeys, light, and materiality.",
    questions: ["How does the architectural journey translate historical narrative and emotional memory?", "How does the intervention establish a dialogue between historic roots and contemporary life?"],
  },
  {
    id: "cultural",
    name: "Cultural & Convention Centres",
    summary: "Dynamic civic gathering points for cultural exchange, artistic expression, public forums, and large-scale community events.",
    questions: ["How does the layout support flexible multi-purpose configurations for diverse community groups?", "How are passive cooling and natural daylight incorporated into large gathering halls?"],
  },
  {
    id: "library",
    name: "Libraries & Knowledge Hubs",
    summary: "Transform traditional learning repositories into active community knowledge centres with collaborative zones, digital access, and inclusive study pods.",
    questions: ["How are quiet reflection zones balanced with vibrant collaborative spaces?", "How does the envelope maximize glare-free daylight and natural airflow?"],
  },
  {
    id: "community",
    name: "Community & Spiritual Hubs",
    summary: "Multi-purpose socio-cultural pavilions, interpretation centres, and spiritual sanctuaries that foster well-being, interaction, and neighborhood empowerment.",
    questions: ["How does the design ensure universal accessibility and welcoming thresholds for all generations?", "How does locally sourced materiality reflect the cultural identity of the site?"],
  },
];

const criteria = [
  { title: "Concept and Vision", desc: "Originality and strength of the core idea", weight: "Evaluated" },
  { title: "Functionality & Spatial Planning", desc: "Practicality, circulation, and efficiency of layout", weight: "Evaluated" },
  { title: "Innovation and Sustainability", desc: "Sustainable practices, low carbon footprint & resilience", weight: "Evaluated" },
  { title: "Community & Contextual Response", desc: "Responsiveness to social, cultural & site needs", weight: "Evaluated" },
  { title: "Presentation", desc: "Clarity, graphics, and visual impact of sheets", weight: "Evaluated" },
  { title: "Narrative & Heritage Integration", desc: "Translation of site story/heritage into user experience", weight: "Evaluated" },
];

const PageThree = () => {
  const [selected, setSelected] = useState(0);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/Social Hub 2.0 Draft brief.pdf";
    a.download = "The_Social_Hub_2.0_Brief.pdf";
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
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-800 font-semibold mb-2 block">
              The Challenge
            </span>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
              Design Brief &amp; Scope
            </h2>
          </div>
          <button
            onClick={handleDownload}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#064e3b] hover:text-[#043d2e] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Official PDF Brief</span>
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
            01 — Project Typologies &amp; Narratives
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
                  <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-light mb-8">
                    {typologies[selected].summary}
                  </p>
                  <div className="space-y-4">
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-400">
                      Key Design Considerations
                    </p>
                    {typologies[selected].questions.map((q, qi) => (
                      <div key={qi} className="flex items-start gap-4 border-l-2 border-[#064e3b]/40 pl-4">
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
              02 — Judging Criteria (6 Core Pillars)
            </motion.p>

            <div className="divide-y divide-stone-300/50">
              {criteria.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6 py-4"
                >
                  <div>
                    <span className="text-sm font-semibold text-slate-800">{c.title}</span>
                    <p className="text-xs text-stone-500 font-light">{c.desc}</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full self-start sm:self-auto mt-1 sm:mt-0">
                    Pillar 0{i + 1}
                  </span>
                </motion.div>
              ))}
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
              03 — Submission Deliverables
            </motion.p>

            <div className="space-y-4">
              {[
                ["Sheet Format", "Maximum of 2 A1-size sheets in PDF format"],
                ["Max File Size", "50 MB total file size limit"],
                ["Required Drawings", "Site plan, Site narrative diagram, Floor plans, Sections, Elevations, Detail drawing & 3D renders"],
                ["Anonymity", "Unique ID code clearly in top-right corner; no personal/college names or logos"],
                ["Language", "English for all text & annotations"],
                ["Presentation", "Selected entries present to jury via laptop (no mobile presentations)"],
              ].map(([label, val]) => (
                <div key={label} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4 border-b border-stone-300/50 pb-3 last:border-0">
                  <span className="text-xs font-mono uppercase tracking-wider text-stone-400">{label}</span>
                  <span className="text-xs sm:text-sm text-stone-700 font-light sm:text-right sm:max-w-[60%]">{val}</span>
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
