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
    title: "Submit your Design",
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
    <div className="w-full bg-[#EAFFDA] py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C0B19]">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            A simple, five-step journey from registration to recognition.
          </p>
        </motion.div>

        {/* --- DESKTOP: INTERACTIVE HORIZONTAL TIMELINE --- */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Background Line */}
            <div className="absolute top-7 left-0 w-full h-0.5 bg-gray-300"></div>
            {/* Progress Line */}
            <motion.div
              className="absolute top-7 left-0 h-0.5 bg-[#140D4F]"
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
                    className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#EAFFDA] border-2 transition-all duration-300"
                    style={{
                      borderColor:
                        activeStep.id === step.id ? "#140D4F" : "#CBD5E1",
                    }}
                  >
                    <motion.div
                      animate={{ scale: activeStep.id === step.id ? 1.2 : 1 }}
                      className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-2xl"
                      style={{
                        color:
                          activeStep.id === step.id ? "#140D4F" : "#64748B",
                      }}
                    >
                      {step.icon}
                    </motion.div>
                  </button>
                  <p
                    className="mt-4 font-semibold text-center"
                    style={{
                      color: activeStep.id === step.id ? "#1C0B19" : "#4B5563",
                    }}
                  >
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Description Box */}
          <div className="mt-12 h-24">
            {" "}
            {/* Fixed height to prevent layout shifts */}
            <AnimatePresence mode="wait">
              <motion.p
                key={activeStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-center text-lg text-gray-700 max-w-2xl mx-auto"
              >
                {activeStep.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* --- MOBILE: CLEAN VERTICAL LAYOUT --- */}
        <div className="md:hidden">
          <div className="relative border-l-2 border-dashed border-gray-300 ml-7">
            {steps.map((step) => (
              <div key={step.id} className="relative pl-12 pb-10">
                <div className="absolute -left-[1.8rem] top-0 flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-md text-2xl text-[#140D4F]">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1C0B19]">
                  {step.title}
                </h3>
                <p className="mt-2 text-gray-700">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
