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

/* ── Inline styles (no Tailwind conflicts) ── */
const S = {
  primary: "#3b82f6",
  secondary: "#8b5cf6",
  white:   "#ffffff",
  dark:    "#070b14",
  dark2:   "#0d1220",
};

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
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [message, setMessage] = useState("");

  const handleNotify = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: "dummy", source: "Social Hub 2.0 Interest" }),
      });
      if (res.ok) {
        setMessage("Subscribed successfully!");
        setEmail("");
      } else {
        setMessage("Subscription failed.");
      }
    } catch (error) {
      setMessage("Something went wrong.");
    } finally {
      setSubscribing(false);
    }
  };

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
        @keyframes rp-shimmer {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .rp-gradient-text {
          background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #3b82f6 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: rp-shimmer 2.5s linear infinite;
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
            className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-4xl bg-white rounded-3xl shadow-[0_25px_80px_rgba(2,9,26,0.45)] overflow-y-auto md:overflow-hidden flex flex-col md:flex-row my-auto border border-slate-200/90 ring-1 ring-slate-900/5 max-h-[92vh] md:h-[480px]"
          >
            {/* Subtle top stripe */}
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, display:"flex", zIndex:10, overflow:"hidden" }}>
              <div style={{ flex:1, background: "linear-gradient(90deg, #3b82f6, #8b5cf6)" }} />
            </div>

            {/* ── LEFT COLUMN ── */}
            <div
              className="w-full md:w-[42%] text-white p-4 sm:p-5 md:p-6 flex flex-col justify-between relative overflow-hidden flex-shrink-0"
              style={{
                borderRight: "1px solid rgba(255,255,255,0.07)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                background: S.dark,
              }}
            >
              {/* Ambient top */}
              <div className="absolute -top-20 -left-20 pointer-events-none" style={{ width:280, height:280, background:"radial-gradient(circle, rgba(59,130,246,0.14) 0%, transparent 70%)", filter:"blur(30px)" }} />
              {/* Ambient bottom */}
              <div className="absolute -bottom-20 -right-20 pointer-events-none" style={{ width:280, height:280, background:"radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)", filter:"blur(30px)" }} />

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
              <div className="relative z-10 my-auto py-2 space-y-2">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full" style={{ border:"1px solid rgba(59,130,246,0.35)", background:"rgba(59,130,246,0.08)" }}>
                  <span style={{ color: S.primary, fontSize:"0.6rem", letterSpacing:"0.3em", textTransform:"uppercase", fontWeight:600 }}>
                    Welcome to DiscoverArch
                  </span>
                </div>

                <h2 className="text-base sm:text-lg md:text-xl font-bold tracking-tight leading-snug" style={{ color:"#ffffff" }}>
                  Showcase Your Vision.<br />
                  <span className="rp-gradient-text">Elevate Your Architecture.</span>
                </h2>

                <p className="hidden sm:block" style={{ fontSize:"0.65rem", color:"rgba(255,255,255,0.5)", lineHeight:1.6, fontWeight:400 }}>
                  DiscoverArch empowers architects &amp; students worldwide – create portfolios, publish papers &amp; access 3D tools.
                </p>

                {/* Feature cards */}
                <div className="pt-1 space-y-1.5">
                  {[
                    { href:"/auth/signup", Icon:LayoutGrid, label:"Portfolio Builder", sub:"Free Lifetime • Custom URL & SSL", badge:"Free", color:S.primary, bg:"rgba(59,130,246,0.1)", border:"rgba(59,130,246,0.3)" },
                    { href:"mailto:contact.discoverarch@gmail.com?subject=Blog%20Submission", Icon:PenLine, label:"Publish Articles", sub:"Share Papers • Global Reach", badge:"500K", color:"#6EE7B7", bg:"rgba(16,185,129,0.1)", border:"rgba(16,185,129,0.35)" },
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
              <div className="relative z-10 space-y-2 pt-2 border-t border-white/10">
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

            {/* ── RIGHT COLUMN (EDITORIAL COMPETITION SHOWCASE) ── */}
            <div className="w-full md:w-[58%] bg-white text-slate-900 p-4 sm:p-5 md:p-6 flex flex-col justify-between relative overflow-hidden">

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
              <div className="space-y-2.5 pr-6 sm:pr-8">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[9.5px] font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    Upcoming Competition
                  </span>
                </div>

                <div>
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 leading-none mb-2">
                    THE SOCIAL HUB 2.0
                  </h1>
                  <p className="text-[10.5px] font-bold tracking-[0.2em] text-blue-600 uppercase mt-1">
                    Reimagining Community Spaces
                  </p>
                </div>

                <p className="text-[10.5px] sm:text-[11.5px] text-slate-600 leading-snug font-normal">
                  Reimagine inclusive community spaces that foster interaction, cultural exchange, and growth. Design socio-cultural environments for the future.
                </p>

                {/* Show Interest Form */}
                <div className="my-4">
                  <form onSubmit={handleNotify} className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email to get notified" 
                      className="bg-transparent border-none outline-none text-xs px-3 py-2 w-full text-slate-700 placeholder:text-slate-400"
                      required
                      disabled={subscribing}
                    />
                    <button type="submit" disabled={subscribing} className="bg-slate-900 hover:bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wide px-4 py-2 rounded-lg transition-colors whitespace-nowrap disabled:opacity-50">
                      {subscribing ? "Wait..." : "Notify Me"}
                    </button>
                  </form>
                  {message && <p className="text-xs mt-2 text-slate-600 font-medium">{message}</p>}
                </div>
              </div>

              {/* Key Timeline Info Bar */}
              <div className="flex flex-row items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2.5 mt-auto">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" style={{ color:"#3b82f6" }} />
                  <span>Launch Date: <strong className="text-slate-900 font-bold">To be announced</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-blue-600" />
                  <span className="flex items-center gap-1">
                    <strong className="text-blue-700 font-bold">Join Waitlist</strong>
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex items-center gap-2.5 pt-4">
                <Link href="/competitions/socialhub-2" onClick={handleClose}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: `linear-gradient(90deg, ${S.primary} 0%, #60a5fa 40%, ${S.secondary} 100%)`,
                    color: "#ffffff",
                    boxShadow: "0 4px 20px rgba(59,130,246,0.3)",
                  }}>
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    </>
  );
}

