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

    // Target: March 8, 2026 00:00:00 IST (Voting Start)
    const targetDate = new Date("2026-03-08T00:00:00+05:30");

    const calculateTimeLeft = () => {
      const total = targetDate.getTime() - new Date().getTime();
      if (total <= 0) {
        setIsVotingLive(true);
        return;
      }
      setTimeLeft({
        days: formatTimeUnit(Math.floor(total / (1000 * 60 * 60 * 24))),
        hours: formatTimeUnit(Math.floor((total / (1000 * 60 * 60)) % 24)),
        minutes: formatTimeUnit(Math.floor((total / 1000 / 60) % 60)),
        seconds: formatTimeUnit(Math.floor((total / 1000) % 60)),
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
        <div className="hidden md:flex flex-col justify-between p-8 xl:p-10 bg-slate-950 text-white relative overflow-hidden group w-full md:w-5/12 shrink-0">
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

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/20 border border-red-500/30 backdrop-blur-md text-red-300 text-[11px] font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                </span>
                LIVE NOW
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-2xl font-semibold text-white mb-3 flex items-center gap-2">
                  <Rocket className="w-6 h-6 text-indigo-400" />
                  Architopia 2.0
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Submit your innovative Dream Dwelling designs today and win
                  exciting prizes, internship opportunities, and global
                  recognition!
                </p>

                {/* Voting Countdown Box */}
                {!isVotingLive ? (
                  <div className="bg-indigo-900/40 rounded-2xl border border-indigo-500/20 mt-6 backdrop-blur-sm overflow-hidden text-center">
                    <div className="bg-indigo-600/20 py-2 border-b border-indigo-500/20">
                      <p className="text-white text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2">
                        <CalendarDays className="w-4 h-4 text-indigo-300" />
                        Voting Opens In
                      </p>
                    </div>
                    <div className="flex justify-between items-center px-6 py-4">
                      <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-white tabular-nums leading-none">
                          {timeLeft.days}
                        </span>
                        <span className="text-[9px] text-indigo-300 uppercase tracking-widest mt-1">
                          Days
                        </span>
                      </div>
                      <span className="text-xl text-indigo-500 font-light">
                        :
                      </span>
                      <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-white tabular-nums leading-none">
                          {timeLeft.hours}
                        </span>
                        <span className="text-[9px] text-indigo-300 uppercase tracking-widest mt-1">
                          Hrs
                        </span>
                      </div>
                      <span className="text-xl text-indigo-500 font-light">
                        :
                      </span>
                      <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-white tabular-nums leading-none">
                          {timeLeft.minutes}
                        </span>
                        <span className="text-[9px] text-indigo-300 uppercase tracking-widest mt-1">
                          Mins
                        </span>
                      </div>
                      <span className="text-xl text-indigo-500 font-light">
                        :
                      </span>
                      <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-white tabular-nums leading-none">
                          {timeLeft.seconds}
                        </span>
                        <span className="text-[9px] text-indigo-300 uppercase tracking-widest mt-1">
                          Secs
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-green-500/20 rounded-xl border border-green-500/30 mt-6 backdrop-blur-sm text-center">
                    <p className="text-white text-sm font-bold tracking-widest uppercase">
                      Voting is Live!
                    </p>
                    <p className="text-green-200 text-xs mt-1">
                      Cast your vote for the Student Project Awards.
                    </p>
                  </div>
                )}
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
        <div className="w-full md:w-7/12 p-8 sm:p-10 md:p-12 relative flex flex-col justify-center bg-white">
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
            {/* Header */}
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 font-inter">
                ARCHITOPIA 2.0 <br />
                <span className="text-slate-400 font-light text-2xl md:text-3xl">
                  Dream Dwelling
                </span>
              </h2>
              <div className="h-1 w-16 bg-indigo-600 rounded-full mt-3 mb-4"></div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Design a house that goes beyond walls to become a reflection of
                personality, lifestyle, and aspirations. Translate human
                emotions into spatial experiences.
              </p>
            </motion.div>

            {/* Compact Details & Prizes */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-3"
            >
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 text-center">
                <FaTrophy className="text-indigo-500 text-xl mx-auto mb-2" />
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block mb-1">
                  Prizes
                </span>
                <span className="text-sm font-bold text-slate-900">
                  Up to ₹20,000
                </span>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                <FaCheckCircle className="text-blue-500 text-xl mx-auto mb-2" />
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block mb-1">
                  Opportunities
                </span>
                <span className="text-sm font-bold text-slate-900">
                  Internship
                </span>
              </div>
            </motion.div>

            {/* Voting Notice for Mobile ONLY */}
            {!isVotingLive ? (
              <motion.div
                variants={itemVariants}
                className="md:hidden p-4 bg-indigo-50 rounded-xl border border-indigo-100 mt-2 text-center"
              >
                <p className="text-slate-800 text-sm font-semibold mb-2 flex items-center justify-center gap-2">
                  <CalendarDays className="w-4 h-4 text-indigo-500" /> Voting
                  Opens In:
                </p>
                <div className="flex justify-center gap-4">
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-bold text-indigo-600tabular-nums leading-none">
                      {timeLeft.days}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">
                      Days
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-bold text-indigo-600 tabular-nums leading-none">
                      {timeLeft.hours}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">
                      Hrs
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-bold text-indigo-600 tabular-nums leading-none">
                      {timeLeft.minutes}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">
                      Mins
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xl font-bold text-indigo-600 tabular-nums leading-none">
                      {timeLeft.seconds}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">
                      Secs
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                variants={itemVariants}
                className="md:hidden p-4 bg-green-50 rounded-xl border border-green-200 mt-2 text-center"
              >
                <p className="text-green-700 font-bold text-sm">
                  Voting is LIVE!
                </p>
              </motion.div>
            )}

            {/* Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap gap-3 mt-2"
            >
              <Link
                href="/auth/signup"
                onClick={handleClose}
                className="flex-1 group"
              >
                <Button
                  size="lg"
                  className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-900/20 transition-all group-hover:-translate-y-0.5"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Sign Up & Participate
                </Button>
              </Link>

              <Link
                href="/voting"
                onClick={handleClose}
                className="flex-1 group"
              >
                <Button
                  size="lg"
                  className="w-full h-12 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold shadow-lg shadow-teal-900/20 transition-all group-hover:-translate-y-0.5"
                >
                  <FaCheckCircle className="w-4 h-4 mr-2" />
                  {isVotingLive ? "Cast Your Vote Now" : "View Voting Panel"}
                </Button>
              </Link>

              <Link
                href="/competitions/architopia-2"
                onClick={handleClose}
                className="flex-1 sm:flex-none group"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-12 border-slate-200 text-slate-700 hover:text-indigo-700 hover:border-indigo-200 hover:bg-indigo-50 rounded-xl font-semibold transition-colors px-6"
                >
                  View Details
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
