"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- DATA (Updated) ---
const projectOverview = [
  {
    title: "PROJECT SCOPE & CHALLENGE",
    description: `Architopia 2.0 "Dream Dwelling" focuses on designing a residence that is uniquely tailored to its user. The house should emerge from a deep understanding of the chosen personality's profession, daily routine, interests, emotional needs, and philosophy of life. The challenge is to design a residential house that represents the dream home of the selected personality (real or fictional). The emphasis is not on size or luxury, but on the quality of spaces, conceptual clarity, and the relationship between the inhabitant and the architecture.`,
  },
];

const awardCategories = [
  {
    title: "Winners",
    description:
      "Projects are evaluated by a distinguished panel of architects and educators. Winners will be selected based on the judging criteria defined in the brief.",
  },
  {
    title: "Honorable Mentions",
    description:
      "10 Exceptional projects will receive Honorable Mentions and will be published on the DiscoverArch website.",
  },
];

const eligibilityCriteria = {
  who: "Open to all undergraduate and post-graduate students currently enrolled in architecture, urban planning, landscape design, or related programs worldwide.",
  teams:
    "Both individual and team entries are accepted, with a maximum of four participants per team. You can also include a Faculty Mentor (optional).",
};

const judgingCriteria = [
  {
    title: "Concept and Vision",
    description: "The originality and strength of the idea.",
  },
  {
    title: "Functionality & Spatial Planning",
    description: "Practicality and efficiency of the spatial layout.",
  },
  {
    title: "Innovation & Sustainability",
    description:
      "Creative design approaches and effective use of sustainable practices.",
  },
  {
    title: "Contextual Sensitivity",
    description: "Responsiveness to the site and its surroundings.",
  },
  {
    title: "Reflection of Personality",
    description:
      "How clearly the design embodies the characteristics of the chosen personality.",
  },
  {
    title: "Presentation",
    description: "Clarity and visual impact of the submission.",
  },
];

const submissionContent = [
  "Concept statement and Client profile.",
  "Site plan showing orientation & connection to the building.",
  "Floor plans illustrating interior spatial arrangements and zoning.",
  "3D Representations: Perspectives & renderings.",
  "Elevations and sections of the building/site.",
  "Materials and innovative design details or features.",
];

const submissionFormat = [
  "Maximum of 2 A1-size sheets in PDF format.",
  "File size must not exceed 50MB.",
  "No names, logos, or institutional identifiers on the sheets.",
  "Mark your sheet with the Unique Identification Number in the top right corner.",
];

// --- ICONS (Amber Accents) ---
const CheckIcon = () => (
  <svg
    className="w-5 h-5 mr-3 text-[#d97706] flex-shrink-0 mt-0.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const UserIcon = () => (
  <svg
    className="w-6 h-6 mr-4 text-[#d97706] flex-shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);
const UsersIcon = () => (
  <svg
    className="w-6 h-6 mr-4 text-[#d97706] flex-shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

// --- Animation Variants ---
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// --- MAIN COMPONENT ---
const PageThree = () => {
  const [openAccordion, setOpenAccordion] = useState(0);

  return (
    // Theme: Dark Background (#111827)
    <div className="w-full bg-[#111827] py-20 md:py-24 px-4 sm:px-6 lg:px-8 font-inter border-b border-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={sectionVariants}
        >
          <span className="text-[#d97706] font-bold tracking-wider uppercase text-sm bg-[#d97706]/10 px-3 py-1 rounded-full border border-[#d97706]/20">
            Details
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
            Design Brief
          </h2>
          <div className="w-20 h-1.5 bg-[#d97706] mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-lg text-gray-400 max-w-3xl mx-auto">
            An overview of the project scope, evaluation criteria, and
            submission requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* LEFT COLUMN */}
          <motion.div
            className="lg:col-span-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          >
            {/* Accordion */}
            <motion.div variants={sectionVariants} className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#d97706] rounded-full"></span>
                Project Overview
              </h3>
              {/* Theme: Dark Card */}
              <div className="border border-gray-700 rounded-2xl overflow-hidden bg-[#1f2937] shadow-sm">
                {projectOverview.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-700 last:border-0"
                  >
                    <button
                      onClick={() =>
                        setOpenAccordion(openAccordion === index ? null : index)
                      }
                      className="w-full flex justify-between items-center text-left p-5 hover:bg-gray-800 transition duration-300"
                    >
                      <span className="text-lg font-bold text-white">
                        {item.title}
                      </span>
                      <motion.div
                        animate={{ rotate: openAccordion === index ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          className="w-6 h-6 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          ></path>
                        </svg>
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openAccordion === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: {
                              duration: 0.5,
                              ease: [0.16, 1, 0.3, 1],
                            },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              duration: 0.4,
                              ease: [0.3, 1, 0.16, 1],
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="p-5 pt-0 text-base text-gray-300 leading-relaxed">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Award Categories */}
            <motion.div variants={sectionVariants} className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#d97706] rounded-full"></span>
                Award Categories
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {awardCategories.map((cat, i) => (
                  <motion.div
                    key={i}
                    className="bg-[#1f2937] p-6 rounded-2xl shadow-sm border border-gray-700 hover:border-[#d97706]/50 transition-colors"
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  >
                    <h4 className="font-bold text-xl text-white mb-2">
                      {cat.title}
                    </h4>
                    <p className="text-base text-gray-400 leading-relaxed">
                      {cat.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Submission Details */}
            <motion.div variants={sectionVariants}>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#d97706] rounded-full"></span>
                Submission Details
              </h3>
              <div className="bg-[#1f2937] p-6 md:p-8 rounded-2xl shadow-sm border border-gray-700">
                <div className="mb-8">
                  <h4 className="font-bold text-lg text-white mb-4 uppercase tracking-wide">
                    Required Content
                  </h4>
                  <ul className="space-y-3">
                    {submissionContent.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <CheckIcon />{" "}
                        <span className="text-gray-300 text-sm md:text-base">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-4 uppercase tracking-wide">
                    Format Requirements
                  </h4>
                  <ul className="space-y-3">
                    {submissionFormat.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <CheckIcon />{" "}
                        <span className="text-gray-300 text-sm md:text-base">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2">
            {/* Eligibility */}
            <motion.div
              className="mb-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
            >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#d97706] rounded-full"></span>
                Eligibility
              </h3>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="flex items-start bg-[#1f2937] p-6 rounded-2xl shadow-sm border border-gray-700"
                >
                  <UserIcon />
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {eligibilityCriteria.who}
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="flex items-start bg-[#1f2937] p-6 rounded-2xl shadow-sm border border-gray-700"
                >
                  <UsersIcon />
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {eligibilityCriteria.teams}
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Judging Criteria */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
            >
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#d97706] rounded-full"></span>
                Judging Criteria
              </h3>
              {/* Timeline Container */}
              <div className="relative border-l-2 border-dashed border-gray-700 ml-4 py-2">
                {judgingCriteria.map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative mb-8 pl-10"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.5, delay: index * 0.1 },
                    }}
                    viewport={{ once: true, amount: 0.6 }}
                  >
                    {/* Number Circle: Amber Background */}
                    <motion.div
                      className="absolute left-0 top-1 -translate-x-1/2 flex items-center justify-center w-8 h-8 bg-[#d97706] rounded-full text-white font-bold text-sm shadow-md ring-4 ring-[#111827]"
                      whileHover={{ scale: 1.2, rotate: 15 }}
                    >
                      {index + 1}
                    </motion.div>
                    <h4 className="font-bold text-lg text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-400 leading-snug">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageThree;
