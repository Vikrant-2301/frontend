"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaTimes,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaTwitter,
  FaHashtag,
  FaUsers,
  FaTrophy,
  FaCheckCircle,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { UserPlus, ChevronRight, Rocket, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- Animation Variants ---
const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 350, damping: 35 },
  },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } },
};

const contentVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

// --- Data ---
const socialLinks = [
  {
    href: "https://instagram.com/discoverarch",
    icon: <FaInstagram />,
    label: "Instagram",
  },
  {
    href: "https://www.facebook.com/discoverarch1",
    icon: <FaFacebookF />,
    label: "Facebook",
  },
  {
    href: "https://www.linkedin.com/company/discoverarch/",
    icon: <FaLinkedinIn />,
    label: "LinkedIn",
  },
  {
    href: "https://www.youtube.com/@discoverarch",
    icon: <FaYoutube />,
    label: "YouTube",
  },
  {
    href: "https://x.com/discoverarch",
    icon: <FaTwitter />,
    label: "X (Twitter)",
  },
  {
    href: "https://www.threads.com/@discoverarch",
    icon: <FaHashtag />,
    label: "Threads",
  },
  {
    href: "https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K",
    icon: <FaUsers />,
    label: "Community",
  },
];

const formatTimeUnit = (value) => String(value).padStart(2, "0");

