"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaInstagram, FaFacebookF, FaLinkedinIn,
  FaYoutube, FaTwitter, FaHashtag,
} from "react-icons/fa";
import { motion } from "framer-motion";
import {
  X, ArrowUpRight, LayoutGrid, PenLine,
  Globe, ShieldCheck, Zap, Users, Trophy, Star,
  Mail, Award, Youtube,
} from "lucide-react";
import { fetchSystemSettings } from "@/hooks/api";

const YOUTUBE_LIVE_URL = "https://youtube.com/live/H3sN6JUmGQo?feature=share";
const YOUTUBE_VIDEO_ID = "H3sN6JUmGQo";

const socials = [
  { href: "https://instagram.com/discoverarch", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://www.facebook.com/discoverarch1", icon: <FaFacebookF />, label: "Facebook" },
  { href: "https://www.linkedin.com/company/discoverarch/", icon: <FaLinkedinIn />, label: "LinkedIn" },
  { href: "https://www.youtube.com/@discoverarch", icon: <FaYoutube />, label: "YouTube" },
  { href: "https://x.com/discoverarch", icon: <FaTwitter />, label: "X" },
  { href: "https://www.threads.com/@discoverarch", icon: <FaHashtag />, label: "Threads" },
];

const slide = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.03 } },
};

