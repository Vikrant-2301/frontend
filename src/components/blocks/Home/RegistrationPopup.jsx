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
import { UserPlus, ChevronRight, Rocket, CalendarDays, ArrowUpRight } from "lucide-react";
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



export default function RegistrationPopup({ onClose }) {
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

              {/* Dynamic Left Content */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex-1 flex flex-col justify-center relative mt-4">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-[80px] opacity-40 animate-pulse mix-blend-screen" />
                
                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md w-fit">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-emerald-300 tracking-wider uppercase">Live Competition</span>
                  </div>

                  <h3 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-indigo-100 to-indigo-400 leading-[1.1]">
                    Shape the future of<br className="hidden xl:block" /> architecture.
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                    Join thousands of visionary students and young architects pushing the boundaries of design.
                  </p>

                  <div className="pt-4 flex items-center gap-4">
                     <div className="flex -space-x-3">
                        {['1','2','3','4'].map((i) => (
                           <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}Arch&backgroundColor=b6e3f4,c0aede,d1d4f9`} alt="User" className="w-full h-full object-cover" />
                           </div>
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shadow-lg">
                           +2k
                        </div>
                     </div>
                     <span className="text-xs text-indigo-300 font-medium">Already registered</span>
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
              {/* ── WINNERS ANNOUNCEMENT ── */}
            <motion.div variants={itemVariants}>
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-400 p-[1.5px]">
                <div className="relative rounded-[10px] bg-gradient-to-r from-amber-50 via-white to-orange-50 overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[2.5px] bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400" />
                  <div className="absolute -top-5 -right-5 w-24 h-24 bg-amber-300/25 rounded-full blur-xl pointer-events-none" />

                  <div className="relative px-3.5 py-3 flex items-center gap-3">
                    {/* Trophy */}
                    <div className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md shadow-amber-200/60">
                      <FaTrophy className="text-white text-sm" />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                        <span className="text-[9.5px] font-black uppercase tracking-widest text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200">
                          Results Out
                        </span>
                        <span className="text-[10px] text-amber-500/90 font-semibold hidden sm:inline">Student Project Awards 2025</span>
                      </div>
                      <p className="text-[13px] font-extrabold text-slate-800 leading-tight">Winners Announced! 🎉</p>
                      <p className="text-[11px] text-slate-500 leading-none mt-0.5">
                        All participants can download certificates.
                      </p>
                    </div>

                    {/* CTA */}
                    <Link
                      href="/featured/student-project-awards-2025"
                      onClick={handleClose}
                      className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[10.5px] font-black transition-all hover:scale-105 shadow-sm whitespace-nowrap"
                    >
                      View <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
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
              </motion.div>

              {/* Feature highlight grid */}
              <motion.div variants={itemVariants} className="grid grid-cols-2 gap-2 sm:gap-3">
                {[
                  { icon: <FaTrophy />, bg: "bg-indigo-100/80 text-indigo-600", label: "₹20,000", sub: "Prize Pool" },
                  { icon: <FaBriefcase />, bg: "bg-teal-100/80 text-teal-600", label: "Internships", sub: "Top Winners" },
                  { icon: <FaCertificate />, bg: "bg-amber-100/80 text-amber-600", label: "Certificates", sub: "All Participants" },
                  { icon: <FaUsers />, bg: "bg-rose-100/80 text-rose-600", label: "Community", sub: "Global Network" },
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
                <Link href="/competitions/get-certificate" onClick={handleClose} className="w-full sm:w-auto">
                  <Button variant="ghost" className="w-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full px-6 transition-all font-medium h-11 text-sm">
                    Get Certificate 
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
