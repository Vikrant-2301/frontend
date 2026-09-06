"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Register & Get Unique ID (UID)",
    body: "Register as an individual or team of up to 4 members (with an optional faculty mentor). Your Unique Identification Code is displayed immediately on-screen and emailed with your confirmation.",
  },
  {
    num: "02",
    title: "Select Site & Uncover Its Narrative",
    body: "Choose a site possessing rich heritage, historical significance, cultural identity, or a compelling story. Research its history, traditions, and community relevance to anchor your design concept.",
  },
  {
    num: "03",
    title: "Design with Sustainability & Storytelling",
    body: "Craft your architectural proposal—from museums to community hubs—integrating low-carbon strategies, eco-friendly materials, passive cooling, universal accessibility, and storytelling.",
  },
  {
    num: "04",
    title: "Compose Maximum 2 × A1 Sheets",
    body: "Compile your site plan, narrative diagrams, plans, sections, elevations, detail drawings, and 3D renders into max 2 A1 PDF sheets (under 50MB). Place your UID in the top-right corner anonymously.",
  },
  {
    num: "05",
    title: "Submit & Present to Distinguished Jury",
    body: "Upload your submission via the DiscoverArch portal before Nov 07, 2026. Shortlisted participants will present a detailed design walkthrough to the international jury.",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="relative bg-[#061a12] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-0"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-white leading-none">
            How to Enter
          </h2>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            Five stages from registration to global award ceremony.
          </p>
        </motion.div>

        {/* Steps as interactive rows */}
        <div className="divide-y divide-white/10">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <button
                onClick={() => setActiveStep(activeStep === i ? -1 : i)}
                className="w-full text-left group grid grid-cols-12 gap-4 sm:gap-6 items-start py-7 sm:py-8 hover:bg-white/[0.02] transition-colors"
              >
                <div className="col-span-1">
                  <span className="text-[11px] font-mono text-stone-600 tracking-widest">{step.num}</span>
                </div>
                <div className="col-span-10 sm:col-span-5">
                  <h3
                    className={`text-sm sm:text-base font-semibold transition-colors ${
                      activeStep === i ? "text-emerald-300" : "text-stone-300 group-hover:text-white"
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>
                <div className="hidden sm:flex col-span-5 lg:col-span-6 items-center justify-end">
                  <AnimatePresence mode="wait">
                    {activeStep !== i && (
                      <motion.p
                        key="preview"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-stone-600 font-light line-clamp-1 text-right"
                      >
                        {step.body.slice(0, 60)}…
                      </motion.p>
                    )}
                  </AnimatePresence>
                  <ArrowRight
                    className={`w-4 h-4 ml-4 flex-shrink-0 transition-transform ${
                      activeStep === i ? "rotate-90 text-emerald-400" : "text-stone-700"
                    }`}
                  />
                </div>
              </button>

              {/* Expanded detail */}
              <AnimatePresence>
                {activeStep === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-12 gap-4 sm:gap-6 pb-8 pl-0">
                      <div className="col-span-1" />
                      <div className="col-span-11 sm:col-span-9 lg:col-span-7">
                        <p className="text-sm text-stone-400 leading-relaxed font-light">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
