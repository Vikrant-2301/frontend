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
  FaGift,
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

// --- Countdown Unit ---
const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col items-center text-center w-16 sm:w-20">
    <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
      {String(value).padStart(2, "0")}
    </div>
    <div className="text-xs font-semibold text-slate-500 uppercase mt-1 tracking-wider">
      {label}
    </div>
  </div>
);

// --- Main Component ---
export default function LaunchPopup({ onClose }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isLive, setIsLive] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasMounted, setHasMounted] = useState(false); // FIX: Added mounted state
  const targetDate = new Date("2025-10-12T15:00:00+05:30");

  useEffect(() => {
    setHasMounted(true); // FIX: Set to true once mounted on the client

    document.body.style.overflow = "hidden";
    const timer = setInterval(() => {
      const diff = +targetDate - +new Date();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
        setIsLive(false);
      } else {
        setTimeLeft(null);
        setIsLive(true);
        clearInterval(timer);
      }
    }, 1000);
    return () => {
      document.body.style.overflow = "auto";
      clearInterval(timer);
    };
  }, []); // targetDate is constant, so empty array is fine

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

  // FIX: Prevent rendering on server and during initial client hydration
  if (!hasMounted) {
    return null;
  }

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
              The Wait is Almost Over
            </h3>
            <p className="text-slate-300 mt-3 text-base">
              The{" "}
              <span className="font-semibold">Student Project Awards 2025</span>{" "}
              is about to go live.
            </p>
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

          {/* Mobile Header */}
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
                The Wait is Almost Over
              </h2>
              <p className="text-sm text-slate-600">
                Student Project Awards 2025
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isLive ? (
              // --- REGISTRATIONS LIVE VIEW ---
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
                <motion.div variants={fadeInUp} className="space-y-3">
                  <Link href="/register" onClick={handleClose}>
                    <Button
                      size="lg"
                      className="w-full h-12 text-base font-bold bg-green-600 hover:bg-green-700 text-white group"
                    >
                      Register Now{" "}
                      <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link
                    href="/competitions/student-project-awards-2025"
                    passHref
                  >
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
            ) : (
              // --- COUNTDOWN VIEW ---
              <motion.div
                key="countdown-view"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <motion.div variants={fadeInUp}>
                  <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
                    🚀 COMPETITION LAUNCHING SOON
                  </div>
                </motion.div>
                <motion.h2
                  variants={fadeInUp}
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900"
                >
                  Get Ready to Showcase Your Vision
                </motion.h2>

                <motion.div variants={fadeInUp} className="my-8">
                  {timeLeft && (
                    <div className="flex gap-2 sm:gap-5 items-center justify-start">
                      <CountdownUnit value={timeLeft.days} label="Days" />
                      <CountdownUnit value={timeLeft.hours} label="Hours" />
                      <CountdownUnit value={timeLeft.minutes} label="Minutes" />
                      <CountdownUnit value={timeLeft.seconds} label="Seconds" />
                    </div>
                  )}
                </motion.div>

                <motion.div
                  variants={fadeInUp}
                  className="border-t border-slate-200 pt-5"
                >
                  <div className="flex items-start gap-3 text-slate-700 text-sm bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                    <FaGift className="text-yellow-500 h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="font-semibold">Early Bird Offer:</span>{" "}
                      First 10 registrations get a special discount. Check our
                      socials for more info!
                    </span>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="mt-6">
                  <label className="text-sm font-semibold text-slate-800">
                    Get a Launch Reminder
                  </label>
                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="flex items-center gap-2 mt-2"
                  >
                    <Input
                      type="email"
                      placeholder="Enter your email..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-11"
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-11 bg-slate-900 hover:bg-black w-16 flex-shrink-0"
                    >
                      {isSubmitting ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <FaArrowRight />
                      )}
                    </Button>
                  </form>
                </motion.div>

                <motion.div variants={fadeInUp} className="mt-4 text-center">
                  <Link
                    href="/competitions/student-project-awards-2025"
                    passHref
                  >
                    <Button
                      onClick={handleClose}
                      variant="link"
                      className="p-0 h-auto text-blue-600 group"
                    >
                      Learn More about the Competition{" "}
                      <FaArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
