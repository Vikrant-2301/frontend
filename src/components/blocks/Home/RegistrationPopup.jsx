"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaTimes,
  FaArrowRight,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { Sparkles, PartyPopper } from "lucide-react"; // Added festive icons
import { Button } from "@/components/ui/button";

// --- Animation Variants ---
const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 25 },
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.25 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { ease: "easeOut" } },
};

// --- Data ---
const socialLinks = [
  {
    href: "https://instagram.com/discoverarch",
    icon: <FaInstagram />,
    label: "Instagram",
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
];

// --- Helper: Format time unit ---
const formatTimeUnit = (value) => String(value).padStart(2, "0");

// --- Main Component ---
export default function LaunchPopup({ onClose }) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- Countdown State ---
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [isOfferOver, setIsOfferOver] = useState(false);

  useEffect(() => {
    // Lock body scroll on mount
    document.body.style.overflow = "hidden";

    // --- UPDATED: New Year Deadline (Jan 15, 2026) ---
    const targetDate = new Date("2026-01-15T23:59:00+05:30");

    const calculateTimeLeft = () => {
      const total = targetDate.getTime() - new Date().getTime();

      if (total <= 0) {
        setIsOfferOver(true);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const seconds = Math.floor((total / 1000) % 60);
      const minutes = Math.floor((total / 1000 / 60) % 60);
      const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
      const days = Math.floor(total / (1000 * 60 * 60 * 24));

      setTimeLeft({
        days: formatTimeUnit(days),
        hours: formatTimeUnit(hours),
        minutes: formatTimeUnit(minutes),
        seconds: formatTimeUnit(seconds),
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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        // Main Container Style
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-5"
      >
        {/* === LEFT COLUMN (Desktop Only - Blue/Slate Theme) === */}
        <div className="hidden md:col-span-2 md:flex flex-col justify-between p-10 bg-gradient-to-b from-slate-900 to-blue-950 text-white relative overflow-hidden">
          {/* Ambient Light Effect */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="z-10"
          >
            <div className="w-16 h-16 mb-8 filter invert brightness-0 opacity-90">
              <Image
                src="/assets/competitions/student-project-awards/Asset 7.svg"
                alt="Logo"
                width={64}
                height={64}
              />
            </div>
            <h3 className="text-3xl font-bold leading-tight">
              Happy New Year, <br />
              <span className="text-blue-300">2026! 🥂</span>
            </h3>
            <p className="text-slate-300 mt-4 text-sm leading-relaxed">
              New Year, New Wins. The{" "}
              <span className="font-semibold text-white">
                Student Project Awards
              </span>{" "}
              is accepting final entries.
            </p>
            <br />
          </motion.div>

          <div className="z-10">
            <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-3">
              Follow us:
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="text-slate-300 hover:text-white text-xl"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN (Content) === */}
        <div className="col-span-5 md:col-span-3 p-6 sm:p-10 relative flex flex-col justify-center">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 h-8 w-8 flex items-center justify-center bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-700 transition-colors"
          >
            <FaTimes />
          </button>

          {/* Mobile Header */}
          <div className="md:hidden flex items-center gap-4 mb-6">
            <div className="w-14 h-14 p-2.5 bg-gradient-to-b from-slate-900 to-blue-950 rounded-xl flex-shrink-0">
              <div className="w-full h-full filter invert brightness-0">
                <Image
                  src="/assets/competitions/student-project-awards/Asset 7.svg"
                  alt="Logo"
                  width={40}
                  height={40}
                />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Welcome 2026 🎉
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Last Chance to Register
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key="live-view"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="flex flex-col justify-center text-center"
            >
              {/* Badge */}
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center justify-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-bold px-3 py-1.5 rounded-full mb-4 self-center uppercase tracking-wide"
              >
                <PartyPopper className="w-3.5 h-3.5" /> New Year Special
              </motion.div>

              {/* Title */}
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight"
              >
                Last Chance!
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="text-sm text-slate-600 mt-3 mb-8 max-w-sm mx-auto leading-relaxed"
              >
                Don't miss out. Secure your spot before the portal closes for
                the 2026 season.
              </motion.p>

              {/* --- COUNTDOWN TIMER --- */}
              {!isOfferOver && (
                <motion.div variants={fadeInUp} className="mb-8">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Closes Jan 15:
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    <CountdownUnit value={timeLeft.days} label="Days" />
                    <CountdownSeparator />
                    <CountdownUnit value={timeLeft.hours} label="Hours" />
                    <CountdownSeparator />
                    <CountdownUnit value={timeLeft.minutes} label="Mins" />
                    <CountdownSeparator />
                    <CountdownUnit value={timeLeft.seconds} label="Secs" />
                  </div>
                </motion.div>
              )}

              {/* --- BUTTONS --- */}
              <motion.div variants={fadeInUp} className="space-y-3">
                <Link href="/register" onClick={handleClose}>
                  <Button
                    size="lg"
                    className="w-full h-12 text-base font-bold bg-slate-900 hover:bg-blue-900 text-white group shadow-lg shadow-blue-900/10 transition-all hover:scale-[1.02]"
                  >
                    Register Now
                    <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/competitions/student-project-awards-2025" passHref>
                  <Button
                    onClick={handleClose}
                    variant="link"
                    className="w-full p-0 h-auto text-slate-500 hover:text-blue-700 text-sm font-medium transition-colors"
                  >
                    View Competition Details
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

// --- Helper Components for Countdown ---
const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-slate-50 border border-slate-100 rounded-xl shadow-sm">
    <span className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
      {value}
    </span>
    <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
      {label}
    </span>
  </div>
);

const CountdownSeparator = () => (
  <span className="text-xl font-bold text-slate-300 pb-4">:</span>
);
