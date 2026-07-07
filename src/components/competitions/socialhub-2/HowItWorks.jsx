"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardEdit, PenTool, CloudUpload, Scale, Trophy, ArrowRight
} from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Register",
    sub: "Secure your spot",
    description:
      "Fill in your details and complete the registration. Choose to participate individually or form a team of up to 4 members from any college.",
    icon: ClipboardEdit,
  },
  {
    id: 2,
    title: "Start Designing",
    sub: "~3 months to create",
    description:
      "Unleash your creativity. Develop your design based on the detailed competition brief. Access all resources from your dashboard at any time.",
    icon: PenTool,
  },
  {
    id: 3,
    title: "Submit Design",
    sub: "Secure online portal",
    description:
      "Upload your completed design proposal in the specified format — max 2 A1 sheets in PDF, under 50MB — before the final deadline.",
    icon: CloudUpload,
  },
  {
    id: 4,
    title: "Jury Evaluation",
    sub: "Expert panel review",
    description:
      "Our distinguished jury panel meticulously reviews every submission against six key criteria for concept, sustainability, and presentation.",
    icon: Scale,
  },
  {
    id: 5,
    title: "Awards",
    sub: "Global recognition",
    description:
      "Winning entries are publicly announced, celebrated, and awarded their prizes. Results are shared globally across our platforms.",
    icon: Trophy,
  },
];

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

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(steps[0]);

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Blue tint right */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.45) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
              Process
            </span>
          </div>
        </FadeLine>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-12 border-b border-slate-100 mb-12">
          <SlideWords
            text="How It Works"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed">
            A straightforward five-step journey from registration to recognition.
            Every step is designed to be clear and accessible.
          </FadeLine>
        </div>

        {/* Desktop: two-column interactive */}
        <div className="hidden md:grid grid-cols-12 gap-8 lg:gap-12">
          {/* Step list */}
          <div className="col-span-5 space-y-2">
            {steps.map((step, index) => {
              const isActive = activeStep.id === step.id;
              return (
                <motion.button
                  key={step.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  onClick={() => setActiveStep(step)}
                  className={`w-full group flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300 ${
                    isActive
                      ? "border-blue-200 bg-blue-50/60"
                      : "border-slate-100 bg-slate-50 hover:border-blue-100 hover:bg-blue-50/30"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-sm transition-all duration-300 ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-slate-200 text-slate-400"
                    }`}
                  >
                    {String(step.id).padStart(2, "0")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-semibold transition-colors duration-300 ${
                        isActive ? "text-slate-900" : "text-slate-600"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        isActive ? "text-blue-600" : "text-slate-400"
                      }`}
                    >
                      {step.sub}
                    </p>
                  </div>
                  {isActive && (
                    <ArrowRight className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="relative h-full rounded-2xl border border-slate-100 bg-slate-50 p-8 overflow-hidden"
              >
                {/* Large step watermark */}
                <div className="absolute top-4 right-6 text-[110px] font-black leading-none select-none pointer-events-none opacity-[0.05] text-slate-900">
                  {activeStep.id}
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                      <activeStep.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 mb-0.5">
                        Step {activeStep.id} of {steps.length}
                      </p>
                      <h4 className="text-xl font-bold text-slate-900">
                        {activeStep.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-slate-500 text-sm leading-relaxed mb-8">
                    {activeStep.description}
                  </p>

                  {/* Progress dots */}
                  <div className="flex items-center gap-2 mb-0">
                    {steps.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveStep(s)}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          s.id === activeStep.id
                            ? "w-8 bg-blue-600"
                            : s.id < activeStep.id
                            ? "w-4 bg-blue-200"
                            : "w-4 bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile: Vertical cards */}
        <div className="md:hidden space-y-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="flex items-start gap-4 p-5 rounded-xl border border-slate-100 bg-slate-50"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">
                {String(step.id).padStart(2, "0")}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
