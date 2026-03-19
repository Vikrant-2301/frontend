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
  FaBriefcase,
  FaCertificate,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { UserPlus, ChevronRight, Rocket, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- Animation Variants ---
const modalVariants = {
  hidden: { opacity: 0, y: "100vh" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 30, stiffness: 200 },
  },
  exit: { opacity: 0, y: "100vh", transition: { ease: "easeInOut", duration: 0.3 } },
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
  { href: "https://instagram.com/discoverarch", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://www.facebook.com/discoverarch1", icon: <FaFacebookF />, label: "Facebook" },
  { href: "https://www.linkedin.com/company/discoverarch/", icon: <FaLinkedinIn />, label: "LinkedIn" },
  { href: "https://www.youtube.com/@discoverarch", icon: <FaYoutube />, label: "YouTube" },
  { href: "https://x.com/discoverarch", icon: <FaTwitter />, label: "X (Twitter)" },
  { href: "https://www.threads.com/@discoverarch", icon: <FaHashtag />, label: "Threads" },
  { href: "https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K", icon: <FaUsers />, label: "Community" },
];

const formatTimeUnit = (value) => String(value).padStart(2, "0");

export default function RegistrationPopup({ onClose }) {
  const [timeLeft, setTimeLeft] = useState({ days: "00", hours: "00", minutes: "00", seconds: "00" });
  const [isVotingLive, setIsVotingLive] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const targetDate = new Date("2026-03-18T23:10:00+05:30");

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;
      if (difference <= 0) {
        setIsVotingLive(false);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }
      setIsVotingLive(true);
      setTimeLeft({
        days: formatTimeUnit(Math.floor(difference / (1000 * 60 * 60 * 24))),
        hours: formatTimeUnit(Math.floor((difference / (1000 * 60 * 60)) % 24)),
        minutes: formatTimeUnit(Math.floor((difference / 1000 / 60) % 60)),
        seconds: formatTimeUnit(Math.floor((difference / 1000) % 60)),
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
    /* On mobile: slides up from bottom as a sheet. On sm+: centered modal. */
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xl p-0 sm:p-6 md:p-8">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-5xl bg-white sm:rounded-3xl rounded-t-3xl shadow-2xl flex flex-col md:flex-row border border-white/20 ring-1 ring-black/5 overflow-hidden max-h-[92dvh] md:max-h-[88vh]"
      >

        {/* ─── LEFT COLUMN: Only visible on md+ ─── */}
        <div className="hidden md:flex flex-col justify-between p-6 xl:p-8 bg-slate-950 text-white relative overflow-hidden group md:w-5/12 shrink-0">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />

          <div className="relative z-10 flex flex-col justify-between h-full">
            {/* Logo */}
            <div>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="w-40 mb-8">
                <img src="/assets/ui/full_logo.png" alt="DiscoverArch Logo" className="w-full h-auto brightness-0 invert" />
              </motion.div>

              {/* YouTube jury card */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <div className="group/card relative flex flex-col bg-slate-900/50 border border-slate-700/50 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-black p-2">
                    <a href="https://youtube.com/live/LM4p8NeNr4c?feature=share" target="_blank" rel="noreferrer" className="block relative w-full h-full rounded-xl overflow-hidden shadow-inner border border-slate-700/50">
                      <img
                        src="https://img.youtube.com/vi/LM4p8NeNr4c/maxresdefault.jpg"
                        alt="Student Project Awards 2025 Live Jury"
                        className="w-full h-full object-cover opacity-80 group-hover/card:opacity-100 group-hover/card:scale-105 transition-all duration-700"
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://img.youtube.com/vi/LM4p8NeNr4c/hqdefault.jpg"; }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center z-10 group-hover/card:scale-110 transition-transform duration-300">
                        <div className="w-12 h-12 bg-red-600/90 backdrop-blur-sm rounded-full flex items-center justify-center pl-1.5 shadow-[0_4px_14px_rgba(220,38,38,0.5)]">
                          <FaYoutube className="text-white text-2xl" />
                        </div>
                      </div>
                      <div className="absolute top-2 left-2 bg-red-600/90 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1.5 border border-red-500/50">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                        </span>
                        <span className="text-[10px] font-bold text-white tracking-widest">LIVE JURY</span>
                      </div>
                    </a>
                  </div>
                  <div className="p-4 flex flex-col gap-3 border-t border-slate-700/50 bg-slate-800/40">
                    <div>
                      <h4 className="text-white font-bold text-sm tracking-wide">Student Project Awards 2025</h4>
                      <div className="flex items-center gap-2 mt-1 text-slate-400 text-xs">
                        <CalendarDays className="w-4 h-4 text-red-400" />
                        <span>22nd March • 10:00 AM <strong className="text-red-400 ml-0.5">IST</strong></span>
                      </div>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700/50 text-xs text-slate-300 leading-relaxed">
                      Watch the Student Project Awards live on YouTube!
                      <span className="text-indigo-300 block mt-1.5">
                        <FaCheckCircle className="inline w-3 h-3 mr-1" />
                        Selected participants have received the Zoom link via email.
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Socials */}
            <div className="flex flex-wrap gap-4 opacity-70 mt-8">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" className="text-white hover:text-blue-400 transition-all hover:scale-110">
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ─── RIGHT COLUMN: Full-width on mobile, 7/12 on desktop ─── */}
        <div className="w-full md:w-7/12 flex flex-col bg-white overflow-y-auto relative">

      
          <div className="absolute top-0 right-12 md:right-24 pointer-events-none z-0 hidden sm:block">
            <img src="/assets/ui/30.svg" alt="Lamps" className="h-24 md:h-36 w-auto drop-shadow-md opacity-90" />
          </div>

          {/* Mobile-only top bar */}
          <div className="flex md:hidden items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100/50 shrink-0 relative z-10 bg-white/70 backdrop-blur-md">
            <img src="/assets/ui/full_logo.png" alt="DiscoverArch Logo" className="h-5 w-auto" />
            <button onClick={handleClose} className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all">
              <FaTimes />
            </button>
          </div>

          {/* Desktop close button */}
          <button onClick={handleClose} className="hidden md:flex absolute top-6 right-6 p-2 rounded-full bg-white/80 backdrop-blur-sm text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all hover:rotate-90 z-20 shadow-sm border border-slate-200/50">
            <FaTimes />
          </button>

          <div className="flex-1 p-5 sm:p-8 md:p-10 flex flex-col justify-center relative z-10 mt-6 sm:mt-10 md:mt-8">
            <motion.div variants={contentVariants} initial="hidden" animate="visible" className="flex flex-col gap-5 md:gap-6">

              {/* Gudhi Padwa Greeting */}
              <motion.div variants={itemVariants} className="flex items-center gap-3 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/60 p-3 sm:px-4 sm:py-3 rounded-2xl shadow-sm w-fit group">
                <img src="/assets/ui/29.svg" alt="Gudhi" className="h-10 sm:h-14 w-auto drop-shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" />
                <div className="flex flex-col">
                  <span className="text-orange-600 font-extrabold text-sm sm:text-base tracking-wide flex items-center gap-1.5">
                    Happy Gudhi Padwa! ✨
                  </span>
                  <span className="text-orange-500 text-[10px] sm:text-xs font-semibold">Celebrate the New Year with us.</span>
                </div>
              </motion.div>

              {/* Heading */}
              <motion.div variants={itemVariants} className="flex flex-col gap-2.5">
                <div className="inline-flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    Registrations Open
                  </span>
                </div>
                <div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                    ARCHITOPIA 2.0
                  </h2>
                  <p className="text-slate-400 font-medium text-sm tracking-widest uppercase mt-1">Dream Dwelling</p>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed max-w-lg">
                  Design a house that goes beyond walls. Translate human emotions into spatial experiences. Win{" "}
                  <strong className="text-slate-800">internships &amp; prizes up to ₹20,000</strong>.
                </p>
              </motion.div>

              {/* Upcoming jury (mobile only) */}
              <motion.div variants={itemVariants} className="md:hidden w-full">
                <a href="https://youtube.com/live/LM4p8NeNr4c?feature=share" target="_blank" rel="noreferrer" className="relative flex items-center bg-slate-900 rounded-2xl overflow-hidden p-3 shadow-lg border border-slate-800 mt-1">
                  <div className="w-20 h-20 shrink-0 relative rounded-lg overflow-hidden bg-black">
                    <img src="https://img.youtube.com/vi/LM4p8NeNr4c/mqdefault.jpg" alt="Jury" className="w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FaYoutube className="text-red-500 text-2xl drop-shadow-md" />
                    </div>
                  </div>
                  <div className="ml-3 flex-1 flex flex-col justify-center">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span></span>
                      <span className="text-[9px] font-bold text-red-500 tracking-widest uppercase">Live Jury</span>
                    </div>
                    <h4 className="text-white font-bold text-xs leading-tight mb-2">Student Project Awards 2025</h4>
                    <span className="text-indigo-300 text-[10px] flex items-center gap-1">
                       22nd March • 10:00 AM IST
                    </span>
                  </div>
                </a>
              </motion.div>

              {/* Feature highlight grid */}
              <motion.div variants={itemVariants} className="grid grid-cols-2 gap-2 sm:gap-3">
                {[
                  { icon: <FaTrophy />, bg: "bg-indigo-100/80 text-indigo-600", label: "₹20,000", sub: "Prize Pool" },
                  { icon: <FaBriefcase />, bg: "bg-teal-100/80 text-teal-600", label: "Internships", sub: "Top Winners" },
                  { icon: <FaCertificate />, bg: "bg-amber-100/80 text-amber-600", label: "Certificates", sub: "All Participants" },
                  { icon: <FaYoutube />, bg: "bg-rose-100/80 text-rose-600", label: "Live Jury", sub: "Global Panel" },
                ].map(({ icon, bg, label, sub }) => (
                  <div key={label} className="bg-slate-50 border border-slate-200/60 p-3 rounded-2xl flex items-center gap-3 shadow-sm">
                    <div className={`${bg} p-2 rounded-xl flex-shrink-0`}>{icon}</div>
                    <div className="flex flex-col min-w-0">
                      <p className="text-slate-900 font-extrabold text-xs leading-none mb-0.5 truncate">{label}</p>
                      <p className="text-slate-500 text-[9px] uppercase font-bold tracking-[0.1em] leading-none">{sub}</p>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Action buttons — full-width on mobile */}
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-2.5">
                <Link href="/auth/signup" onClick={handleClose} className="w-full sm:w-auto">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 shadow-lg shadow-blue-500/20 transition-all hover:scale-105 font-bold h-11 text-sm">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Register Now
                  </Button>
                </Link>
                <Link href="/competitions/architopia-2" onClick={handleClose} className="w-full sm:w-auto">
                  <Button variant="ghost" className="w-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full px-6 transition-all font-medium h-11 text-sm">
                    Details <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </motion.div>

            </motion.div>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
