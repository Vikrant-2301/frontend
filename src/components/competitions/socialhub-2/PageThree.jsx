"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, CheckCircle2, User, UsersRound, Lightbulb, Leaf,
  LayoutGrid, Palette, Wrench, Target, FileText
} from "lucide-react";

function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideWords({ text, className }) {
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

const projectOverview = [
  {
    title: "Project Scope",
    description: `Participants are free to select projects such as museums, memorials, libraries, convention centers, spiritual centers, or multi-purpose community spaces. The key requirement is that the chosen design addresses the challenges and aspirations of the people it serves, promoting inclusivity, accessibility, and sustainability. The design must integrate seamlessly with its surroundings, reflecting the cultural, historical, or environmental context of the site.`,
  },
  {
    title: "Site Selection",
    description: `Participants are required to select a site that aligns with the socio-cultural theme of their project, offering a unique context to inspire and shape the design. The chosen site should reflect the community's cultural, historical, or social essence while presenting opportunities for meaningful integration with its surroundings.`,
  },
];

const designConsiderations = [
  { icon: Leaf, title: "Low Carbon Footprint", description: "Minimize energy consumption, utilize renewable resources." },
  { icon: Lightbulb, title: "Sustainability", description: "Integrate eco-friendly materials and climate-responsive strategies." },
  { icon: UsersRound, title: "Community Centric", description: "Encourage interaction, collaboration, and cultural exchange." },
  { icon: LayoutGrid, title: "Adaptability", description: "Create versatile designs that evolve with community needs." },
  { icon: Wrench, title: "Innovation & Tech", description: "Explore smart building technologies and interactive installations." },
  { icon: Palette, title: "Material Selection", description: "Use locally sourced, recyclable, and low-maintenance materials." },
];

const judgingCriteria = [
  { title: "Concept & Vision", description: "Originality and strength of the core design idea.", weight: "20%" },
  { title: "Community-Centric Design", description: "Spaces that actively foster interaction and exchange.", weight: "20%" },
  { title: "Innovation & Sustainability", description: "Creative and sustainable design approaches.", weight: "20%" },
  { title: "Contextual Sensitivity", description: "Responsiveness to site, culture, and surroundings.", weight: "15%" },
  { title: "Adaptability", description: "Designs that evolve gracefully with changing community needs.", weight: "15%" },
  { title: "Presentation Quality", description: "Clarity, visual impact, and communication of design.", weight: "10%" },
];

const submissionContent = [
  "Site plan showing orientation & connection to the building.",
  "Floor plans illustrating spatial arrangements and zoning.",
  "Large-scale drawings of innovative design details.",
  "3D perspectives and rendered views.",
  "Building/site elevations and sections.",
  "Material selection and construction techniques.",
];

const submissionFormat = [
  "Maximum of 2 A1-size sheets in PDF format.",
  "File size must not exceed 50MB.",
  "No names, logos, or institutional identifiers on the sheets.",
  "Mark sheet with Unique ID Number in the top right corner.",
];

const PageThree = () => {
  const [openItem, setOpenItem] = useState(0);

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Blue tint */}
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.4) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
              Competition Brief
            </span>
          </div>
        </FadeLine>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-12 border-b border-slate-100 mb-12">
          <SlideWords
            text="Design Brief"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed">
            Project scope, design considerations, evaluation criteria, and
            submission requirements — all in one place.
          </FadeLine>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* LEFT */}
          <div className="lg:col-span-3 space-y-10">
            {/* Project Overview */}
            <FadeLine>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 rounded-full bg-blue-600" />
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-[0.14em]">
                  Project Overview
                </h3>
              </div>
              <div className="space-y-2">
                {projectOverview.map((item, index) => {
                  const isOpen = openItem === index;
                  return (
                    <div
                      key={index}
                      className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                        isOpen
                          ? "border-blue-200 bg-blue-50/40"
                          : "border-slate-100 bg-white hover:border-blue-100"
                      }`}
                    >
                      <button
                        onClick={() => setOpenItem(isOpen ? null : index)}
                        className="w-full flex justify-between items-center text-left p-5"
                      >
                        <span className={`text-sm font-semibold ${isOpen ? "text-blue-700" : "text-slate-800"}`}>
                          {item.title}
                        </span>
                        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                          <ChevronDown className={`w-4 h-4 ${isOpen ? "text-blue-500" : "text-slate-400"}`} />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                            exit={{ height: 0, opacity: 0, transition: { duration: 0.25 } }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5">
                              <div className="h-px bg-blue-100 mb-4" />
                              <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </FadeLine>

            {/* Design Considerations */}
            <FadeLine delay={0.1}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 rounded-full bg-blue-600" />
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-[0.14em]">
                  Design Considerations
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {designConsiderations.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    className="group flex items-start gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:border-blue-100 group-hover:bg-blue-50 transition-all duration-300">
                      <item.icon className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors duration-300" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-800 mb-1">{item.title}</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeLine>

            {/* Submission */}
            <FadeLine delay={0.2}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 rounded-full bg-blue-600" />
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-[0.14em]">
                  Submission Details
                </h3>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 mb-4">
                    Required Content
                  </p>
                  <div className="space-y-2.5">
                    {submissionContent.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-600">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 mb-4">
                    Format Requirements
                  </p>
                  <div className="space-y-2.5">
                    {submissionFormat.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-600">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeLine>
          </div>

          {/* RIGHT — Sticky */}
          <div className="lg:col-span-2">
            <div className="lg:sticky top-24 space-y-6">
              {/* Eligibility */}
              <FadeLine>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 rounded-full bg-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-[0.14em]">
                    Eligibility
                  </h3>
                </div>
                <div className="space-y-3">
                  {[
                    { icon: User, text: "Open to all undergraduate architecture students from any year." },
                    { icon: UsersRound, text: "Individual or team entries accepted, max 4 participants per team." },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50">
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-blue-500" />
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{item.text}</p>
                    </div>
                  ))}
                </div>
              </FadeLine>

              {/* Judging Criteria */}
              <FadeLine delay={0.1}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 rounded-full bg-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-[0.14em]">
                    Judging Criteria
                  </h3>
                </div>
                <div className="space-y-2">
                  {judgingCriteria.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: index * 0.07 }}
                      className="group flex items-start gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-blue-100 transition-all duration-300"
                    >
                      <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-blue-600">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs font-semibold text-slate-800">{item.title}</h4>
                          <span className="text-[9px] font-bold text-blue-600 flex-shrink-0">{item.weight}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </FadeLine>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageThree;
