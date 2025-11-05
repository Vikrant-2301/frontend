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
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  // isLive is now initialized to true and is constant since we removed the countdown
  const [isLive, setIsLive] = useState(true);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- NEW: Countdown State ---
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [isEarlyBirdOver, setIsEarlyBirdOver] = useState(false);

  useEffect(() => {
    // Lock body scroll on mount
    document.body.style.overflow = "hidden";

    // --- NEW: Countdown Timer Logic ---
    const targetDate = new Date("2025-11-15T23:59:00+05:30"); // Nov 15, 2025, 11:59 PM IST

    const calculateTimeLeft = () => {
      const total = targetDate.getTime() - new Date().getTime();

      if (total <= 0) {
        setIsEarlyBirdOver(true);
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

    // Run once immediately
    calculateTimeLeft();

    // Run every second
    const interval = setInterval(calculateTimeLeft, 1000);

    // Unlock body scroll and clear interval on unmount
    return () => {
      document.body.style.overflow = "auto";
      clearInterval(interval);
    };
  }, []);

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose();
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    try {
      // NOTE: This form is now hidden in the JSX, but the submit logic is kept.
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      toast.success("You're subscribed! We’ll notify you at launch.");
      setEmail("");
    } catch (err) {
      toast.error("Subscription failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-5"
      >
        {/* === LEFT COLUMN (Desktop Only) === */}
        <div className="hidden md:col-span-2 md:flex flex-col justify-between p-10 bg-gradient-to-b from-slate-900 to-blue-950 text-white">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-20 h-20 mb-8 filter invert brightness-0">
              <Image
                src="/assets/competitions/student-project-awards/Asset 7.svg"
                alt="Logo"
                width={80}
                height={80}
              />
            </div>
            <h3 className="text-4xl font-bold leading-snug">
              Registrations Are Open
            </h3>
            <p className="text-slate-300 mt-3 text-base">
              The{" "}
              <span className="font-semibold">Student Project Awards 2025</span>{" "}
              is now accepting registrations.
            </p>
            <br />
          </motion.div>
          <div>
            <p className="text-sm text-slate-400 mb-3">Follow for updates:</p>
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

        {/* === RIGHT COLUMN (Full width on mobile, 3/5 on desktop) === */}
        <div className="col-span-5 md:col-span-3 p-6 sm:p-10 relative flex flex-col justify-center">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500"
          >
            <FaTimes />
          </button>

          {/* Mobile Header - Content updated and text sizes optimized for small screens */}
          <div className="md:hidden flex items-center gap-4 mb-6">
            <div className="w-16 h-16 p-3 bg-gradient-to-b from-slate-900 to-blue-950 rounded-xl flex-shrink-0">
              <div className="w-full h-full filter invert brightness-0">
                <Image
                  src="/assets/competitions/student-project-awards/Asset 7.svg"
                  alt="Logo"
                  width={48}
                  height={48}
                />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Registrations Are Open
              </h2>
              <p className="text-sm text-slate-600">
                Student Project Awards 2025
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* --- REGISTRATIONS LIVE VIEW --- */}
            <motion.div
              key="live-view"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="flex flex-col justify-center text-center"
            >
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center justify-center gap-2 bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full mb-5 self-center"
              >
                🎉 REGISTRATIONS ARE LIVE!
              </motion.div>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              >
                The Competition is On!
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-base text-slate-600 mt-3 mb-8 max-w-sm mx-auto"
              >
                Register now to showcase your talent and compete for the top
                prize. Good luck!
              </motion.p>

              {/* --- NEW: COUNTDOWN TIMER UI --- */}
              {!isEarlyBirdOver && (
                <motion.div variants={fadeInUp} className="mb-6">
                  <p className="text-sm font-medium text-slate-600 mb-3">
                    Early Registration Ends In:
                  </p>
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    <CountdownUnit value={timeLeft.days} label="Days" />
                    <CountdownSeparator />
                    <CountdownUnit value={timeLeft.hours} label="Hours" />
                    <CountdownSeparator />
                    <CountdownUnit value={timeLeft.minutes} label="Minutes" />
                    <CountdownSeparator />
                    <CountdownUnit value={timeLeft.seconds} label="Seconds" />
                  </div>
                </motion.div>
              )}
              {/* --- END: COUNTDOWN TIMER UI --- */}

              <motion.div variants={fadeInUp} className="space-y-3">
                <Link href="/register" onClick={handleClose}>
                  <Button
                    size="lg"
                    className="w-full h-12 text-base font-bold bg-green-600 hover:bg-green-700 text-white group"
                  >
                    Register Now{" "}
                    <FaArrowRight className="ml-2 transition-transform group-hover:translatex-1" />
                  </Button>
                </Link>
                <Link href="/competitions/student-project-awards-2025" passHref>
                  <Button
                    onClick={handleClose}
                    variant="link"
                    className="w-full p-0 h-auto text-blue-600 group"
                  >
                    Learn More about the Competition{" "}
                    <FaArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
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

// --- NEW: Helper Components for Countdown ---
const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-slate-100 rounded-lg">
    <span className="text-2xl sm:text-3xl font-bold text-slate-900">
      {value}
    </span>
    <span className="text-xs font-medium text-slate-500 uppercase">
      {label}
    </span>
  </div>
);

const CountdownSeparator = () => (
  <span className="text-2xl font-bold text-slate-400">:</span>
);
