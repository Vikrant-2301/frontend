"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaCalendarCheck, FaCloudArrowUp, FaArrowRight } from "react-icons/fa6";

// --- DATA ---
const rules = [
  {
    id: 1,
    text: "Only undergraduate and postgraduate architecture students are eligible to participate.",
  },
  {
    id: 2,
    text: "Submissions received after the deadline will not be considered for evaluation.",
  },
  {
    id: 3,
    text: "The registration fee is non-refundable under any circumstances.",
  },
  {
    id: 4,
    text: "English is the designated official language for all competition-related communication.",
  },
  {
    id: 5,
    text: "Selected participants may be required to provide a detailed explanation of their design to the jury.",
  },
  {
    id: 6,
    text: "Only registered participants who have successfully submitted a project will be eligible for certificates.",
  },
  {
    id: 7,
    text: "DiscoverArch retains the right to adjust the competition schedule. Participants will be notified promptly.",
  },
];

const importantDates = [
  {
    icon: <FaCalendarCheck />,
    label: "Last date for Registration:",
    date: "15 Jan, 2026",
  },
  {
    icon: <FaCloudArrowUp />,
    label: "Last date for Submission:",
    date: "20 Jan, 2026",
  },
];

// --- ANIMATION VARIANTS ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

// --- MAIN COMPONENT ---
const PageFour = () => {
  return (
    <div className="w-full bg-[#EAFFDA] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={fadeInUp} className="text-center mb-14 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C0B19]">
            Rules & Regulations
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Key guidelines and important dates for all participants.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* LEFT COLUMN: Rules List */}
          <motion.div variants={staggerContainer} className="lg:col-span-2">
            {rules.map((rule, index) => (
              <motion.div
                key={rule.id}
                variants={fadeInUp}
                className="flex items-start gap-5 py-6"
                // Add a border to all but the last item
                style={{
                  borderBottom:
                    index === rules.length - 1
                      ? "none"
                      : "1px solid rgba(0, 0, 0, 0.1)",
                }}
              >
                <div className="flex-shrink-0 text-xl font-bold text-[#140D4F]/50 mt-1">
                  {String(rule.id).padStart(2, "0")}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {rule.text}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT COLUMN: Dates (Sticky on large screens) */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <div className="lg:sticky top-10">
              <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/80 shadow-lg">
                <h3 className="text-2xl font-bold text-[#1C0B19] mb-6">
                  Important Dates
                </h3>
                <ul className="space-y-4">
                  {importantDates.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <div className="flex-shrink-0 text-2xl text-[#140D4F] mr-4">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-gray-600">{item.label}</p>
                        <p className="font-bold text-lg text-[#1C0B19]">
                          {item.date}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <hr className="my-6 border-gray-300/70" />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full flex items-center justify-center gap-2 text-lg font-bold text-white bg-[#140D4F] py-4 px-6 rounded-xl shadow-md hover:bg-[#1C0B19] transition-all duration-300"
                >
                  Register Now <FaArrowRight />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default PageFour;
