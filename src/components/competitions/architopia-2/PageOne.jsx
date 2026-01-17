"use client";
import { useRouter } from "next/navigation";
import Head from "next/head";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaClock,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaHome,
  FaUserGraduate,
} from "react-icons/fa";

// --- CTA COMPONENT (Updated to Amber/Studio Theme) ---
const CompetitionCTA = ({ targetDate, onRegister, onDownload }) => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const checkDate = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        setIsRegistrationOpen(true);
        setTimeLeft(null);
        return true;
      }
      setIsRegistrationOpen(false);
      setTimeLeft({
        hours: Math.floor(difference / (1000 * 60 * 60)),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
      return false;
    };

    if (checkDate()) return;

    const timer = setInterval(() => {
      if (checkDate()) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center mt-6 h-14">
      <AnimatePresence mode="wait">
        {!isRegistrationOpen && timeLeft ? (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex items-center gap-4"
          >
            {/* Theme Change: Amber/Orange Accent */}
            <div className="flex items-center gap-2 border-2 border-[#d97706] text-[#d97706] font-semibold px-5 py-3 rounded-full bg-orange-50">
              <FaClock />
              <span>Opens in:</span>
              <span className="font-bold tracking-wider text-lg">
                {String(timeLeft.hours).padStart(2, "0")}:
                {String(timeLeft.minutes).padStart(2, "0")}:
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center font-semibold text-[#1f2937] transition-colors duration-200 hover:text-[#d97706]"
              aria-label="Download Brief"
            >
              Download Brief
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="buttons"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex items-center"
          >
            {/* Theme Change: Amber Button */}
            <button
              type="button"
              onClick={onRegister}
              className="inline-flex items-center justify-center h-12 px-8 mr-6 font-bold tracking-wide text-white bg-[#d97706] transition duration-200 shadow-lg rounded-full hover:bg-[#b45309] focus:outline-none hover:-translate-y-1"
            >
              Register Now
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center font-semibold text-[#1f2937] transition-colors duration-200 hover:text-[#d97706]"
              aria-label="Download Brief"
            >
              Download Brief
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- NEW DATA COMPONENT: Highlights Section ---
const CompetitionHighlights = () => {
  const highlights = [
    { icon: <FaHome />, label: "Typology", value: "Residential" },
    { icon: <FaMapMarkerAlt />, label: "Site Area", value: "1 Acre (Max)" },
    {
      icon: <FaUserGraduate />,
      label: "Eligibility",
      value: "Students & Architects",
    },
    {
      icon: <FaCheckCircle />,
      label: "Focus",
      value: "Innovation & Sustainability",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      {highlights.map((item, index) => (
        <div key={index} className="flex flex-col items-center text-center p-2">
          <div className="text-[#d97706] text-2xl mb-2">{item.icon}</div>
          <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold">
            {item.label}
          </p>
          <p className="text-[#1f2937] font-bold text-sm md:text-base">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
};

const PageOne = () => {
  const router = useRouter();

  // Architopia 2.0 Registration Date
  const registrationStartDate = new Date("2026-03-10T19:00:00");
  const currentDate = new Date();

  const handleRegister = () => {
    if (currentDate < registrationStartDate)
      router.push("/competitions/countdown");
    else router.push("/register");
  };

  const handleDownloadBrief = () => {
    const pdfUrl = "/assets/competitions/architopia/Architopia Brief.pdf";
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Architopia-2.0-Brief.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Head>
        <title>ARCHITOPIA 2.0 - An Architect Abode | DiscoverArch</title>
        <meta
          name="description"
          content="Participate in ARCHITOPIA 2.0 and redefine the future of architectural excellence. Design the dream home for an architect."
        />
        <meta
          name="keywords"
          content="architecture competition, architopia, architect home, design competition"
        />
        <meta name="author" content="DiscoverArch" />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://discoverarch.org/competitions/architopia-2"
        />
      </Head>

      {/* Theme: "Studio" - Light Gray Background with Dark Text & Amber Accents */}
      <div className="overflow-hidden bg-[#f9fafb] min-h-screen">
        <div className="w-full max-w-7xl mx-auto pt-10 md:pt-32 flex flex-col gap-10 px-5 pb-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16 md:flex-col gap-10">
            {/* Text Content */}
            <div className="flex flex-col max-w-2xl z-10">
              <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-[#d97706] uppercase bg-orange-100 rounded-full w-fit">
                New Season • 2.0
              </div>
              <h1 className="text-[#111827] font-extrabold text-5xl md:text-6xl leading-tight mb-6 font-inter">
                ARCHITOPIA 2.0 <br />
                <span className="text-gray-400 font-light">
                  An Architect Abode
                </span>
              </h1>

              <div className="h-1 w-20 bg-[#d97706] mb-6"></div>

              <p className="text-[#4b5563] text-lg md:text-xl leading-relaxed mb-6 font-inter">
                <span className="font-bold text-[#111827]">Architopia 2.0</span>{" "}
                challenges you to step into the shoes of both client and
                creator. Your task is to design a residence that is not just a
                shelter, but a manifesto—a dream home that reflects the unique
                personality, philosophy, and lifestyle of an architect.
              </p>

              <p className="text-[#4b5563] text-base leading-relaxed mb-2">
                Participants must select a site (Urban/Suburban, max 1 acre) and
                create a design that integrates seamlessly with its surroundings
                while pushing the boundaries of residential architecture.
              </p>

              <CompetitionCTA
                targetDate={registrationStartDate}
                onRegister={handleRegister}
                onDownload={handleDownloadBrief}
              />
            </div>

            {/* Image Content */}
            <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-end">
              {/* Decorative Circle Behind Image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-orange-100 to-transparent rounded-full blur-3xl -z-10 opacity-60"></div>

              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-md lg:max-w-full transform hover:scale-[1.02] transition-transform duration-500"
                src="/assets/competitions/architopia2/architopia 2.0.svg"
                alt="Architopia Illustration"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageOne;
