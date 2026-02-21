"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaClipboardList, FaCertificate } from "react-icons/fa6";
import {
  FaBriefcase,
  FaVideo,
  FaUsers,
  FaInfoCircle,
  FaLightbulb,
} from "react-icons/fa";

// --- Data Updated ---
const cashPrizes = [
  {
    title: "1st Prize",
    prize: "10000 Rs", // Updated to 10000
    img: "/assets/ui/1.svg",
  },
  {
    title: "2nd Prize",
    prize: "6000 Rs", // Updated to 6000
    img: "/assets/ui/2.svg",
  },
  {
    title: "3rd Prize",
    prize: "4000 Rs", // Updated to 4000
    img: "/assets/ui/3.svg",
  },
  // Public Choice Award removed
];

const otherRecognitions = [
  {
    icon: <FaBookOpen className="w-7 h-7" />,
    title: "10 Honorable Mentions",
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
    <div className="w-full bg-[#f9fafb] relative pt-12 sm:pt-16 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          // Theme: White Card with Border (Studio Look) replacing Blue-950
          className="w-full bg-white rounded-[32px] p-6 sm:p-10 md:p-12 shadow-lg border border-gray-100"
        >
          {/* Header Section */}
          <motion.div
            variants={fadeInUp}
            className="text-center mb-12 md:mb-16"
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
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 mb-12"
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
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="w-full h-px bg-gray-100 my-8 md:my-10"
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

          <motion.div
            variants={fadeInUp}
            className="w-full h-px bg-gray-100 my-10"
          ></motion.div>

          {/* --- NEW: INTERNSHIP & ADDITIONAL OPPORTUNITIES --- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Internship Section */}
            <motion.div
              variants={fadeInUp}
              className="bg-slate-950 rounded-3xl p-8 md:p-10 relative overflow-hidden group border border-slate-800"
            >
              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-amber-600/20 transition-colors duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-600/20 flex items-center justify-center text-amber-500 shadow-lg shadow-amber-900/20 border border-amber-500/30">
                    <FaBriefcase className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Internship Opportunity
                  </h3>
                </div>

                <p className="text-slate-400 leading-relaxed mb-6 font-medium">
                  The top three winners will be offered an internship
                  opportunity at our knowledge partner firms:
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {["The GRID Architects", "HSC Designs"].map((firm) => (
                    <span
                      key={firm}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm tracking-wide hover:bg-white/10 transition-colors cursor-default"
                    >
                      {firm}
                    </span>
                  ))}
                </div>

                <div className="p-5 bg-amber-950/30 rounded-2xl border border-amber-900/50 flex gap-4">
                  <FaInfoCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs md:text-sm text-amber-200/80 leading-relaxed">
                    <span className="font-bold text-amber-500 uppercase tracking-widest text-[10px] block mb-1">
                      Important Note
                    </span>
                    If the first-place entry comprises multiple participants,
                    the internship opportunity will be extended to the team
                    collectively. In such a case, the internship opportunity
                    will not be extended to the second and third winning
                    entries.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Webinar Section */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm hover:shadow-xl hover:border-amber-600/20 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Decorative Background */}
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-orange-50 rounded-full blur-3xl opacity-60"></div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-[#d97706] shadow-sm border border-orange-100">
                    <FaVideo className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-[#d97706] uppercase tracking-[0.2em] mb-1 block">
                      For All Participants
                    </span>
                    <h3 className="text-2xl font-bold text-[#111827] tracking-tight">
                      Additional Opportunity
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <p className="text-gray-600 leading-relaxed">
                    Each participant will have the exclusive opportunity to
                    attend a <span className="text-gray-900 font-bold">Live Webinar</span>.
                    This interactive session will provide valuable insights into
                    design innovation, sustainable practices, and emerging
                    technologies.
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Participants will gain firsthand knowledge from
                    professionals, engage in meaningful discussions, and
                    discover practical approaches to solving real-world
                    architectural challenges.
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <FaUsers className="text-gray-400" />
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                        Interactive session
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaLightbulb className="text-[#d97706]" />
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                        Design Innovation
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Gradient Line */}
      <div className="absolute bottom-0 w-full h-3 bg-gradient-to-t from-gray-100 to-transparent"></div>
    </div>
  );
};

export default PageTwo;
