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
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ChevronRight,
  Clock,
  CalendarDays,
  Globe2,
  Sparkles,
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

export default function ExtendedDeadlinePopup({ onClose }) {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [isOfferOver, setIsOfferOver] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    // Target: Jan 25, 2026 23:59:59 IST (UTC+5:30)
    const targetDate = new Date("2026-01-25T23:59:59+05:30");

    const calculateTimeLeft = () => {
      const total = targetDate.getTime() - new Date().getTime();
      if (total <= 0) {
        setIsOfferOver(true);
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
        // Reduced padding from p-12 to p-8 for a more compact height
        className="relative w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl overflow-hidden grid md:grid-cols-12 border border-white/20 ring-1 ring-black/5"
      >
        {/* === LEFT COLUMN (Competition Details) === */}
        {/* Reduced padding from p-12 to p-8 */}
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
                // Reduced margin-bottom
                className="w-16 h-16 mb-6 opacity-90 filter invert brightness-0"
              >
                <Image
                  src="/assets/competitions/student-project-awards/Asset 7.svg"
                  alt="Logo"
                  width={64}
                  height={64}
                />
              </motion.div>

              {/* Status Badge */}
              {/* Reduced margin-bottom */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md text-emerald-400 text-[11px] font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Status: Accepting Submissions
              </div>

              {/* --- NEW: Competition Details --- */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {/* Reduced margin-bottom */}
                <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                  <Globe2 className="w-5 h-5 text-indigo-400" />
                  Global Excellence
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  The Student Project Awards is an international platform
                  celebrating the academic brilliance of architecture students.
                </p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Showcase your thesis or design projects to a distinguished
                  jury and gain recognition on a global stage.
                </p>
              </motion.div>
            </div>

            {/* Socials */}
            <div className="flex flex-wrap gap-4 opacity-60">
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
        {/* Reduced padding from p-8 sm:p-14 to p-6 sm:p-10 */}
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
            {/* --- NEW HEADER: Competition Name & Date --- */}
            {/* Reduced margin-bottom */}
            <motion.div variants={itemVariants} className="mb-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
                Student Project Awards 2025
              </h2>

              {/* Date & Time Highlight */}
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-bold text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" />
                  <span>Jan 25, 2026</span>
                </div>
                <div className="hidden sm:block w-1 h-1 bg-indigo-300 rounded-full"></div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>11:59 PM IST</span>
                </div>
              </div>
            </motion.div>

            {/* Subtext */}
            {/* Reduced margin-bottom */}
            <motion.div variants={itemVariants} className="mb-6">
              <p className="text-slate-600 font-medium leading-relaxed">
                The submission portal has been officially extended. Ensure your
                project files are uploaded to your dashboard before the timer
                hits zero.
              </p>
            </motion.div>

            {/* Timer */}
            {!isOfferOver ? (
              // Reduced margin-bottom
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
                  <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Time Remaining
                  </span>
                </div>
              </motion.div>
            ) : (
              // Reduced margin-bottom
              <div className="p-6 bg-slate-100 rounded-2xl mb-8 text-center">
                <span className="text-slate-500 font-semibold">
                  Submissions Closed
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
                    <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border-2 border-white"></span>
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold text-green-700 uppercase tracking-widest flex items-center gap-1">
                      Important Update <Sparkles size={8} />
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
                href="/dashboard"
                onClick={handleClose}
                className="flex-1 group"
              >
                <Button
                  size="lg"
                  // Reduced height from h-14 to h-12
                  className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-base shadow-xl shadow-slate-900/10 transition-all group-hover:-translate-y-0.5"
                >
                  <LayoutDashboard className="w-5 h-5 mr-2 text-slate-400 group-hover:text-white transition-colors" />
                  Go to Dashboard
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
                  // Reduced height from h-14 to h-12
                  className="w-full h-12 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl font-medium"
                >
                  Competition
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
  // Reduced vertical padding from py-4 sm:py-5 to py-3 sm:py-4
  <div className="flex flex-col items-center justify-center py-3 sm:py-4 relative group cursor-default hover:bg-white transition-colors rounded-xl">
    <span className="text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums leading-none tracking-tight">
      {value}
    </span>
    <span className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest group-hover:text-indigo-500 transition-colors">
      {label}
    </span>
  </div>
);
