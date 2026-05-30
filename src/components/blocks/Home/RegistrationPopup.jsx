"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
  FaHashtag,
  FaUsers,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronRight,
  ArrowUpRight,
  Trophy,
  Briefcase,
  Award,
  Sparkles,
  Users as UsersIcon,
  CheckCircle2,
  Calendar,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchSystemSettings } from "@/hooks/api";

// --- Animation Variants ---
const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", damping: 25, stiffness: 180 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    filter: "blur(5px)",
    transition: { ease: "easeInOut", duration: 0.3 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const slideUpItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", damping: 20 } },
};

const socialLinks = [
  { href: "https://instagram.com/discoverarch", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://www.facebook.com/discoverarch1", icon: <FaFacebookF />, label: "Facebook" },
  { href: "https://www.linkedin.com/company/discoverarch/", icon: <FaLinkedinIn />, label: "LinkedIn" },
  { href: "https://www.youtube.com/@discoverarch", icon: <FaYoutube />, label: "YouTube" },
  { href: "https://x.com/discoverarch", icon: <FaTwitter />, label: "X" },
  { href: "https://www.threads.com/@discoverarch", icon: <FaHashtag />, label: "Threads" },
];

export default function RegistrationPopup({ onClose }) {
  const router = useRouter();
  const [isRegOpen, setIsRegOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    const getSettings = async () => {
      try {
        const settings = await fetchSystemSettings();
        setIsRegOpen(settings.registrationOpen);
      } catch (error) {
        console.error("Failed to load settings in popup:", error);
      } finally {
        setLoading(false);
      }
    };
    
    getSettings();

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose();
  };

  const handlePrimaryAction = () => {
    handleClose();
    if (isRegOpen) {
      router.push("/register");
    } else {
      window.open("https://forms.gle/iY8gERkDnCmeuNW46", "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 sm:p-6 md:p-8">
      {/* Background click close */}
      <div className="absolute inset-0 cursor-default" onClick={handleClose} />

      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-5xl bg-white sm:rounded-[2.5rem] rounded-t-[2rem] shadow-2xl flex flex-col md:flex-row border border-slate-200/50 overflow-hidden max-h-[92dvh] md:max-h-[85vh] z-10"
      >
        {/* Close button (top right of entire modal) */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-all hover:rotate-90 z-50 border border-slate-200"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        {/* ─── LEFT COLUMN: Dark Cinematic Hero Panel (Hidden on Mobile) ─── */}
        <div className="hidden md:flex flex-col justify-between p-8 bg-slate-950 text-white relative overflow-hidden md:w-5/12 shrink-0 border-r border-slate-900">
          {/* Glowing accents */}
          <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-indigo-600/35 rounded-full blur-[90px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-amber-500/15 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150" />

          <div className="relative z-10 flex flex-col justify-between h-full space-y-12">
            {/* Logo */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-36 mb-6"
              >
                <img
                  src="/assets/ui/full_logo.png"
                  alt="DiscoverArch Logo"
                  className="w-full h-auto brightness-0 invert"
                />
              </motion.div>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md w-fit"
              >
                <span className="flex h-2 w-2 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isRegOpen ? "bg-emerald-400" : "bg-amber-400"}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isRegOpen ? "bg-emerald-500" : "bg-amber-500"}`}></span>
                </span>
                <span className="text-[10px] font-black tracking-widest uppercase text-white/90">
                  {isRegOpen ? "Registrations Open" : "Submissions Open"}
                </span>
              </motion.div>
            </div>

            {/* Middle Feature Area */}
            <div className="flex-1 flex flex-col justify-center space-y-4">
              <h3 className="text-3xl lg:text-4xl font-extrabold leading-[1.15] tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                Inspiring <br />
                Architectural <br />
                Rebellion.
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-[280px]">
                A playground for next-generation visionaries, pushing the envelope of design and spatial concepts.
              </p>
            </div>

            {/* Bottom Section: Socials & Stats */}
            <div className="space-y-6 pt-4 border-t border-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-7 h-7 rounded-full border border-slate-950 bg-slate-800 overflow-hidden shrink-0">
                      <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Arch${i}&backgroundColor=b6e3f4,c0aede`}
                        alt="User"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-indigo-300">
                  Join 2,500+ Architects
                </span>
              </div>

              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                    aria-label={link.label}
                  >
                    <span className="text-lg">{link.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ─── RIGHT COLUMN: Gorgeous Premium White content Panel ─── */}
        <div className="w-full md:w-7/12 flex flex-col bg-slate-50/50 overflow-y-auto max-h-[85vh] sm:max-h-[92dvh] md:max-h-full">
          {/* Mobile Top Header */}
          <div className="flex md:hidden items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100 bg-white shrink-0 sticky top-0 z-20">
            <img src="/assets/ui/full_logo.png" alt="DiscoverArch Logo" className="h-5 w-auto" />
            <button
              onClick={handleClose}
              className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 p-6 sm:p-10 flex flex-col justify-center">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-3">
                <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-black animate-spin" />
                <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase">Loading Competition Details...</p>
              </div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                className="space-y-6"
              >
                {/* 1. Results Banner */}
                <motion.div variants={slideUpItem}>
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-400 p-[1px] shadow-sm">
                    <div className="relative rounded-[15px] bg-gradient-to-r from-amber-50/90 via-white to-orange-50/90 px-4 py-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-md shadow-amber-300/30">
                        <Trophy size={14} className="animate-bounce" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-black text-amber-700 tracking-wider uppercase">
                          Results Out
                        </p>
                        <p className="text-xs font-bold text-slate-800 truncate">
                          Student Project Awards 2025
                        </p>
                      </div>
                      <Link
                        href="/featured/student-project-awards-2025"
                        onClick={handleClose}
                        className="inline-flex items-center gap-1 text-[11px] font-black text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        View <ArrowUpRight size={12} />
                      </Link>
                    </div>
                  </div>
                </motion.div>

                {/* 2. Heading Section */}
                <motion.div variants={slideUpItem} className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-700">
                    <Sparkles size={11} className="fill-indigo-700" />
                    <span className="text-[9px] font-extrabold uppercase tracking-widest leading-none">
                      {isRegOpen ? "Register Now" : "Submissions Active"}
                    </span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
                    ARCHITOPIA 2.0
                  </h2>
                  <p className="text-xs font-semibold text-slate-500 tracking-[0.2em] uppercase">
                    Dream Dwelling Competition
                  </p>
                </motion.div>

                {/* 3. Description text */}
                <motion.div variants={slideUpItem}>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium bg-white/70 p-4 rounded-xl border border-slate-100 shadow-sm">
                    {isRegOpen ? (
                      "Translate human emotions, habits, and dreams into architectural brilliance. Design a house for a personality of your choice (real or fictional) and compete with international designers."
                    ) : (
                      "Official registration is closed, and project submissions are currently being evaluated. Registered participants are required to submit their portfolios through the direct submission portal."
                    )}
                  </p>
                </motion.div>

                {/* 4. Highlight Grid */}
                <motion.div variants={slideUpItem} className="grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: <Trophy className="text-amber-500" size={16} />,
                      title: "₹20,000 Prize Pool",
                      desc: "For absolute winners",
                      bg: "bg-amber-50/50 border-amber-100",
                    },
                    {
                      icon: <Briefcase className="text-indigo-500" size={16} />,
                      title: "Top Internships",
                      desc: "Mentorship & careers",
                      bg: "bg-indigo-50/50 border-indigo-100",
                    },
                    {
                      icon: <Award className="text-teal-500" size={16} />,
                      title: "Certificates",
                      desc: "To all participants",
                      bg: "bg-teal-50/50 border-teal-100",
                    },
                    {
                      icon: <UsersIcon className="text-purple-500" size={16} />,
                      title: "Global Jury",
                      desc: "Elite architects",
                      bg: "bg-purple-50/50 border-purple-100",
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border bg-white shadow-sm hover:shadow-md transition-shadow`}
                    >
                      <div className="p-2 bg-slate-100 rounded-lg shrink-0 mt-0.5">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-800 leading-tight">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>

                {/* 5. Date and Info Row */}
                <motion.div
                  variants={slideUpItem}
                  className="flex flex-wrap gap-4 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-100 rounded-xl px-4 items-center justify-between"
                >
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-indigo-600" />
                    <span>Submission: <span className="font-bold text-slate-900">June 15, 2026</span></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers size={13} className="text-teal-600" />
                    <span>Eligibility: <span className="font-bold text-slate-900">Students & Architects</span></span>
                  </div>
                </motion.div>

                {/* 6. Buttons */}
                <motion.div
                  variants={slideUpItem}
                  className="flex flex-col sm:flex-row gap-3 pt-2"
                >
                  <Button
                    onClick={handlePrimaryAction}
                    className={`flex-1 h-12 rounded-full font-bold text-sm text-white shadow-lg transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 ${
                      isRegOpen
                        ? "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/25"
                        : "bg-amber-500 hover:bg-amber-600 shadow-amber-500/25"
                    }`}
                  >
                    <ArrowUpRight size={16} />
                    {isRegOpen ? "Register Now" : "Submit Your Entry"}
                  </Button>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <Link href="/competitions/architopia-2" onClick={handleClose} className="flex-1 sm:flex-initial">
                      <Button
                        variant="outline"
                        className="w-full sm:w-auto h-12 rounded-full text-xs font-bold text-slate-700 border-slate-200 hover:bg-slate-100 px-6"
                      >
                        View Details
                      </Button>
                    </Link>
                    <Link href="/competitions/get-certificate" onClick={handleClose} className="flex-1 sm:flex-initial">
                      <Button
                        variant="outline"
                        className="w-full sm:w-auto h-12 rounded-full text-xs font-bold text-slate-700 border-slate-200 hover:bg-slate-100 px-6"
                      >
                        Certificate
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}