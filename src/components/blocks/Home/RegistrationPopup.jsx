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

/* â”€â”€ Inline styles (no Tailwind conflicts) â”€â”€ */
const S = {
  saffron: "#FF9933",
  white:   "#ffffff",
  green:   "#138808",
  navy:    "#06038D",
  dark:    "#070b14",
  dark2:   "#0d1220",
};

/* â”€â”€ Mini Ashoka Chakra â”€â”€ */
function MiniChakra({ size = 18 }) {
  const cx = size / 2, cy = size / 2;
  const or = size * 0.44, ir = size * 0.14, hr = size * 0.05;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      <circle cx={cx} cy={cy} r={or} fill="none" stroke={S.navy} strokeWidth={size * 0.07} />
      <circle cx={cx} cy={cy} r={ir} fill="none" stroke={S.navy} strokeWidth={size * 0.05} />
      <circle cx={cx} cy={cy} r={hr} fill={S.navy} />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i * 15) * (Math.PI / 180);
        return <line key={i}
          x1={cx + ir * Math.cos(a)} y1={cy + ir * Math.sin(a)}
          x2={cx + or * Math.cos(a)} y2={cy + or * Math.sin(a)}
          stroke={S.navy} strokeWidth={size * 0.04} strokeLinecap="round" />;
      })}
    </svg>
  );
}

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
    <>
      <style>{`
        @keyframes rp-chakra-spin { to { transform: rotate(360deg); } }
        .rp-chakra-spin { animation: rp-chakra-spin 6s linear infinite; }
        @keyframes rp-tri-shimmer {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .rp-tri-text {
          background: linear-gradient(90deg, #FF9933 0%, #FF9933 25%, #ffffff 45%, #ffffff 55%, #138808 75%, #138808 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: rp-tri-shimmer 2.5s linear infinite;
        }
        .rp-card-hover {
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
        }
        .rp-card-hover:hover { transform: translateY(-1px); }
      `}</style>

      <AnimatePresence>
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 overflow-hidden">

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 backdrop-blur-md"
            style={{ background: "rgba(4,6,14,0.88)" }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-4xl bg-white rounded-3xl shadow-[0_25px_80px_rgba(2,9,26,0.45)] overflow-hidden flex flex-col md:flex-row my-auto border border-slate-200/90 ring-1 ring-slate-900/5 md:h-[480px]"
          >
            {/* Subtle tricolor stripe at very top */}
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, display:"flex", zIndex:10, overflow:"hidden" }}>
              <div style={{ flex:1, background:"#FF9933" }} />
              <div style={{ flex:1, background:"#ffffff" }} />
              <div style={{ flex:1, background:"#138808" }} />
            </div>

            {/* â•â•â•â•â•â•â• LEFT COLUMN â•â•â•â•â•â•â• */}
            <div
              className="w-full md:w-[42%] text-white p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden flex-shrink-0"
              style={{
                borderRight: "1px solid rgba(255,255,255,0.07)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                background: S.dark,
              }}
            >
              {/* Saffron ambient top */}
              <div className="absolute -top-20 -left-20 pointer-events-none" style={{ width:280, height:280, background:"radial-gradient(circle, rgba(255,153,51,0.14) 0%, transparent 70%)", filter:"blur(30px)" }} />
              {/* Green ambient bottom */}
              <div className="absolute -bottom-20 -right-20 pointer-events-none" style={{ width:280, height:280, background:"radial-gradient(circle, rgba(19,136,8,0.14) 0%, transparent 70%)", filter:"blur(30px)" }} />

              {/* Subtle grid */}
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)",
                backgroundSize: "28px 28px",
              }} />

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

              {/* Hero copy */}
              <div className="relative z-10 my-auto py-3 space-y-3">
                {/* Independence Day badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full" style={{ border:"1px solid rgba(255,153,51,0.35)", background:"rgba(255,153,51,0.08)" }}>

                  <span style={{ color: S.saffron, fontSize:"0.6rem", letterSpacing:"0.3em", textTransform:"uppercase", fontWeight:600 }}>
                    Happy Independence Day
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold tracking-tight leading-snug" style={{ color:"#ffffff" }}>
                  Showcase Your Vision.<br />
                  <span className="rp-tri-text">Elevate Your Architecture.</span>
                </h2>

                <p style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.5)", lineHeight:1.7, fontWeight:400 }}>
                  DiscoverArch empowers architects &amp; students worldwide – create portfolios, publish papers &amp; access 3D tools.
                </p>

                {/* Feature cards */}
                <div className="pt-1 space-y-2">
                  {[
                    { href:"/auth/signup", Icon:LayoutGrid, label:"Portfolio Builder", sub:"Free Lifetime • Custom URL & SSL", badge:"Free", color:S.saffron, bg:"rgba(255,153,51,0.1)", border:"rgba(255,153,51,0.3)" },
                    { href:"mailto:contact.discoverarch@gmail.com?subject=Blog%20Submission", Icon:PenLine, label:"Publish Articles", sub:"Share Papers • Global Reach", badge:"500K", color:"#6EE7B7", bg:"rgba(19,136,8,0.1)", border:"rgba(19,136,8,0.35)" },
                    { href:"/competitions", Icon:Sparkles, label:"3D & Design Tools", sub:"Architectural Suite & Resources", badge:"Pro", color:"#C4B5FD", bg:"rgba(139,92,246,0.1)", border:"rgba(139,92,246,0.3)" },
                  ].map(({ href, Icon, label, sub, badge, color, bg, border }) => (
                    <Link key={label} href={href} onClick={label === "Portfolio Builder" ? handleClose : undefined}
                      className="rp-card-hover group relative flex items-center justify-between p-2.5 rounded-xl text-left"
                      style={{ background:"rgba(255,255,255,0.03)", border:`1px solid rgba(255,255,255,0.07)` }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background:bg, border:`1px solid ${border}`, color }}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-white truncate leading-tight">{label}</span>
                            <span className="px-1.5 rounded text-[8px] font-bold uppercase" style={{ background:bg, color, border:`1px solid ${border}` }}>{badge}</span>
                          </div>
                          <span style={{ fontSize:"0.6rem", color:"rgba(255,255,255,0.38)", display:"block", marginTop:2 }}>{sub}</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 ml-1" style={{ color:"rgba(255,255,255,0.3)" }} />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Bottom Community & Social Pills */}
              <div className="relative z-10 space-y-2 pt-2.5 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1.5">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4" alt="Architect" className="w-4.5 h-4.5 rounded-full border border-slate-900" />
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede" alt="Architect" className="w-4.5 h-4.5 rounded-full border border-slate-900" />
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Julian&backgroundColor=ffdfbf" alt="Architect" className="w-4.5 h-4.5 rounded-full border border-slate-900" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-200">5,000+ Architects &amp; Students</span>
                  </div>
                  <span className="flex items-center gap-1 text-[8.5px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Community Active
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                      className="w-6.5 h-6.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 hover:border-blue-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all">
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* â•â•â•â•â•â•â• RIGHT COLUMN â•â•â•â•â•â•â• */}
            {/* ── RIGHT COLUMN (EDITORIAL COMPETITION SHOWCASE) ── */}
            <div className="w-full md:w-[58%] bg-white text-slate-900 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">

              {/* Subtle Aura Background Gradient */}
              <div
                className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle at top right, rgba(59,130,246,0.06) 0%, transparent 60%)" }}
              />

              {/* Top Desktop Close X Button */}
              <button
                onClick={handleClose}
                className="hidden md:flex absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 items-center justify-center border border-slate-200 transition-all shadow-xs"
                aria-label="Close modal"
              >
                <X size={15} />
              </button>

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
                    {/* Countdown — days saffron, seconds green for subtle tricolor */}
                    <div className="flex items-center gap-1 bg-slate-900 text-white px-3 py-1 rounded-xl font-mono text-[11px] font-bold shadow-xs">
                      <span style={{ color:"#FF9933" }}>{String(timeLeft.days).padStart(2,"0")}d</span>
                      <span className="opacity-40">:</span>
                      <span>{String(timeLeft.hours).padStart(2,"0")}h</span>
                      <span className="opacity-40">:</span>
                      <span>{String(timeLeft.minutes).padStart(2,"0")}m</span>
                      <span className="opacity-40">:</span>
                      <span style={{ color:"#138808" }}>{String(timeLeft.seconds).padStart(2,"0")}s</span>
                    </div>
                  </div>
                  <p className="text-[10.5px] font-bold tracking-[0.2em] text-blue-600 uppercase mt-1">
                    Dream Dwelling Competition
                  </p>
                </div>

                <p className="text-[11.5px] text-slate-600 leading-relaxed font-normal">
                  Thank you to all participating architects and students. Submissions are closed. Our global jury is currently evaluating the extraordinary entries received.
                </p>

                {/* 4 Clean Bento Feature Cards */}
                <div className="grid grid-cols-2 gap-2.5 my-2">
                  <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                    <div className="w-7 h-7 rounded-xl bg-amber-100/80 border border-amber-200 text-amber-700 flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">₹20,000 Prize</h4>
                      <p className="text-[9.5px] text-slate-500 truncate font-medium">For absolute winners</p>
                    </div>
                  </div>

                  <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                    <div className="w-7 h-7 rounded-xl bg-blue-100/80 border border-blue-200 text-blue-700 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">Top Internships</h4>
                      <p className="text-[9.5px] text-slate-500 truncate font-medium">Mentorship &amp; careers</p>
                    </div>
                  </div>

                  <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                    <div className="w-7 h-7 rounded-xl bg-emerald-100/80 border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">Certificates</h4>
                      <p className="text-[9.5px] text-slate-500 truncate font-medium">To all participants</p>
                    </div>
                  </div>

                  <div className="group bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2.5 transition-all duration-200">
                    <div className="w-7 h-7 rounded-lg bg-purple-100/80 border border-purple-200 text-purple-700 flex items-center justify-center flex-shrink-0">
                      <Users className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">Global Jury</h4>
                      <p className="text-[9.5px] text-slate-500 truncate font-medium">Elite architects</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Timeline Info Bar */}
              <div className="flex flex-row items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2.5">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" style={{ color:"#FF9933" }} />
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

              {/* CTAs */}
              <div className="flex items-center gap-2.5 pt-2">
                <Link href="/competitions/architopia-2" onClick={handleClose}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: `linear-gradient(90deg, ${S.saffron} 0%, #ffb74d 40%, ${S.green} 100%)`,
                    color: "#ffffff",
                    boxShadow: "0 4px 20px rgba(255,153,51,0.3)",
                  }}>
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
    </>
  );
}

