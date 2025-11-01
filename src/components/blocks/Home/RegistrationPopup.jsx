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

// --- Main Component ---
export default function LaunchPopup({ onClose }) {
  // isLive is now initialized to true and is constant since we removed the countdown
  const [isLive, setIsLive] = useState(true);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Lock body scroll on mount
    document.body.style.overflow = "hidden";
    // Unlock body scroll on unmount
    return () => {
      document.body.style.overflow = "auto";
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
