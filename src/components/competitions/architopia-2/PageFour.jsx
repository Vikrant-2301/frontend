"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaCalendarCheck, FaCloudArrowUp, FaArrowRight } from "react-icons/fa6";
import { fetchSystemSettings } from "@/hooks/api";

// --- DATA ---
const rules = [
  {
    id: 1,
    text: "Only undergraduate and postgraduate architecture/design students are eligible to participate.",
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

// Updated Dates for Architopia 2.0 (Matched with Brief)
const importantDates = [
  {
    icon: <FaCalendarCheck />,
    label: "Registration Deadline:",
    date: "17 May, 2026", // Late Registration Ends
  },
  {
    icon: <FaCloudArrowUp />,
    label: "Submission Deadline:",
    date: "15 Jun, 2026",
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
  const router = useRouter();
  const [isRegOpen, setIsRegOpen] = useState(false);

  useEffect(() => {
    const getSettings = async () => {
      try {
        const settings = await fetchSystemSettings();
        setIsRegOpen(settings.registrationOpen);
      } catch (error) {
        console.error("Failed to load settings in PageFour:", error);
      }
    };
    getSettings();
  }, []);

  const handleRegisterClick = () => {
    if (isRegOpen) {
      router.push("/register");
    } else {
      window.open("https://forms.gle/iY8gERkDnCmeuNW46", "_blank", "noopener,noreferrer");
    }
  };

  return (
    // Theme: Off-White Background
    <div className="w-full bg-[#f9fafb] pt-12 pb-20 md:pt-16 md:pb-24 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16 md:mb-20">
          <span className="text-[#d97706] font-bold tracking-wider uppercase text-sm bg-orange-50 px-3 py-1 rounded-full">
            Guidelines
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#111827] mt-4 tracking-tight">
            Rules & Regulations
          </h2>
          <div className="w-20 h-1.5 bg-[#d97706] mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-lg text-gray-500 max-w-3xl mx-auto">
            Key guidelines and important dates for all participants.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* LEFT COLUMN: Rules List */}
          <motion.div variants={staggerContainer} className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              {rules.map((rule, index) => (
                <motion.div
                  key={rule.id}
                  variants={fadeInUp}
                  className="flex items-start gap-5 p-6 md:p-8 hover:bg-gray-50 transition-colors duration-300"
                  style={{
                    borderBottom:
                      index === rules.length - 1 ? "none" : "1px solid #e5e7eb", // gray-200
                  }}
                >
                  {/* Theme: Amber Number */}
                  <div className="flex-shrink-0 text-2xl font-bold text-[#d97706] opacity-80 mt-1 font-inter">
                    {String(rule.id).padStart(2, "0")}
                  </div>
                  <p className="text-[#374151] text-lg leading-relaxed font-medium">
                    {rule.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Dates (Sticky) */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <div className="lg:sticky top-10">
              {/* Theme: White Card, Amber Accents */}
              <div className="relative bg-white p-8 rounded-2xl border border-gray-200 shadow-lg">
                <h3 className="text-2xl font-bold text-[#111827] mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-6 bg-[#d97706] rounded-full"></span>
                  Important Dates
                </h3>
                <ul className="space-y-6">
                  {importantDates.map((item, index) => (
                    <li key={index} className="flex items-center group">
                      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-orange-50 text-[#d97706] text-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm font-medium uppercase tracking-wide mb-1">
                          {item.label}
                        </p>
                        <p className="font-bold text-xl text-[#111827]">
                          {item.date}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <hr className="my-8 border-gray-100" />

                {/* Theme: Amber Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleRegisterClick}
                  className="w-full flex items-center justify-center gap-2 text-lg font-bold text-white bg-[#d97706] py-4 px-6 rounded-xl shadow-md hover:bg-[#b45309] hover:shadow-lg transition-all duration-300"
                >
                  {isRegOpen ? "Register Now" : "Submit Your Entry"} <FaArrowRight />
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