export default function RegistrationPopup({ onClose }) {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [isVotingLive, setIsVotingLive] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Target: March 18, 2026 11:59:59 PM IST (Voting Close)
    const targetDate = new Date("2026-03-18T23:59:59+05:30");

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference <= 0) {
        setIsVotingLive(false);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }
      setIsVotingLive(true);
      setTimeLeft({
        days: formatTimeUnit(Math.floor(difference / (1000 * 60 * 60 * 24))),
        hours: formatTimeUnit(Math.floor((difference / (1000 * 60 * 60)) % 24)),
        minutes: formatTimeUnit(Math.floor((difference / 1000 / 60) % 60)),
        seconds: formatTimeUnit(Math.floor((difference / 1000) % 60)),
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => {
      document.body.style.overflow = "auto";
      clearInterval(interval);
    };
  }, []);

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 backdrop-blur-xl p-4 sm:p-8">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row border border-white/20 ring-1 ring-black/5 overflow-hidden"
      >
        {/* === MOBILE CLOSE BUTTON === */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-100/80 backdrop-blur-sm text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-all z-50 md:hidden block"
        >
          <FaTimes />
        </button>

        {/* === LEFT COLUMN: Visuals & Context (Indigo/Blue Theme) === */}
        <div className="hidden md:flex flex-col justify-between p-6 xl:p-8 bg-slate-950 text-white relative overflow-hidden group w-full md:w-5/12 shrink-0">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>

          <div className="relative z-10 w-full h-full flex flex-col justify-between">
            <div>
              {/* Logo Area */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="w-40 mb-8"
              >
                <img
                  src="/assets/ui/full_logo.png"
                  alt="DiscoverArch Logo"
                  className="w-full h-auto brightness-0 invert"
                />
              </motion.div>






              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-2 w-full"
              >
                {/* Modern Glassmorphic Jury Notice */}
                <div className="group relative flex flex-col bg-slate-900/50 border border-slate-700/50 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
                  
                  {/* Thumbnail Section */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-black p-1.5 sm:p-2">
                    <a href="https://youtube.com/live/LM4p8NeNr4c?feature=share" target="_blank" rel="noreferrer" className="block relative w-full h-full rounded-xl overflow-hidden shadow-inner border border-slate-700/50">
                      <img
                        src="https://img.youtube.com/vi/LM4p8NeNr4c/maxresdefault.jpg"
                        alt="Student Project Awards 2025 Live Jury"
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://img.youtube.com/vi/LM4p8NeNr4c/hqdefault.jpg";
                        }}
                      />
                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center z-10 transition-transform group-hover:scale-110 duration-300">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600/90 hover:bg-red-600 backdrop-blur-sm rounded-full flex items-center justify-center pl-1.5 shadow-[0_4px_14px_rgba(220,38,38,0.5)]">
                          <FaYoutube className="text-white text-2xl sm:text-3xl" />
                        </div>
                      </div>
                      {/* Live Badge */}
                      <div className="absolute top-2 left-2 bg-red-600/90 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-lg border border-red-500/50">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        <span className="text-[10px] font-bold text-white tracking-widest leading-none">LIVE JURY</span>
                      </div>
                    </a>
                  </div>

                  {/* Info Section */}
                  <div className="p-4 sm:p-5 relative z-10 flex flex-col gap-3 border-t border-slate-700/50 bg-slate-800/40">
                    <div>
                      <h4 className="text-white font-bold text-sm sm:text-base tracking-wide flex items-center gap-2">
                        Student Project Awards 2025
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-slate-400 text-xs sm:text-sm">
                        <CalendarDays className="w-4 h-4 text-red-400" />
                        <span>
                          22nd March • 10:00 AM <strong className="text-red-400 font-bold ml-0.5">IST</strong>
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700/50 text-xs text-slate-300 leading-relaxed shadow-inner">
                      Watch the Student Project Awards live on YouTube! 
                      <span className="text-indigo-300 block mt-1.5">
                        <FaCheckCircle className="inline w-3 h-3 mr-1" />
                        Selected participants have received the Zoom meeting link via email.
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Socials */}
            <div className="flex flex-wrap gap-4 opacity-70 mt-8 w-full">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  className="text-white hover:text-blue-900 transition-all hover:scale-110"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN: Content, Actions === */}
        <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-10 relative flex flex-col justify-center bg-white">
          <button
            onClick={handleClose}
            className="hidden md:flex absolute top-6 right-6 p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all hover:rotate-90 z-20"
          >
            <FaTimes />
          </button>

          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            className="w-full flex-grow flex flex-col justify-center gap-6"
          >
            {/* Upscale Editorial Content Layout */}
            <div className="flex flex-col h-full justify-center gap-8">
              
              {/* Event 1: Architopia */}
              <motion.div variants={itemVariants} className="text-center sm:text-left flex flex-col gap-3">
                <div className="inline-flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    Registrations Open
                  </span>
                </div>
                
                <div>
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-inter">
                    ARCHITOPIA 2.0
                  </h2>
                  <p className="text-slate-400 font-medium text-lg tracking-widest uppercase mt-1">Dream Dwelling</p>
                </div>
                
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto sm:mx-0 mt-1">
                  Design a house that goes beyond walls. Translate human emotions into spatial experiences. Participate today to win <strong className="text-slate-800">internships & prizes up to ₹20,000</strong>.
                </p>
              </motion.div>

              {/* Event 2: Student Project Awards Voting */}
              <motion.div variants={itemVariants} className="text-center sm:text-left flex flex-col gap-3">
                
                <div className="inline-flex items-center justify-center sm:justify-start gap-2 mt-2">
                  <FaTrophy className="text-amber-500 text-xl" />
                  <h3 className="text-lg font-bold text-slate-900 font-inter uppercase tracking-wide">
                    Student Project Awards 2025
                  </h3>
                </div>
                
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto sm:mx-0">
                  Review incredible submissions from talented architecture students worldwide and cast your vote to decide the community favorite.
                </p>

                {/* Inline Minimal Voting Notice */}
                <div className="flex justify-center sm:justify-start w-full mt-2">
                  {isVotingLive ? (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6 bg-red-50/80 border border-red-100 rounded-2xl py-3 px-4 sm:px-5 w-full shadow-sm">
                      <div className="flex items-center justify-center gap-2 text-red-700 text-xs sm:text-sm font-bold sm:pr-4 sm:border-r border-red-200 uppercase tracking-wide whitespace-nowrap">
                        <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 mr-1">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-red-600"></span>
                        </span>
                        Voting Closes In
                      </div>
                      <div className="flex items-center justify-center gap-2 sm:gap-3 text-red-900 font-medium w-full">
                        <div className="flex items-baseline gap-1"><span className="font-bold text-lg sm:text-xl tabular-nums">{timeLeft.days}</span><span className="text-[9px] sm:text-[10px] text-red-500/80 uppercase font-bold">d</span></div>
                        <span className="text-red-300 font-light">:</span>
                        <div className="flex items-baseline gap-1"><span className="font-bold text-lg sm:text-xl tabular-nums">{timeLeft.hours}</span><span className="text-[9px] sm:text-[10px] text-red-500/80 uppercase font-bold">h</span></div>
                        <span className="text-red-300 font-light">:</span>
                        <div className="flex items-baseline gap-1"><span className="font-bold text-lg sm:text-xl tabular-nums">{timeLeft.minutes}</span><span className="text-[9px] sm:text-[10px] text-red-500/80 uppercase font-bold">m</span></div>
                        <span className="text-red-300 font-light">:</span>
                        <div className="flex items-baseline gap-1"><span className="font-bold text-lg sm:text-xl tabular-nums">{timeLeft.seconds}</span><span className="text-[9px] sm:text-[10px] text-red-500/80 uppercase font-bold">s</span></div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-3 bg-slate-100/80 border border-slate-200 text-slate-600 px-6 py-3 rounded-full shadow-sm w-full sm:w-auto">
                      <div className="flex items-center gap-2">
                        <FaTimes className="text-slate-400" />
                        <span className="font-bold text-sm tracking-wide">VOTING CONCLUDED</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Action Buttons Section */}
              <motion.div variants={itemVariants} className="mt-4 flex flex-col sm:flex-row gap-3 justify-center sm:justify-start">
                <Link href="/voting" onClick={handleClose}>
                  <Button className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 shadow-md shadow-teal-900/10 transition-all font-semibold h-12 text-sm">
                    <FaCheckCircle className="w-4 h-4 mr-2" />
                    Enter Voting Panel
                  </Button>
                </Link>
                <Link href="/auth/signup" onClick={handleClose} className="hidden sm:block">
                  <Button variant="outline" className="w-full sm:w-auto text-slate-700 border-slate-200 hover:text-indigo-700 hover:bg-indigo-50 rounded-full px-8 transition-all font-medium h-12 text-sm">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Register Now
                  </Button>
                </Link>
                <Link href="/competitions/architopia-2" onClick={handleClose} className="hidden lg:block">
                  <Button variant="ghost" className="w-full sm:w-auto text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full px-6 transition-all font-medium h-12 text-sm">
                    Details <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
