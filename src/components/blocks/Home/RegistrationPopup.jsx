"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaInstagram, FaFacebookF, FaLinkedinIn,
  FaYoutube, FaTwitter, FaHashtag,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Trophy, Award, ArrowRight, ShieldCheck, Download,
  LayoutDashboard, Sparkles, Star, ExternalLink, Search,
} from "lucide-react";

/* ── Social Media Links ── */
const socials = [
  { href: "https://instagram.com/discoverarch", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://www.facebook.com/discoverarch1", icon: <FaFacebookF />, label: "Facebook" },
  { href: "https://www.linkedin.com/company/discoverarch/", icon: <FaLinkedinIn />, label: "LinkedIn" },
  { href: "https://www.youtube.com/@discoverarch", icon: <FaYoutube />, label: "YouTube" },
  { href: "https://x.com/discoverarch", icon: <FaTwitter />, label: "X" },
  { href: "https://www.threads.com/@discoverarch", icon: <FaHashtag />, label: "Threads" },
];

export default function RegistrationPopup({ onClose }) {
  const [teamSearch, setTeamSearch] = useState("");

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

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!teamSearch.trim()) return;
    handleClose();
    window.location.href = `/competitions/get-certificate?q=${encodeURIComponent(teamSearch.trim())}`;
  };

  return (
    <>
      <style>{`
        @keyframes cert-shimmer {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .cert-gradient-text {
          background: linear-gradient(90deg, #f59e0b 0%, #fbbf24 30%, #60a5fa 70%, #8b5cf6 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: cert-shimmer 3s linear infinite;
        }
        .cert-card-hover {
          transition: all 0.2s ease;
        }
        .cert-card-hover:hover {
          transform: translateY(-2px);
          border-color: rgba(59, 130, 246, 0.4);
        }
      `}</style>

      <AnimatePresence>
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden">

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 backdrop-blur-md"
            style={{ background: "rgba(4, 6, 14, 0.88)" }}
            onClick={handleClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-4xl bg-white rounded-3xl shadow-[0_25px_80px_rgba(2,9,26,0.6)] overflow-y-auto md:overflow-hidden flex flex-col md:flex-row my-auto border border-slate-200/90 ring-1 ring-slate-900/5 max-h-[92vh] md:h-[500px]"
          >
            {/* Top Multi-Color Gradient Stripe */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, display: "flex", zIndex: 10, overflow: "hidden" }}>
              <div style={{ flex: 1, background: "linear-gradient(90deg, #f59e0b, #3b82f6, #8b5cf6)" }} />
            </div>

            {/* ── LEFT COLUMN (Dark Brand / Highlights) ── */}
            <div
              className="w-full md:w-[40%] text-white p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden flex-shrink-0"
              style={{
                borderRight: "1px solid rgba(255,255,255,0.08)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                background: "#070b14",
              }}
            >
              {/* Ambient Glows */}
              <div className="absolute -top-20 -left-20 pointer-events-none" style={{ width: 260, height: 260, background: "radial-gradient(circle, rgba(245,158,11,0.18) 0%, transparent 70%)", filter: "blur(30px)" }} />
              <div className="absolute -bottom-20 -right-20 pointer-events-none" style={{ width: 260, height: 260, background: "radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 70%)", filter: "blur(30px)" }} />

              {/* Grid Overlay */}
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }} />

              {/* Top Logo & Mobile Close */}
              <div className="relative z-10 flex items-center justify-between">
                <img
                  src="/assets/ui/full_logo.png"
                  alt="DiscoverArch"
                  className="invert brightness-200"
                  style={{ height: "24px", width: "auto", objectFit: "contain" }}
                />
                <button
                  onClick={handleClose}
                  className="md:hidden w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/20 hover:bg-white/20 transition-colors"
                  aria-label="Close modal"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Central Content */}
              <div className="relative z-10 my-auto py-3 space-y-3">
                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Results &amp; Awards
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                    Architopia 2.0 <br />
                    <span className="cert-gradient-text">Certificates Released</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                    Verify, download, and celebrate your achievement with official DiscoverArch credentials.
                  </p>
                </div>

                {/* Feature Pill Highlights */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                    <div className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-400">
                      <Award size={13} />
                    </div>
                    <span className="text-[11px] font-medium text-slate-200">
                      All Categories: Winner, Mentions &amp; Participation
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                    <div className="w-6 h-6 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 text-blue-400">
                      <ShieldCheck size={13} />
                    </div>
                    <span className="text-[11px] font-medium text-slate-200">
                      QR Code &amp; Serial Number Verification
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                    <div className="w-6 h-6 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0 text-purple-400">
                      <LayoutDashboard size={13} />
                    </div>
                    <span className="text-[11px] font-medium text-slate-200">
                      Auto-Synced To Your Dashboard
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Socials & Trust */}
              <div className="relative z-10 space-y-2 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-300">5,000+ Global Participants</span>
                  <span className="flex items-center gap-1 text-[8.5px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live &amp; Verifiable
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

            {/* ── RIGHT COLUMN (Announcement & Action Hub) ── */}
            <div className="w-full md:w-[60%] bg-white text-slate-900 p-5 sm:p-6 md:p-7 flex flex-col justify-between relative overflow-hidden">

              {/* Ambient Glow */}
              <div
                className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle at top right, rgba(245,158,11,0.08) 0%, transparent 60%)" }}
              />

              {/* Desktop Close Button */}
              <button
                onClick={handleClose}
                className="hidden md:flex absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 items-center justify-center border border-slate-200 transition-all shadow-xs"
                aria-label="Close modal"
              >
                <X size={15} />
              </button>

              {/* Main Announcement Header */}
              <div className="space-y-3 pr-2 sm:pr-8">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    Official Announcement
                  </span>
                </div>

                <div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-slate-900 leading-tight">
                    Architopia 2.0 Certificates Are Now Live!
                  </h2>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-2 font-normal">
                    We are thrilled to announce that all certificates for <strong className="text-slate-900 font-bold">Architopia 2.0</strong> are now officially released. Go claim your certificate now!
                  </p>
                </div>

                {/* Info Callout Card */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-purple-50/70 border border-blue-100 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-xs font-bold text-slate-900">
                      Also Available in Your Dashboard
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Logged-in users with their registered email address can view, download, and manage all their earned certificates in one click directly from their dashboard.
                  </p>
                </div>
              </div>

              {/* Action Buttons Hub */}
              <div className="pt-5 mt-auto space-y-2.5">
                <div className="flex flex-col sm:flex-row items-center gap-2.5">
                  <Link
                    href="/competitions/get-certificate"
                    onClick={handleClose}
                    className="w-full sm:flex-1 py-3 px-5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-md shadow-blue-500/25 active:scale-[0.98]"
                  >
                    <Award className="w-4 h-4" />
                    <span>Get Your Certificate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href="/dashboard"
                    onClick={handleClose}
                    className="w-full sm:w-auto py-3 px-5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-all shadow-xs active:scale-[0.98]"
                  >
                    <LayoutDashboard className="w-4 h-4 text-slate-500" />
                    <span>Go to Dashboard</span>
                  </Link>
                </div>

                <div className="flex items-center justify-between text-[10.5px] text-slate-400 pt-1">
                  <span>✨ Instant High-Res PDF &amp; SVG Download</span>
                  <span className="hidden sm:inline">Verification ID Embedded</span>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    </>
  );
}
