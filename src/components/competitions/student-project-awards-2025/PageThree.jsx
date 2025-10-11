"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- DATA (Expanded and citations removed) ---
const projectOverview = [
  {
    title: "PROJECT SCOPE & CHALLENGE",
    description: `This award is a premier global competition dedicated to uncovering and celebrating outstanding creativity from the next generation of architects. It invites you to share your most compelling academic work and present it to the world. The challenge is to transform your project into a statement of creativity and purpose, showcasing the ideas and vision that define you as an emerging architect. Submissions should reflect curiosity, innovation, and a sensitivity to people, place, and contemporary challenges.`,
  },
];

const awardCategories = [
  {
    title: "Jury Choice Award",
    description:
      "Projects are evaluated by a distinguished panel of architects and educators. Shortlisted projects will be invited to present their work live to the final jury in an online session.",
  },
  {
    title: "Public Choice Award",
    description:
      "This award celebrates projects that resonate with the wider community. The Top 30 projects are showcased online for a global audience to register and cast a vote for their favourite entry.",
  },
];

const eligibilityCriteria = {
  who: "Open to all undergraduate and post-graduate students currently enrolled in architecture, urban planning, landscape design, or related programs worldwide.",
  teams:
    "Both individual and team entries are accepted, with a maximum of four participants per team.",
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
    title: "Presentation",
    description: "Clarity and visual impact of the submission.",
  },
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
  "Mark your sheet with the Unique Identification Code sent to you after registration.",
];

// --- ICONS ---
const CheckIcon = () => (
  <svg
    className="w-6 h-6 mr-3 text-black/50 flex-shrink-0"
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
    className="w-8 h-8 mr-4 text-black/60 flex-shrink-0"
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
    className="w-8 h-8 mr-4 text-black/60 flex-shrink-0"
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
  const [openAccordion, setOpenAccordion] = useState(0); // Set first accordion open by default

  return (
    <div className="w-full bg-[#F8B700] py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={sectionVariants}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-black/80 tracking-tight">
            Design Brief
          </h2>
          <p className="mt-4 text-lg text-black/60 max-w-3xl mx-auto">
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
              <h3 className="text-3xl font-bold text-black/80 mb-6">
                Project Overview
              </h3>
              <div className="border-t border-black/20 rounded-lg overflow-hidden bg-black/5 shadow-inner">
                {projectOverview.map((item, index) => (
                  <div key={index} className="border-b border-black/20">
                    <button
                      onClick={() =>
                        setOpenAccordion(openAccordion === index ? null : index)
                      }
                      className="w-full flex justify-between items-center text-left p-4 md:p-5 hover:bg-black/5 transition duration-300"
                    >
                      <span className="text-lg font-semibold text-black/80">
                        {item.title}
                      </span>
                      <motion.div
                        animate={{ rotate: openAccordion === index ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          className="w-6 h-6 text-black/70"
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
                          <p className="p-4 md:p-5 pt-0 text-base text-black/60 leading-relaxed">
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
              <h3 className="text-3xl font-bold text-black/80 mb-6">
                Award Categories
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {awardCategories.map((cat, i) => (
                  <motion.div
                    key={i}
                    className="bg-black/5 p-6 rounded-lg shadow-inner"
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  >
                    <h4 className="font-bold text-xl text-black/70 mb-2">
                      {cat.title}
                    </h4>
                    <p className="text-base text-black/60">{cat.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Submission Details */}
            <motion.div variants={sectionVariants}>
              <h3 className="text-3xl font-bold text-black/80 mb-6">
                Submission Details
              </h3>
              <div className="bg-black/5 p-6 md:p-8 rounded-xl shadow-inner">
                <div className="mb-6">
                  <h4 className="font-bold text-xl text-black/70 mb-4">
                    Required Content
                  </h4>
                  <ul className="space-y-3">
                    {submissionContent.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <CheckIcon />{" "}
                        <span className="text-black/60">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-xl text-black/70 mb-4">
                    Format Requirements
                  </h4>
                  <ul className="space-y-3">
                    {submissionFormat.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <CheckIcon />{" "}
                        <span className="text-black/60">{point}</span>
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
              <h3 className="text-3xl font-bold text-black/80 mb-6">
                Eligibility
              </h3>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="flex items-start bg-black/5 p-4 rounded-lg shadow-inner"
                >
                  <UserIcon />
                  <p className="text-black/60">{eligibilityCriteria.who}</p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="flex items-start bg-black/5 p-4 rounded-lg shadow-inner"
                >
                  <UsersIcon />
                  <p className="text-black/60">{eligibilityCriteria.teams}</p>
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
              <h3 className="text-3xl font-bold text-black/80 mb-8">
                Judging Criteria
              </h3>
              {/* ✅ FIX: Removed pl-10 from the container */}
              <div className="relative border-l-2 border-dashed border-black/20 ml-4 py-2">
                {judgingCriteria.map((item, index) => (
                  // ✅ FIX: Added pl-10 to each timeline item instead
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
                    {/* ✅ FIX: Replaced magic number with robust centering classes */}
                    <motion.div
                      className="absolute left-0 top-1 -translate-x-1/2 flex items-center justify-center w-8 h-8 bg-black/80 rounded-full text-white font-bold text-sm"
                      whileHover={{ scale: 1.2, rotate: 15 }}
                    >
                      {index + 1}
                    </motion.div>
                    <h4 className="font-semibold text-lg text-black/80 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-black/60 leading-snug">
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