export default function RegistrationPopup({ onClose }) {
  const [loading, setLoading] = useState(true);
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const check = () =>
      setIsLandscape(window.innerWidth > window.innerHeight && window.innerWidth >= 600);
    check();
    window.addEventListener("resize", check);
    (async () => {
      try { await fetchSystemSettings(); } catch {}
      finally { setLoading(false); }
    })();
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("resize", check);
    };
  }, []);

  const handleClose = () => { document.body.style.overflow = "auto"; onClose(); };

  const modalV = {
    hidden: isLandscape ? { opacity: 0, scale: 0.96, y: 14 } : { y: "100%" },
    visible: isLandscape
      ? { opacity: 1, scale: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }
      : { y: 0, transition: { type: "spring", damping: 40, stiffness: 340 } },
    exit: isLandscape
      ? { opacity: 0, scale: 0.97, transition: { duration: 0.15 } }
      : { y: "100%", transition: { duration: 0.15, ease: "easeIn" } },
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex"
      style={{ alignItems: isLandscape ? "center" : "flex-end", justifyContent: "center" }}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}
        onClick={handleClose}
      />

      {/* Sheet */}
      <motion.div
        variants={modalV}
        initial="hidden" animate="visible" exit="exit"
        className="relative z-10 bg-white flex flex-col"
        style={{
          width: isLandscape ? "min(820px,95vw)" : "100%",
          maxHeight: isLandscape ? "92vh" : "95dvh",
          borderRadius: isLandscape ? "16px" : "16px 16px 0 0",
          boxShadow: isLandscape
            ? "0 0 0 1px rgba(0,0,0,0.06), 0 24px 80px rgba(0,0,0,0.22)"
            : "0 -4px 40px rgba(0,0,0,0.16)",
          overflow: "hidden",
        }}
      >
        {/* Drag handle */}
        {!isLandscape && (
          <div className="flex justify-center pt-2.5 shrink-0">
            <div className="w-8 h-[3px] rounded-full bg-slate-200" />
          </div>
        )}

        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-50 flex items-center justify-center w-7 h-7 rounded-full"
          style={{ background: "rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.07)" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,0,0,0.12)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.06)"; }}
          aria-label="Close"
        >
          <X size={13} className="text-slate-500" />
        </button>

        {loading ? (
          <div className="flex items-center justify-center py-14">
            <div className="w-5 h-5 rounded-full border-[1.5px] border-slate-200 border-t-slate-400 animate-spin" />
          </div>
        ) : (
          <motion.div
            variants={stagger} initial="hidden" animate="show"
            className="flex flex-col overflow-y-auto"
            style={{ padding: isLandscape ? "18px 22px 18px" : "10px 14px 16px", gap: "10px" }}
          >

            {/* ── ROW 1: Logo + Status ── */}
            <motion.div variants={slide} className="flex items-center justify-between">
              <img src="/assets/ui/full_logo.png" alt="DiscoverArch" className="h-3.5 w-auto opacity-50" />
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "#fef2f2", border: "1px solid #fca5a5" }}>
                <span className="relative flex w-[5px] h-[5px]">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full w-[5px] h-[5px] bg-red-500" />
                </span>
                <span className="text-[8px] font-semibold text-red-600 tracking-[0.07em]">Jury Announced — Live</span>
              </div>
            </motion.div>

            {/* ── ROW 2: Competition card (dark) with YouTube thumbnail side-by-side on landscape ── */}
            <motion.div variants={slide}>
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{ background: "linear-gradient(135deg,#06060f 0%,#0e1128 40%,#130d2e 100%)" }}
              >
                {/* subtle grid texture */}
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px,transparent 1px)", backgroundSize: "20px 20px" }} />
                <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none" style={{ background: "radial-gradient(circle,rgba(99,102,241,0.2) 0%,transparent 65%)", transform: "translate(30%,-30%)" }} />

                <div
                  className={isLandscape ? "relative z-10 flex items-stretch" : "relative z-10 flex flex-col"}
                >
                  {/* Competition info */}
                  <div className="flex-1 p-4 flex flex-col justify-between" style={{ minWidth: 0 }}>
                    <div>
                      <p className="text-[7px] font-bold tracking-[0.28em] uppercase mb-1" style={{ color: "rgba(165,180,252,0.4)" }}>
                        Dream Dwelling Competition
                      </p>
                      <h2
                        className="font-black tracking-tight leading-none mb-1.5"
                        style={{
                          fontSize: isLandscape ? "28px" : "22px",
                          background: "linear-gradient(140deg,#fff 0%,rgba(255,255,255,0.78) 55%,rgba(165,180,252,0.9) 100%)",
                          WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
                        }}
                      >
                        ARCHITOPIA 2.0
                      </h2>
                      <p className="text-[9px] leading-relaxed" style={{ color: "rgba(255,255,255,0.38)" }}>
                        Jury reviewing all submissions.{" "}
                        <span style={{ color: "rgba(165,180,252,0.85)", fontWeight: 600 }}>Results Aug 16, 2026</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Link
                        href="/competitions/architopia-2" onClick={handleClose}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9.5px] font-semibold text-white"
                        style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)" }}
                        onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.18)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                      >
                        View Details <ArrowUpRight size={8} />
                      </Link>
                      <Link
                        href="/competitions/get-certificate" onClick={handleClose}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9.5px] font-semibold"
                        style={{ color: "rgba(165,180,252,0.85)", border: "1px solid rgba(165,180,252,0.22)" }}
                        onMouseEnter={e => { e.currentTarget.style.background = "rgba(165,180,252,0.07)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                      >
                        Certificate
                      </Link>
                    </div>
                  </div>

                  {/* YouTube thumbnail — right on landscape, bottom on portrait */}
                  <a
                    href={YOUTUBE_LIVE_URL} target="_blank" rel="noopener noreferrer"
                    className="relative block overflow-hidden group/yt flex-shrink-0"
                    style={
                      isLandscape
                        ? { width: "240px", borderLeft: "1px solid rgba(255,255,255,0.06)" }
                        : { borderTop: "1px solid rgba(255,255,255,0.06)" }
                    }
                  >
                    <img
                      src={`https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`}
                      alt="Architopia 2.0 Jury Announcement"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/yt:scale-105"
                      style={{ aspectRatio: isLandscape ? "auto" : "16/9", display: "block", minHeight: isLandscape ? "100%" : undefined }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.28)" }}>
                      <div
                        className="flex items-center justify-center rounded-full transition-transform duration-200 group-hover/yt:scale-110"
                        style={{ width: "36px", height: "36px", background: "#dc2626", boxShadow: "0 4px 18px rgba(220,38,38,0.5)" }}
                      >
                        <Youtube size={15} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full" style={{ background: "#dc2626" }}>
                      <span className="w-[3px] h-[3px] rounded-full bg-white animate-pulse" />
                      <span className="text-[6.5px] font-bold text-white uppercase tracking-wider">Watch Live</span>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* ── ROW 3: Two announcements side-by-side ── */}
            <motion.div variants={slide} className="grid grid-cols-2 gap-2">
              {/* Selected students */}
              <div
                className="flex items-start gap-2.5 rounded-xl p-3"
                style={{ background: "linear-gradient(135deg,#f0fdf4,#dcfce7)", border: "1px solid rgba(34,197,94,0.2)" }}
              >
                <div className="flex-shrink-0 flex items-center justify-center rounded-full mt-0.5" style={{ width: "22px", height: "22px", background: "#16a34a" }}>
                  <Mail size={10} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-green-800 text-[9.5px] leading-tight">Selected Students Notified</p>
                  <p className="text-[8px] text-green-600 mt-0.5 leading-relaxed">
                    Shortlisted participants have been mailed. Check inbox & spam.
                  </p>
                </div>
              </div>

              {/* Certificates */}
              <div
                className="flex items-start gap-2.5 rounded-xl p-3"
                style={{ background: "linear-gradient(135deg,#fffbeb,#fef3c7)", border: "1px solid rgba(245,158,11,0.25)" }}
              >
                <div className="flex-shrink-0 flex items-center justify-center rounded-full mt-0.5" style={{ width: "22px", height: "22px", background: "#d97706" }}>
                  <Award size={10} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-amber-800 text-[9.5px] leading-tight">Certificates — 16 Aug</p>
                  <p className="text-[8px] text-amber-600 mt-0.5 leading-relaxed">
                    Issued after result announcement on Aug 16, 2026.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ── ROW 4: Features — clean rows, no heavy borders ── */}
            <motion.div variants={slide}>
              <p className="text-[7.5px] font-bold tracking-[0.18em] uppercase text-slate-300 mb-2">What&apos;s New on DiscoverArch</p>
              <div className="flex flex-col" style={{ gap: "1px", background: "#f1f5f9", borderRadius: "12px", overflow: "hidden" }}>

                {/* Portfolio Builder */}
                <Link
                  href="/auth/signup" onClick={handleClose}
                  className="group flex items-center gap-3 bg-white hover:bg-slate-50 transition-colors duration-150"
                  style={{ padding: "11px 14px" }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg,#818cf8,#6366f1)", boxShadow: "0 2px 8px rgba(99,102,241,0.3)" }}>
                    <LayoutGrid size={13} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-800">Portfolio Builder</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[7px] font-black tracking-wide uppercase px-1.5 py-0.5 rounded-full" style={{ background: "#e0e7ff", color: "#4338ca" }}>Free Forever</span>
                        <ArrowUpRight size={9} style={{ color: "#6366f1" }} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      {[[Globe, "Custom URL", "#818cf8"], [ShieldCheck, "SSL Secure", "#818cf8"], [Zap, "Instant", "#818cf8"]].map(([Icon, label, color], i) => (
                        <div key={i} className="flex items-center gap-1">
                          <Icon size={8} style={{ color }} />
                          <span className="text-[7.5px] text-slate-400">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>

                {/* Blog Publishing */}
                <a
                  href="mailto:contact.discoverarch@gmail.com?subject=Blog%20Submission%20-%20DiscoverArch"
                  className="group flex items-center gap-3 bg-white hover:bg-slate-50 transition-colors duration-150"
                  style={{ padding: "11px 14px" }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg,#34d399,#10b981)", boxShadow: "0 2px 8px rgba(16,185,129,0.28)" }}>
                    <PenLine size={13} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-800">Publish Your Writing</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[7px] font-black tracking-wide uppercase px-1.5 py-0.5 rounded-full" style={{ background: "#d1fae5", color: "#047857" }}>Open</span>
                        <ArrowUpRight size={9} style={{ color: "#10b981" }} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      {[[Users, "500K+ Reach", "#34d399"], [Trophy, "Credited", "#34d399"], [Star, "Featured", "#34d399"]].map(([Icon, label, color], i) => (
                        <div key={i} className="flex items-center gap-1">
                          <Icon size={8} style={{ color }} />
                          <span className="text-[7.5px] text-slate-400">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </a>

              </div>
            </motion.div>

            {/* ── FOOTER ── */}
            <motion.div
              variants={slide}
              className="flex items-center justify-between gap-3 pt-1"
              style={{ borderTop: "1px solid #f1f5f9" }}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-1.5">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-5 h-5 rounded-full overflow-hidden" style={{ border: "1.5px solid white", boxShadow: "0 0 0 1px rgba(0,0,0,0.05)" }}>
                      <img src={"https://api.dicebear.com/7.x/avataaars/svg?seed=Arch" + i + "&backgroundColor=b6e3f4"} alt="" className="w-full h-full" />
                    </div>
                  ))}
                </div>
                <span className="text-[8.5px] font-medium text-slate-400">2,500+ architects</span>
                <div className="hidden sm:flex items-center gap-2">
                  {socials.map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                      aria-label={s.label}
                      className="text-[10px] text-slate-300 hover:text-slate-500 transition-colors"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
              <button
                onClick={handleClose}
                className="flex-shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-all"
                style={{ border: "1px solid #e2e8f0" }}
              >
                Dismiss
              </button>
            </motion.div>

          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
