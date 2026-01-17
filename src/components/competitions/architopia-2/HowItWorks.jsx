"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPen,
  FaPager,
  FaCloudArrowUp,
  FaGavel,
  FaTrophy,
} from "react-icons/fa6";

// --- DATA ---
const steps = [
  {
    id: 1,
    title: "Register",
    description:
      "Fill in your details and complete the registration to secure your spot in the competition.",
    icon: <FaPager />,
  },
  {
    id: 2,
    title: "Start Designing",
    description:
      "Unleash your creativity and begin developing your innovative design based on the detailed competition brief.",
    icon: <FaPen />,
  },
  {
    id: 3,
    title: "Submit Design",
    description:
      "Upload your completed design proposal in the specified format before the final deadline to ensure your entry is considered.",
    icon: <FaCloudArrowUp />,
  },
  {
    id: 4,
    title: "Jury Evaluation",
    description:
      "Our distinguished jury panel will meticulously review and evaluate each submission based on the judging criteria.",
    icon: <FaGavel />,
  },
  {
    id: 5,
    title: "Awards",
    description:
      "Winning entries will be announced, celebrated, and awarded their prizes and recognitions.",
    icon: <FaTrophy />,
  },
];

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

// --- MAIN COMPONENT ---
export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(steps[0]);

  return (
    // Theme: Dark Background (#111827)
    <div className="w-full bg-[#111827] py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-b border-gray-800">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-[#d97706] font-bold tracking-wider uppercase text-sm bg-[#d97706]/10 px-3 py-1 rounded-full border border-[#d97706]/20">
            Process
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
            How It Works
          </h2>
          <div className="w-20 h-1.5 bg-[#d97706] mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            A simple, five-step journey from registration to recognition.
          </p>
        </motion.div>

        {/* --- DESKTOP: INTERACTIVE HORIZONTAL TIMELINE --- */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Background Line */}
            <div className="absolute top-7 left-0 w-full h-1 bg-gray-700 rounded-full"></div>
            {/* Progress Line (Amber) */}
            <motion.div
              className="absolute top-7 left-0 h-1 bg-[#d97706] rounded-full"
              animate={{
                width: `${((activeStep.id - 1) / (steps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            ></motion.div>

            <div className="relative flex justify-between">
              {steps.map((step) => (
                <div key={step.id} className="flex flex-col items-center">
                  <button
                    onClick={() => setActiveStep(step)}
                    className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#111827] transition-all duration-300 z-10"
                  >
                    <motion.div
                      animate={{ scale: activeStep.id === step.id ? 1.2 : 1 }}
                      className={`w-12 h-12 rounded-full shadow-md flex items-center justify-center text-2xl border-2 transition-colors duration-300 ${
                        activeStep.id === step.id
                          ? "bg-[#d97706] border-[#d97706] text-white"
                          : "bg-[#1f2937] border-gray-600 text-gray-400 hover:border-[#d97706] hover:text-[#d97706]"
                      }`}
                    >
                      {step.icon}
                    </motion.div>
                  </button>
                  <p
                    className={`mt-4 font-bold text-center transition-colors duration-300 ${
                      activeStep.id === step.id ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Description Box */}
          <div className="mt-12 h-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-center max-w-2xl mx-auto"
              >
                <h4 className="text-xl font-bold text-[#d97706] mb-2">
                  Step {activeStep.id}: {activeStep.title}
                </h4>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {activeStep.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* --- MOBILE: CLEAN VERTICAL LAYOUT --- */}
        <div className="md:hidden">
          <div className="relative border-l-2 border-dashed border-gray-700 ml-6 space-y-10">
            {steps.map((step) => (
              <div key={step.id} className="relative pl-10">
                {/* Icon Circle */}
                <div className="absolute -left-[1.6rem] top-0 flex items-center justify-center w-12 h-12 bg-[#1f2937] rounded-full shadow-md border-2 border-gray-700 text-xl text-[#d97706]">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
