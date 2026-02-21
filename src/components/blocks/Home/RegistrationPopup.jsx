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
  FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";
import {
  UserPlus,
  ChevronRight,
  Clock,
  CalendarDays,
  Sparkles,
  Rocket, // Swapped Vote for Rocket for the launch theme
} from "lucide-react";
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
  {
    href: "https://wa.me/+919839101119",
    icon: <FaWhatsapp />,
    label: "Support",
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
  const [isLaunched, setIsLaunched] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    // Target: Feb 28, 2026 00:00:00 IST (Architopia 2.0 Launch)
    const targetDate = new Date("2026-02-28T00:00:00+05:30");

    const calculateTimeLeft = () => {
      const total = targetDate.getTime() - new Date().getTime();
      if (total <= 0) {
        setIsLaunched(true);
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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 backdrop-blur-xl p-4">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl overflow-hidden grid md:grid-cols-12 border border-white/20 ring-1 ring-black/5"
      >
        {/* === LEFT COLUMN (Details & Context) === */}
        <div className="hidden md:flex md:col-span-5 flex-col justify-between p-8 bg-slate-950 text-white relative overflow-hidden group">
          {/* Background Effects */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>

          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              {/* Logo Area */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="w-32 mb-6 opacity-90 filter invert brightness-0"
              >
                <Image
                  src="/assets/ui/discoverarch.svg"
                  alt="DiscoverArch Logo"
                  width={128}
                  height={40}
                  className="w-full h-auto"
                />
              </motion.div>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md text-indigo-400 text-[11px] font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Status: Launching Soon
              </div>

              {/* --- Details --- */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-indigo-400" />
                  New Competitions
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  We are gearing up for our biggest launch yet with Architopia
                  2.0.
                </p>
                <div className="p-3 bg-white/5 rounded-lg border border-white/10 mt-4">
                  <p className="text-slate-300 text-xs font-medium mb-1">
                    Also Upcoming:
                  </p>
                  <p className="text-white text-sm font-semibold">
                    Student Project Awards Voting
                  </p>
                  <p className="text-slate-400 text-xs">Starts March 8th</p>
                </div>
              </motion.div>
            </div>

            {/* Socials */}
            <div className="flex flex-wrap gap-4 opacity-60 mt-8">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  className="hover:text-white hover:opacity-100 transition-all hover:scale-110"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN (Date, Timer, Action) === */}
        <div className="col-span-12 md:col-span-7 p-6 sm:p-10 relative flex flex-col justify-center bg-white">
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all hover:rotate-90 z-20"
          >
            <FaTimes />
          </button>

          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            className="max-w-lg mx-auto w-full"
          >
            {/* --- HEADER: Event Title --- */}
            <motion.div variants={itemVariants} className="mb-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
                Architopia 2.0
              </h2>

              {/* Date & Time Highlight */}
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-bold text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" />
                  <span>Feb 28, 2026</span>
                </div>
                <div className="hidden sm:block w-1 h-1 bg-indigo-300 rounded-full"></div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>12:00 AM IST</span>
                </div>
              </div>
            </motion.div>

            {/* Subtext */}
            <motion.div variants={itemVariants} className="mb-6">
              <p className="text-slate-600 font-medium leading-relaxed">
                Architopia 2.0 is arriving soon! <br />
                Additionally, please note that{" "}
                <span className="text-slate-900 font-bold">
                  Voting for Student Project Awards 2025
                </span>{" "}
                will begin shortly on{" "}
                <span className="text-amber-600 font-bold">March 8th</span>.
                Kindly{" "}
                <Link
                  href="/auth/signup"
                  className="text-slate-900 font-bold underline decoration-indigo-400 decoration-2 hover:text-indigo-600 transition-colors"
                  onClick={handleClose}
                >
                  SIGN UP
                </Link>{" "}
                now to be ready for both events!
              </p>
            </motion.div>

            {/* Timer */}
            {!isLaunched ? (
              <motion.div variants={itemVariants} className="mb-8">
                <div className="bg-slate-50 rounded-2xl p-1 border border-slate-100">
                  <div className="grid grid-cols-4 divide-x divide-slate-200/60">
                    <ModernTimerUnit value={timeLeft.days} label="DAYS" />
                    <ModernTimerUnit value={timeLeft.hours} label="HRS" />
                    <ModernTimerUnit value={timeLeft.minutes} label="MINS" />
                    <ModernTimerUnit
                      value={timeLeft.seconds}
                      label="SECS"
                      isLast
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-2 items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Architopia 2.0 Launch In
                  </span>
                </div>
              </motion.div>
            ) : (
              <div className="p-6 bg-green-50 border border-green-100 rounded-2xl mb-8 text-center">
                <span className="text-green-700 font-bold text-lg">
                  Architopia 2.0 is LIVE!
                </span>
              </div>
            )}

            <motion.div variants={itemVariants} className="mb-6">
              <a
                href="https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-between p-3.5 rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-white hover:border-green-300 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  {/* Icon Box */}
                  <div className="relative">
                    <div className="w-10 h-10 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg shadow-green-200">
                      <FaWhatsapp className="text-xl" />
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-green-700 uppercase tracking-widest flex items-center gap-1">
                      Don't Miss Updates <Sparkles size={8} />
                    </span>
                    <span className="text-sm font-bold text-slate-900 group-hover:text-green-700 transition-colors">
                      Join Community Channel
                    </span>
                  </div>
                </div>

                {/* Arrow Action */}
                <div className="pr-2 text-slate-300 group-hover:text-green-600 group-hover:translate-x-1 transition-all">
                  <FaArrowRight />
                </div>
              </a>
            </motion.div>

            {/* Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/auth/login"
                onClick={handleClose}
                className="flex-1 group"
              >
                <Button
                  size="lg"
                  className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-base shadow-xl shadow-slate-900/10 transition-all group-hover:-translate-y-0.5"
                >
                  <UserPlus className="w-5 h-5 mr-2 text-slate-400 group-hover:text-white transition-colors" />
                  Sign Up Now
                </Button>
              </Link>

              <Link
                href="/competitions/student-project-awards-2025"
                onClick={handleClose}
                className="sm:w-auto"
              >
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full h-12 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl font-medium"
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

// --- Helper Components ---
const ModernTimerUnit = ({ value, label, isLast }) => (
  <div className="flex flex-col items-center justify-center py-3 sm:py-4 relative group cursor-default hover:bg-white transition-colors rounded-xl">
    <span className="text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums leading-none tracking-tight">
      {value}
    </span>
    <span className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest group-hover:text-indigo-500 transition-colors">
      {label}
    </span>
  </div>
);
