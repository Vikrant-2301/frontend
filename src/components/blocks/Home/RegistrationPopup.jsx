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
import { Snowflake, Gift } from "lucide-react";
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

const formatTimeUnit = (value) => String(value).padStart(2, "0");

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
    document.body.style.overflow = "hidden";

    // UPDATED: Set target to December 30th
    const targetDate = new Date("2025-12-30T23:59:00+05:30");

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

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    try {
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
    <div className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-5 border-4 border-red-900/10"
      >
        {/* === LEFT COLUMN (Same as before) === */}
        <div className="hidden md:col-span-2 md:flex flex-col justify-between p-10 bg-gradient-to-b from-red-900 via-red-800 to-red-950 text-white relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <Snowflake className="absolute top-10 left-10 w-24 h-24" />
            <Snowflake className="absolute bottom-20 right-10 w-16 h-16" />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="z-10"
          >
            <div className="relative w-20 h-20 mb-8">
              <div className="w-full h-full filter invert brightness-0">
                <Image
                  src="/assets/competitions/student-project-awards/Asset 7.svg"
                  alt="Logo"
                  width={80}
                  height={80}
                />
              </div>
            </div>

            <h3 className="text-4xl font-bold leading-snug">
              Ho Ho Ho! <br /> Registrations Open 🎄
            </h3>
            <p className="text-red-100 mt-3 text-base">
              The{" "}
              <span className="font-semibold text-white">
                Student Project Awards 2025
              </span>{" "}
              is accepting entries this holiday season.
            </p>
            <br />
          </motion.div>

          <div className="z-10">
            <p className="text-sm text-red-200 mb-3">
              Follow for holiday updates:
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
                  className="text-red-200 hover:text-white text-xl"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN (More Compact) === */}
        <div className="col-span-5 md:col-span-3 p-6 sm:p-8 relative flex flex-col justify-center bg-white">
          <div className="absolute inset-0 opacity-40 pointer-events-none mix-blend-multiply"></div>

          <button
            onClick={handleClose}
            className="absolute top-3 right-3 h-8 w-8 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors z-20"
          >
            <FaTimes />
          </button>

          {/* Mobile Header (Shown only on small screens) */}
          <div className="md:hidden flex items-center gap-3 mb-4 relative z-10">
            <div className="w-12 h-12 p-2.5 bg-gradient-to-b from-red-900 to-red-950 rounded-xl flex-shrink-0 relative">
              <div className="w-full h-full filter invert brightness-0">
                <Image
                  src="/assets/competitions/student-project-awards/Asset 7.svg"
                  alt="Logo"
                  width={32}
                  height={32}
                />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Registrations Open 🎄
              </h2>
              <p className="text-xs text-slate-600">Holiday Special</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key="live-view"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="flex flex-col justify-center text-center relative z-10"
            >
              {/* Badge - Reduced Margin */}
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center justify-center gap-2 bg-red-50/90 backdrop-blur-sm text-red-600 text-xs font-bold px-3 py-1.5 rounded-full mb-4 self-center border border-red-100 shadow-sm"
              >
                <Gift className="w-3.5 h-3.5" /> UNWRAP YOUR POTENTIAL
              </motion.div>

              {/* Title - Reduced Size */}
              <motion.h2
                variants={fadeInUp}
                className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight"
              >
                The Competition is On!
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="text-sm text-slate-600 mt-2 mb-6 max-w-xs mx-auto leading-relaxed"
              >
                Register now to showcase your architectural talent.
                <span className="block font-medium text-red-600 mt-1">
                  Standard Registrations close Dec 30!
                </span>
              </motion.p>

              {/* --- COUNTDOWN (Fixed Lines) --- */}
              {!isOfferOver && (
                <motion.div variants={fadeInUp} className="mb-6 relative">
                  <p className="text-[10px] font-bold text-slate-400 mb-1 tracking-widest uppercase">
                    Offer Ends In
                  </p>

                  {/* Container for Ornaments */}
                  <div className="flex items-start justify-center gap-3 sm:gap-4 pt-4">
                    <CountdownOrnament value={timeLeft.days} label="Days" />
                    <CountdownOrnament value={timeLeft.hours} label="Hours" />
                    <CountdownOrnament value={timeLeft.minutes} label="Mins" />
                    <CountdownOrnament value={timeLeft.seconds} label="Secs" />
                  </div>
                </motion.div>
              )}

              {/* --- BUTTONS --- */}
              <motion.div variants={fadeInUp} className="space-y-3">
                <Link href="/register" onClick={handleClose}>
                  <Button
                    size="lg"
                    // Reduced Height to h-12
                    className="w-full h-12 text-base font-bold text-white relative overflow-hidden group shadow-lg shadow-red-600/30 transition-all hover:shadow-red-600/50 hover:scale-[1.01]"
                    style={{
                      background:
                        "linear-gradient(to bottom, #ef4444, #b91c1c)",
                      borderTop: "1px solid rgba(255,255,255,0.3)",
                    }}
                  >
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 pointer-events-none"></div>
                    <span className="relative z-10 flex items-center">
                      Register Now
                      <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Button>
                </Link>

                <Link href="/competitions/student-project-awards-2025" passHref>
                  <Button
                    onClick={handleClose}
                    variant="link"
                    className="w-full p-0 h-auto text-slate-500 hover:text-red-700 text-sm font-medium transition-colors"
                  >
                    Learn More about the Competition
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

// --- ORNAMENT COMPONENT ---
const CountdownOrnament = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-white to-slate-100 border border-slate-200 shadow-md flex items-center justify-center relative z-10">
      <div className="absolute top-2 left-3 w-4 h-2 bg-white rounded-full opacity-60"></div>
      <span className="text-xl sm:text-2xl font-black text-red-700 tabular-nums">
        {value}
      </span>
    </div>
    <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-2">
      {label}
    </span>
  </div>
);
