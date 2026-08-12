"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaInstagram, FaFacebookF, FaLinkedinIn,
  FaYoutube, FaTwitter, FaHashtag,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Trophy, Briefcase, Award, Users, Calendar,
  ArrowUpRight, LayoutGrid, PenLine, Sparkles, Clock, ArrowRight,
} from "lucide-react";
import { fetchSystemSettings } from "@/hooks/api";

const socials = [
  { href: "https://instagram.com/discoverarch", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://www.facebook.com/discoverarch1", icon: <FaFacebookF />, label: "Facebook" },
  { href: "https://www.linkedin.com/company/discoverarch/", icon: <FaLinkedinIn />, label: "LinkedIn" },
  { href: "https://www.youtube.com/@discoverarch", icon: <FaYoutube />, label: "YouTube" },
  { href: "https://x.com/discoverarch", icon: <FaTwitter />, label: "X" },
  { href: "https://www.threads.com/@discoverarch", icon: <FaHashtag />, label: "Threads" },
];

export default function RegistrationPopup({ onClose }) {
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 9, hours: 14, minutes: 22, seconds: 45 });

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Countdown logic to August 16, 2026
    const targetDate = new Date("2026-08-16T00:00:00+05:30").getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    (async () => {
      try {
        await fetchSystemSettings();
      } catch (err) {
        // Silently fallback if API is unreachable
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      document.body.style.overflow = "auto";
      clearInterval(timer);
    };
  }, []);

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 overflow-hidden">
        
        {/* Backdrop with Soft Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 bg-[#020614]/80 backdrop-blur-md"
          onClick={handleClose}
        />

        {/* Modal Window Container - Sleek Modern Architecture Split Design */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-4xl bg-white rounded-3xl shadow-[0_25px_80px_rgba(2,9,26,0.45)] overflow-hidden flex flex-col md:flex-row my-auto border border-slate-200/90 ring-1 ring-slate-900/5 md:h-[480px]"
        >
          {/* ── LEFT COLUMN (DARK ARCHITECTURAL STUDIO PLATFORM) ── */}
          <div className="w-full md:w-[42%] bg-[#080d1a] text-white p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden flex-shrink-0 border-b md:border-b-0 md:border-r border-slate-800">
            
            {/* Ambient Lighting & Architectural Mesh Grid */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.03]"
              style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            {/* Top Logo & Mobile Close */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/ui/full_logo.png"
                  alt="DiscoverArch"
                  className="invert brightness-200"
                  style={{ height: "22px", width: "auto", objectFit: "contain" }}
                />
                
              </div>
 
              <button
                onClick={handleClose}
                className="md:hidden w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/20 hover:bg-white/20 transition-colors"
                aria-label="Close modal"
              >
                <X size={14} />
              </button>
            </div>

            {/* Statement & Platform Feature Cards */}
            <div className="relative z-10 my-auto py-3 space-y-3">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
                Showcase Your Vision.<br />
                <span className="bg-gradient-to-r from-blue-300 via-indigo-100 to-white bg-clip-text text-transparent">
                  Elevate Your Architecture.
                </span>
              </h2>

              <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                DiscoverArch empowers architects & students worldwide — create portfolios, publish papers & access 3D tools.
              </p>

              {/* 3 Sleek Feature Cards */}
              <div className="pt-1 space-y-2">
                
                {/* Portfolio Builder Card */}
                <Link
                  href="/auth/signup"
                  onClick={handleClose}
                  className="group relative flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-blue-400/50 transition-all duration-200 text-left backdrop-blur-md"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/15 text-blue-300 flex items-center justify-center flex-shrink-0 border border-blue-400/30">
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold text-white truncate leading-tight group-hover:text-blue-200 transition-colors">
                          Portfolio Builder
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 uppercase">
                          Free
                        </span>
                      </div>
                      <span className="text-[9.5px] text-slate-400 truncate block mt-0.5">
                        Free Lifetime • Custom URL & SSL
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 ml-1" />
                </Link>

                {/* Publish Articles Card */}
                <a
                  href="mailto:contact.discoverarch@gmail.com?subject=Blog%20Submission%20-%20DiscoverArch"
                  className="group relative flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-emerald-400/50 transition-all duration-200 text-left backdrop-blur-md"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-300 flex items-center justify-center flex-shrink-0 border border-emerald-400/30">
                      <PenLine className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold text-white truncate leading-tight group-hover:text-emerald-200 transition-colors">
                          Publish Articles
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 uppercase">
                          500K
                        </span>
                      </div>
                      <span className="text-[9.5px] text-slate-400 truncate block mt-0.5">
                        Share Papers • Global Reach
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 ml-1" />
                </a>

                {/* 3D & Design Tools Card */}
                <Link
                  href="/competitions"
                  onClick={handleClose}
                  className="group relative flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-purple-400/50 transition-all duration-200 text-left backdrop-blur-md"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-purple-500/15 text-purple-300 flex items-center justify-center flex-shrink-0 border border-purple-400/30">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold text-white truncate leading-tight group-hover:text-purple-200 transition-colors">
                          3D & Design Tools
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-purple-500/20 text-purple-300 border border-purple-400/30 uppercase">
                          Pro
                        </span>
                      </div>
                      <span className="text-[9.5px] text-slate-400 truncate block mt-0.5">
                        Architectural Suite & Resources
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 ml-1" />
                </Link>

              </div>
            </div>

            {/* Bottom Community & Social Pills */}
            <div className="relative z-10 space-y-2 pt-2.5 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4"
                      alt="Architect"
                      className="w-4.5 h-4.5 rounded-full border border-slate-900"
                    />
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede"
                      alt="Architect"
                      className="w-4.5 h-4.5 rounded-full border border-slate-900"
                    />
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Julian&backgroundColor=ffdfbf"
                      alt="Architect"
                      className="w-4.5 h-4.5 rounded-full border border-slate-900"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-200">
                    5,000+ Architects & Students
                  </span>
                </div>
                <span className="flex items-center gap-1 text-[8.5px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Community Active
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-6.5 h-6.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 hover:border-blue-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* ── RIGHT COLUMN (EDITORIAL COMPETITION SHOWCASE) ── */}
          <div className="w-full md:w-[58%] bg-white text-slate-900 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            
            {/* Top Desktop Close X Button */}
            <button
              onClick={handleClose}
              className="hidden md:flex absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 items-center justify-center border border-slate-200 transition-all shadow-xs"
              aria-label="Close modal"
            >
              <X size={15} />
            </button>

            {/* Subtle Aura Background Gradient */}
            <div
              className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle at top right, rgba(59,130,246,0.08) 0%, transparent 60%)" }}
            />

            {/* Competition Header & Live Timer */}
            <div className="space-y-3 pr-6 sm:pr-8">
              
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[9.5px] font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  Submissions Closed
                </span>
                <span className="text-[10px] font-bold text-slate-400">•</span>
                <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600">
                  <Clock className="w-3 h-3 text-blue-600" />
                  <span>Results In</span>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-none">
                    ARCHITOPIA 2.0
                  </h1>

                  {/* Ticking Live Countdown Badge */}
                  <div className="flex items-center gap-1 bg-slate-900 text-white px-3 py-1 rounded-xl font-mono text-[11px] font-bold shadow-xs">
                    <span>{String(timeLeft.days).padStart(2, "0")}d</span>
                    <span className="opacity-40">:</span>
                    <span>{String(timeLeft.hours).padStart(2, "0")}h</span>
                    <span className="opacity-40">:</span>
                    <span>{String(timeLeft.minutes).padStart(2, "0")}m</span>
                    <span className="opacity-40">:</span>
                    <span className="text-blue-400">{String(timeLeft.seconds).padStart(2, "0")}s</span>
                  </div>
                </div>

                <p className="text-[10.5px] font-bold tracking-[0.2em] text-blue-600 uppercase mt-1">
                  Dream Dwelling Competition
                </p>
              </div>

              <p className="text-[11.5px] text-slate-600 leading-relaxed font-normal">
                Thank you to all participating architects and students. Submissions are closed. Our global jury is currently evaluating the extraordinary entries received.
              </p>

            </div>

            {/* 4 Clean Bento Feature Cards */}
            <div className="grid grid-cols-2 gap-2.5 my-2">
              
              <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                <div className="w-7.5 h-7.5 rounded-xl bg-amber-100/80 border border-amber-200 text-amber-800 flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Trophy className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">₹20,000 Prize</h4>
                  <p className="text-[9.5px] text-slate-500 truncate font-medium">For absolute winners</p>
                </div>
              </div>

              <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                <div className="w-7.5 h-7.5 rounded-xl bg-blue-100/80 border border-blue-200 text-blue-800 flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Briefcase className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">Top Internships</h4>
                  <p className="text-[9.5px] text-slate-500 truncate font-medium">Mentorship & careers</p>
                </div>
              </div>

              <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                <div className="w-7.5 h-7.5 rounded-xl bg-emerald-100/80 border border-emerald-200 text-emerald-800 flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">Certificates</h4>
                  <p className="text-[9.5px] text-slate-500 truncate font-medium">To all participants</p>
                </div>
              </div>

              <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                <div className="w-7.5 h-7.5 rounded-lg bg-purple-100/80 border border-purple-200 text-purple-800 flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">Global Jury</h4>
                  <p className="text-[9.5px] text-slate-500 truncate font-medium">Elite architects</p>
                </div>
              </div>

            </div>

            {/* Key Timeline Info Bar */}
            <div className="flex flex-row items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2.5">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>Results Date: <strong className="text-slate-900 font-bold">August 16, 2026</strong></span>
              </div>

              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                <span className="flex items-center gap-1">
                  Jury: <strong className="text-emerald-700 font-bold">In Review</strong>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </span>
              </div>
            </div>

            {/* Action Buttons Row - Clean primary CTA & Certificate secondary (No redundant Close button) */}
            <div className="flex flex-row items-center gap-2.5 pt-2">
              <Link
                href="/competitions/architopia-2"
                onClick={handleClose}
                className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-center"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/competitions/get-certificate"
                onClick={handleClose}
                className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition-all text-center"
              >
                Certificate
              </Link>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

