"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

// --- Data - Simplified for "To Be Announced" state ---
const finalJury = [
  {
    id: "f1",
    name: "Jury Member 01",
    title: "Final Jury",
    description:
      "A Pritzker Prize laureate known for her pioneering work in sustainable urbanism and contextual architecture.",
  },
  {
    id: "f2",
    name: "Jury Member 02",
    title: "Final Jury",
    description:
      "An acclaimed architect exploring the intersection of digital fabrication and traditional craftsmanship.",
  },
  {
    id: "f3",
    name: "Jury Member 03",
    title: "Final Jury",
    description:
      "A leading voice in post-colonial architectural theory and social housing, focusing on equitable designs.",
  },
];

const preliminaryJury = [
  { id: "p1", name: "To Be Announced", title: "Preliminary Jury" },
  { id: "p2", name: "To Be Announced", title: "Preliminary Jury" },
  { id: "p3", name: "To Be Announced", title: "Preliminary Jury" },
  { id: "p4", name: "To Be Announced", title: "Preliminary Jury" },
  { id: "p5", name: "To Be Announced", title: "Preliminary Jury" },
  { id: "p6", name: "To Be Announced", title: "Preliminary Jury" },
];

// --- Animation Variants ---
const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeInUp = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } };
const contentVariants = {
  collapsed: {
    opacity: 0,
    height: 0,
    marginTop: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  open: {
    opacity: 1,
    height: "auto",
    marginTop: "1rem",
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// --- MAIN JURY COMPONENT ---
export const Jury = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="w-full bg-[#EAFFDA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1C0B19] uppercase tracking-wider">
            The Esteemed Jury
          </h1>
          <p className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto">
            Our panel of distinguished professionals will soon be unveiled.
          </p>
        </motion.header>

        {/* --- Final Jury - Expanding Lineup --- */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10"
        >
          {finalJury.map((member) => {
            const isActive = activeIndex === member.id;
            return (
              <motion.div
                key={member.id}
                variants={fadeInUp}
                className="cursor-pointer"
                onClick={() => setActiveIndex(isActive ? null : member.id)}
              >
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-full bg-gray-200 animate-pulse flex-shrink-0"></div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#1C0B19]">
                      {member.name}
                    </h3>
                    <p className="text-md text-[#140D4F]">{member.title}</p>
                  </div>
                  <motion.div
                    animate={{ rotate: isActive ? 180 : 0 }}
                    className="text-2xl text-gray-500"
                  >
                    <FiChevronDown />
                  </motion.div>
                </div>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={contentVariants}
                      className="overflow-hidden"
                    >
                      <p className="pl-[100px] text-gray-600 leading-relaxed">
                        (Full biography will be revealed with the juror's
                        announcement.)
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <hr className="w-full border-t border-gray-900/10 my-16 md:my-20" />

        {/* --- Preliminary Jury List --- */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-[#1C0B19] mb-10"
          >
            Preliminary Jury
          </motion.h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="columns-2 md:columns-3 lg:columns-4 gap-x-8 md:gap-x-12 text-center"
          >
            {preliminaryJury.map((member) => (
              <motion.div
                key={member.id}
                variants={fadeInUp}
                className="mb-6 break-inside-avoid"
              >
                <p className="text-lg font-semibold text-[#1C0B19]">
                  {member.name}
                </p>
                <p className="text-sm text-gray-600">{member.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
