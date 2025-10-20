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
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 25, delay: 0.1 },
  },
  exit: { opacity: 0, scale: 0.95, y: 30, transition: { duration: 0.2 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { ease: "easeOut" } },
};

// --- Diwali Elements (Refined Light Theme) ---
const DiyaElegantRefined = ({ className }) => (
  <motion.div
    className={`relative inline-block ${className}`}
    whileHover={{
      scale: 1.1,
      rotate: [0, -5, 5, -5, 0],
      transition: { duration: 0.4 },
    }}
  >
    <svg
      viewBox="0 0 100 100"
      className="w-10 h-10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 75 C 30 90, 70 90, 80 75 Q 50 100, 20 75 Z"
        fill="#FDB813" // Saffron/Marigold base
        filter="url(#subtle-glow-refined)" // Soft glow filter
      />
      <ellipse cx="50" cy="75" rx="30" ry="8" fill="#E8A317" />
      <motion.path
        d="M50 70 Q 55 50, 50 30 Q 45 50, 50 70 Z"
        fill="url(#flameGradientElegantRefined)"
        initial={{ scaleY: 0.8, opacity: 0.9 }}
        animate={{
          scaleY: [0.8, 1.1, 0.85, 1.15, 0.8],
          opacity: [0.9, 1, 0.95, 1, 0.9],
        }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
      />
      <defs>
        <linearGradient
          id="flameGradientElegantRefined"
          x1="50%"
          y1="0%"
          x2="50%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFFACD" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFA500" />
        </linearGradient>
        <filter
          id="subtle-glow-refined"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  </motion.div>
);

// Animated Sparkle element (even more subtle)
const SubtleSparkle = ({
  delay,
  top,
  left,
  size = "w-0.5 h-0.5",
  color = "bg-amber-400/80",
}) => (
  <motion.div
    className={`absolute ${size} ${color} rounded-full`}
    style={{ top, left }}
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
    transition={{
      duration: 1.8 + Math.random() * 0.5,
      repeat: Infinity,
      delay: delay,
      ease: "easeInOut",
    }}
  />
);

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
export default function RefinedDiwaliPopup({ onClose }) {
  const [isLive, setIsLive] = useState(true);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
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
    // ... (newsletter submit logic remains the same)
  };

  // Custom CSS Background Pattern
  const diwaliBackgroundStyle = {
    backgroundColor: "#FFFBF0", // Base cream color
    backgroundImage: `
          radial-gradient(circle at 10% 20%, rgba(253, 184, 19, 0.08) 0px, transparent 50%),
          radial-gradient(circle at 80% 30%, rgba(255, 165, 0, 0.06) 0px, transparent 40%),
          radial-gradient(circle at 30% 80%, rgba(249, 115, 22, 0.07) 0px, transparent 50%),
          radial-gradient(circle at 90% 90%, rgba(253, 184, 19, 0.05) 0px, transparent 35%)
      `,
    backgroundSize: `80px 80px, 100px 100px, 90px 90px, 70px 70px`, // Vary sizes
    backgroundPosition: `0px 0px, 20px 30px, 50px 60px, 10px 80px`, // Vary positions
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-4xl rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-5 border border-amber-200/60"
        style={diwaliBackgroundStyle} // Apply the custom background style here
      >
        {/* === LEFT COLUMN (Desktop Only) === */}
        <div className="hidden md:col-span-2 md:flex flex-col justify-between p-10 bg-gradient-to-br from-amber-50/50 via-orange-50/50 to-red-50/50 text-amber-950 relative overflow-hidden backdrop-blur-[2px]">
          {/* Decorative Elements */}
          <DiyaElegantRefined className="absolute top-6 left-6 opacity-90 w-12 h-12 rotate-[-10deg]" />
          <DiyaElegantRefined className="absolute bottom-6 right-6 opacity-90 w-12 h-12 rotate-[15deg]" />
          {/* More Subtle Sparkles */}
          <SubtleSparkle delay={0.2} top="20%" left="85%" size="w-1 h-1" />
          <SubtleSparkle delay={0.7} top="75%" left="10%" />
          <SubtleSparkle delay={1.1} top="50%" left="90%" size="w-1 h-1" />
          <SubtleSparkle delay={1.5} top="90%" left="55%" />
          <SubtleSparkle delay={1.8} top="5%" left="20%" size="w-1 h-1" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="z-10"
          >
            <DiyaElegantRefined className="mb-6 w-16 h-16" />
            <h3
              className="text-4xl font-bold leading-snug text-amber-800"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Happy Diwali!
            </h3>
            <p className="text-amber-700/90 mt-3 text-base leading-relaxed">
              Wishing you a bright festival filled with creativity and
              inspiration from the DiscoverArch team.
            </p>
            <p className="text-amber-700/80 mt-2 text-base">
              The{" "}
              <span className="font-semibold text-amber-900">
                Student Project Awards 2025
              </span>{" "}
              registrations are now live!
            </p>
          </motion.div>
          <div className="z-10">
            <p className="text-sm text-amber-700/80 mb-3">Follow us:</p>
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ y: -3, scale: 1.1, color: "#b45309" }} // Darker amber on hover
                  className="text-amber-700/80 hover:text-amber-900 text-xl transition-colors"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN (Full width on mobile, 3/5 on desktop) === */}
        <div className="col-span-5 md:col-span-3 p-6 sm:p-10 relative flex flex-col justify-center bg-white/90 backdrop-blur-sm">
          {/* Even More Subtle Sparkles in the background */}
          <SubtleSparkle
            delay={0.1}
            top="10%"
            left="90%"
            size="w-1 h-1"
            color="bg-orange-400/70"
          />
          <SubtleSparkle
            delay={0.4}
            top="80%"
            left="20%"
            color="bg-red-400/60"
          />
          <SubtleSparkle delay={0.9} top="50%" left="5%" size="w-1 h-1" />
          <SubtleSparkle
            delay={1.3}
            top="95%"
            left="80%"
            color="bg-yellow-400/80"
          />

          <button
            onClick={handleClose}
            className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center bg-amber-100/70 hover:bg-amber-200/90 rounded-full text-amber-800 z-20 transition-colors shadow-sm"
          >
            <FaTimes />
          </button>

          {/* Mobile Header */}
          <div className="md:hidden flex items-center gap-4 mb-6 relative z-10">
            <DiyaElegantRefined className="w-14 h-14 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-amber-800">
                Happy Diwali!
              </h2>
              <p className="text-sm text-amber-700">
                Student Project Awards Live!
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
              className="flex flex-col justify-center text-center relative z-10" // Content above background sparkles
            >
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center justify-center gap-2 bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full mb-5 self-center border border-green-300 shadow-sm"
              >
                🎉 REGISTRATIONS ARE LIVE!
              </motion.div>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl font-extrabold text-amber-950"
              >
                Let Your Talent Shine Bright!
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-base text-amber-800/90 mt-3 mb-8 max-w-sm mx-auto"
              >
                Celebrate Diwali by entering the Student Project Awards 2025. A
                perfect opportunity to showcase your bright ideas!
              </motion.p>
              <motion.div variants={fadeInUp} className="space-y-3">
                <Link href="/register" onClick={handleClose}>
                  <Button
                    size="lg"
                    className="w-full h-12 text-base font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white group shadow-lg hover:shadow-orange-400/50 transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    Register Now{" "}
                    <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/competitions/student-project-awards-2025" passHref>
                  <Button
                    onClick={handleClose}
                    variant="link"
                    className="w-full p-0 h-auto text-amber-700 hover:text-orange-800 group"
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
