"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaClipboardList, FaCertificate } from "react-icons/fa6";

// --- Data combined for a single, compact grid ---
const cashPrizes = [
  {
    title: "1st Prize",
    prize: "20000 Rs",
    img: "/assets/ui/prizes/1s.png",
    category: "Jury Choice",
  },
  {
    title: "2nd Prize",
    prize: "15000 Rs",
    img: "/assets/ui/prizes/2s.png",
    category: "Jury Choice",
  },
  {
    title: "3rd Prize",
    prize: "10000 Rs",
    img: "/assets/ui/prizes/3s.png",
    category: "Jury Choice",
  },
  {
    title: "Public Choice Award",
    prize: "10000 Rs",
    img: "/assets/ui/prizes/1s.png",
    category: "Public Choice",
  },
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
    <div className="w-full bg-[#eaffda] relative pt-16 sm:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="w-full bg-blue-950 rounded-[32px] p-8 sm:p-12 md:p-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-5xl text-center font-semibold text-white mb-20 md:mb-24"
          >
            Prizes & Recognitions
          </motion.h2>

          {/* --- All Cash Prizes in a Single Responsive Grid --- */}
          <motion.div
            variants={staggerContainer}
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-24"
          >
            {cashPrizes.map((prize) => (
              <motion.div
                key={prize.title}
                variants={fadeInUp}
                className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-white/10 transition-all duration-300 hover:scale-105 hover:bg-white/15 hover:shadow-2xl"
              >
                <div className="absolute -top-16 w-32 h-32 rounded-full bg-white/20 border-4 border-white/30 shadow-lg flex items-center justify-center">
                  <img
                    className="w-full h-full object-cover rounded-full"
                    src={prize.img}
                    alt={`${prize.title} prize`}
                  />
                </div>
                <div className="pt-20">
                  <h4 className="text-xl font-bold text-white">
                    {prize.title}
                  </h4>
                  <p className="text-white/80 text-lg mt-1">{prize.prize}</p>
                  <p className="text-xs text-white/60 mt-2 font-medium tracking-wider uppercase">
                    {prize.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.hr
            variants={fadeInUp}
            className="w-full border-t border-white/20 my-12 md:my-16"
          />

          {/* --- Other Recognitions --- */}
          <motion.div
            variants={staggerContainer}
            className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          >
            {otherRecognitions.map((recognition) => (
              <motion.div
                key={recognition.title}
                variants={fadeInUp}
                className="flex items-start gap-4 text-left"
              >
                <div className="flex-shrink-0 text-[#F8B700] mt-1">
                  {recognition.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {recognition.title}
                  </h4>
                  <p className="text-white/70 leading-relaxed text-sm mt-1">
                    {recognition.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* --- SVG Background Element --- */}
      <div className="absolute bottom-0 w-full z-0">
        <img
          className="w-full translate-y-[4px]"
          src="/assets/ui/tilt-section.svg"
          alt="Tilt Section"
        />
        <div className="w-full h-[100px] md:h-[200px] bg-[#F8B700]"></div>
      </div>
    </div>
  );
};

export default PageTwo;
