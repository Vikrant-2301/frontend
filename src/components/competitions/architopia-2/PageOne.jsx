"use client";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaClock,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaHome,
  FaUserGraduate,
  FaHeart,
} from "react-icons/fa";
import InterestPopup from "./InterestPopup";

// --- CTA COMPONENT (Updated to Amber/Studio Theme) ---
const CompetitionCTA = ({
  targetDate,
  onRegister,
  onDownload,
  onShowInterest,
}) => {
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
    <div className="flex flex-col md:flex-row md:items-center mt-8 md:mt-6 gap-6 md:gap-0 min-h-[3.5rem]">
      <AnimatePresence mode="wait">
        {!isRegistrationOpen && timeLeft ? (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full md:w-auto"
          >
            {/* Theme Change: Amber/Orange Accent */}
            <div className="flex items-center gap-2 border-2 border-[#d97706] text-[#d97706] font-semibold px-5 py-3 rounded-full bg-orange-50 shrink-0">
              <FaClock />
              <span>Opens in:</span>
              <span className="font-bold tracking-wider text-lg">
                {String(timeLeft.hours).padStart(2, "0")}:
                {String(timeLeft.minutes).padStart(2, "0")}:
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto justify-center">
                <button
                type="button"
                onClick={onDownload}
                className="inline-flex items-center font-semibold text-[#1f2937] transition-colors duration-200 hover:text-[#d97706] whitespace-nowrap"
                aria-label="Download Brief"
                >
                Download Brief
                </button>
                <div className="h-6 w-px bg-gray-300"></div>
                <button
                type="button"
                onClick={onShowInterest}
                className="inline-flex items-center gap-2 font-bold text-[#d97706] transition-all duration-200 hover:text-[#b45309] hover:scale-105 whitespace-nowrap"
                aria-label="Show Interest"
                >
                <FaHeart className="text-xs animate-pulse" />
                Show Interest
                </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="buttons"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto"
          >
            {/* Theme Change: Amber Button */}
            <button
              type="button"
              onClick={onRegister}
              className="inline-flex items-center justify-center h-12 px-8 font-bold tracking-wide text-white bg-[#d97706] transition duration-200 shadow-lg rounded-full hover:bg-[#b45309] focus:outline-none hover:-translate-y-1 w-full sm:w-auto"
            >
              Register Now
            </button>
            <div className="flex items-center gap-4">
                <button
                type="button"
                onClick={onDownload}
                className="inline-flex items-center font-semibold text-[#1f2937] transition-colors duration-200 hover:text-[#d97706] whitespace-nowrap"
                aria-label="Download Brief"
                >
                Download Brief
                </button>
                <button
                type="button"
                onClick={onShowInterest}
                className="inline-flex items-center gap-2 font-bold text-[#d97706] transition-all duration-200 hover:text-[#b45309] hover:scale-105 whitespace-nowrap"
                aria-label="Show Interest"
                >
                <FaHeart className="text-xs animate-pulse" />
                Show Interest
                </button>
            </div>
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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 p-8 bg-white/60 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
      {highlights.map((item, index) => (
        <div key={index} className="flex flex-col items-center text-center p-2 group">
          <div className="text-[#d97706] text-3xl mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">{item.icon}</div>
          <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-1">
            {item.label}
          </p>
          <p className="text-[#111827] font-extrabold text-sm md:text-lg">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
};

// --- KNOWLEDGE PARTNERS COMPONENT ---
const KnowledgePartners = () => {
  const partners = [
    { 
      name: "The Grid Architects", 
      location: "Ahmedabad, Gujarat",
      img: "/assets/competitions/architopia2/kn/1.png" 
    },
    { 
      name: "HSC Designs", 
      location: "Ahmedabad, Gujarat",
      img: "/assets/competitions/architopia2/kn/2.png" 
    },
    { 
      name: "IIA Kapurthala Sub-Centre", 
      location: "Punjab Chapter",
      img: "/assets/competitions/architopia2/kn/3.png" 
    },
  ];

  return (
    <div className="mt-20 text-center">
      <div className="flex items-center justify-center gap-6 mb-12">
        <div className="h-px w-12 bg-gray-200"></div>
        <h3 className="text-gray-400 text-xs uppercase tracking-[0.3em] font-extrabold">
          Our Knowledge Partners
        </h3>
        <div className="h-px w-12 bg-gray-200"></div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24">
        {partners.map((partner, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center gap-4 group w-full sm:w-auto"
          >
            <div className="w-full sm:w-40 h-24 relative flex items-center justify-center transition-all duration-500">
              <Image
                src={partner.img}
                alt={partner.name}
                fill
                className="object-contain"
              />
            </div>
            <div className="text-center">
              <p className="text-[#111827] text-[10px] font-bold uppercase tracking-widest leading-relaxed max-w-[150px] mx-auto">
                {partner.name}
              </p>
              <p className="text-gray-400 text-[9px] font-medium italic">
                {partner.location}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const PageOne = () => {
  const router = useRouter();
  const [showInterestModal, setShowInterestModal] = useState(false);

  // Auto-show interest popup after a delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInterestModal(true);
    }, 2500); 
    return () => clearTimeout(timer);
  }, []);

  // Architopia 2.0 Registration Date: Feb 28, 2026
  const registrationStartDate = new Date("2026-02-28T00:00:00");
  const currentDate = new Date();

  const handleRegister = () => {
    if (currentDate < registrationStartDate)
      router.push("/competitions/countdown");
    else router.push("/register");
  };

  const handleDownloadBrief = () => {
    const pdfUrl =
      "/assets/competitions/architopia2/Brief.pdf";
    // Ensure this path matches where you store the new brief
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
        <title>ARCHITOPIA 2.0 - Dream Dwelling | DiscoverArch</title>
        <meta
          name="description"
          content="Participate in ARCHITOPIA 2.0: Dream Dwelling. Design a house that is a reflection of personality, lifestyle, and values."
        />
        <meta
          name="keywords"
          content="architecture competition, architopia, dream dwelling, residential design, student competition"
        />
        <meta name="author" content="DiscoverArch" />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://discoverarch.org/competitions/architopia-2"
        />
      </Head>

      {/* Theme: "Studio" - Light Gray Background with Dark Text & Amber Accents */}
      <div className="overflow-hidden bg-[#f9fafb] min-h-screen mt-4">
        <div className="w-full max-w-7xl mx-auto pt-24 md:pt-32 flex flex-col gap-10 px-5 pb-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16 gap-10">
            {/* Text Content */}
            <div className="flex flex-col max-w-2xl z-10">
              <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-[#d97706] uppercase bg-orange-100 rounded-full w-fit">
                New Season • 2.0
              </div>
              <h1 className="text-[#111827] font-extrabold text-4xl md:text-6xl leading-tight mb-6 font-inter">
                ARCHITOPIA <span className="whitespace-nowrap">2.0</span> <br />
                <span className="text-gray-400 font-light">Dream Dwelling</span>
              </h1>

              <div className="h-1 w-20 bg-[#d97706] mb-6"></div>

              <p className="text-[#4b5563] text-lg md:text-xl leading-relaxed mb-6 font-inter">
                <span className="font-bold text-[#111827]">Architopia 2.0</span>{" "}
                invites you to explore the idea of a{" "}
                <strong>Dream Dwelling</strong> &ndash; a house that goes beyond walls
                and roofs to become a reflection of personality, lifestyle,
                values, and aspirations.
              </p>

              <p className="text-[#4b5563] text-base leading-relaxed mb-2">
                Participants are encouraged to design a house for a person or
                personality of their choice (real or fictional), translating
                human emotions, habits, and dreams into spatial experiences.
              </p>

              <CompetitionCTA
                targetDate={registrationStartDate}
                onRegister={handleRegister}
                onDownload={handleDownloadBrief}
                onShowInterest={() => setShowInterestModal(true)}
              />
            </div>

            {/* Image Content */}
            <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-end">
              {/* Decorative Elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-orange-200/40 via-blue-100/20 to-transparent rounded-full blur-[100px] -z-10 animate-pulse"></div>
              
              <motion.img
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-full max-w-lg lg:max-w-xl xl:max-w-2xl drop-shadow-[0_20px_50px_rgba(217,119,6,0.15)] transform hover:scale-[1.05] transition-transform duration-700 ease-in-out"
                src="/assets/competitions/architopia2/Architopia 2.0.svg"
                alt="Architopia Illustration"
              />
            </div>
          </div>
          <KnowledgePartners />
        </div>
      </div>
      <InterestPopup
        isOpen={showInterestModal}
        onClose={() => setShowInterestModal(false)}
      />
    </>
  );
};

export default PageOne;
