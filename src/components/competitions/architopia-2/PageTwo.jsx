"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaClipboardList, FaCertificate } from "react-icons/fa6";

// --- Data Updated ---
const cashPrizes = [
  {
    title: "1st Prize",
    prize: "10000 Rs", // Updated to 10000
    img: "/assets/ui/prizes/1.png",
    category: "Jury Choice",
  },
  {
    title: "2nd Prize",
    prize: "6000 Rs", // Updated to 6000
    img: "/assets/ui/prizes/2.png",
    category: "Jury Choice",
  },
  {
    title: "3rd Prize",
    prize: "4000 Rs", // Updated to 4000
    img: "/assets/ui/prizes/3.png",
    category: "Jury Choice",
  },
  // Public Choice Award removed
];

const otherRecognitions = [
  {
    icon: <FaBookOpen className="w-7 h-7" />,
    title: "15 Honorable Mentions",
    description:
      "Receive Certificates of Appreciation, work published on our website, and featured in a curated book.",
  },
  {
    icon: <FaClipboardList className="w-7 h-7" />,
    title: "Top 50 Shortlisted Projects",
    description:
      "Certificate of Appreciation, acknowledging their achievement.",
  },
  {
    icon: <FaCertificate className="w-7 h-7" />,
    title: "Participation Certificates",
    description: "All participants will receive a participation certificate.",
  },
];

// --- Animation Variants ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const fadeInUp = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const PageTwo = () => {
  return (
    // Theme: Off-White Background (#f9fafb)
    <div className="w-full bg-[#f9fafb] relative pt-16 sm:pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          // Theme: White Card with Border (Studio Look) replacing Blue-950
          className="w-full bg-white rounded-[32px] p-8 sm:p-12 md:p-16 shadow-lg border border-gray-100"
        >
          {/* Header Section */}
          <motion.div
            variants={fadeInUp}
            className="text-center mb-20 md:mb-24"
          >
            <span className="text-[#d97706] font-bold tracking-wider uppercase text-sm bg-orange-50 px-3 py-1 rounded-full">
              Rewards
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#111827] mt-4 font-inter">
              Prizes & Recognitions
            </h2>
            <div className="w-24 h-1.5 bg-[#d97706] mx-auto mt-6 rounded-full"></div>
          </motion.div>

          {/* --- All Cash Prizes in a Single Responsive Grid --- */}
          {/* UPDATED: Changed lg:grid-cols-4 to lg:grid-cols-3 for better layout with 3 items */}
          <motion.div
            variants={staggerContainer}
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24 mb-20"
          >
            {cashPrizes.map((prize, index) => (
              <motion.div
                key={prize.title}
                variants={fadeInUp}
                // Theme: Light Gray Card styling
                className="relative flex flex-col items-center text-center p-6 rounded-3xl bg-gray-50 border border-gray-100 transition-all duration-300 hover:bg-white hover:shadow-xl hover:border-[#d97706]/30 hover:-translate-y-2 group"
              >
                {/* Image Container */}
                <div className="absolute -top-12 w-28 h-28 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {/* Rank Badge */}
                  <div className="absolute -top-0 -right-0 bg-[#d97706] text-white text-xs font-bold w-8 h-8 flex items-center justify-center rounded-full border-2 border-white z-10 shadow-sm">
                    {index + 1}
                  </div>
                  <img
                    className="w-full h-full object-cover rounded-full p-1"
                    src={prize.img}
                    alt={`${prize.title} prize`}
                  />
                </div>

                <div className="pt-16 pb-2 w-full">
                  <h4 className="text-lg font-bold text-[#1f2937] group-hover:text-[#111827]">
                    {prize.title}
                  </h4>
                  <p className="text-[#d97706] text-xl font-extrabold font-inter mt-1">
                    {prize.prize}
                  </p>
                  <div className="w-full h-px bg-gray-200 my-3"></div>
                  <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">
                    {prize.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="w-full h-px bg-gray-100 my-12 md:my-16"
          ></motion.div>

          {/* --- Other Recognitions --- */}
          <motion.div
            variants={staggerContainer}
            className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          >
            {otherRecognitions.map((recognition) => (
              <motion.div
                key={recognition.title}
                variants={fadeInUp}
                className="flex flex-col items-center md:items-start text-center md:text-left p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-300 border border-transparent hover:border-gray-100"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-orange-50 text-[#d97706] mb-4 shadow-sm border border-orange-100">
                  {recognition.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#111827] mb-2">
                    {recognition.title}
                  </h4>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    {recognition.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Bottom Gradient Line */}
      <div className="absolute bottom-0 w-full h-3 bg-gradient-to-t from-gray-100 to-transparent"></div>
    </div>
  );
};

export default PageTwo;
