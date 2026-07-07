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
  Heart, Globe, ShieldCheck, Users, Trophy, Star, Zap, CheckCircle2,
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

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};
const row = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } },
};

const mobileFeatures = [
  { icon: <CheckCircle2 size={9} />, label: "Custom URL" },
  { icon: <CheckCircle2 size={9} />, label: "Global Audience" },
  { icon: <CheckCircle2 size={9} />, label: "No Paywalls" },
];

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

  const lv = {
    hidden: { opacity: 0, scale: 0.96, y: 16 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, scale: 0.97, transition: { duration: 0.16 } },
  };
  const pv = {
    hidden: { y: "100%" },
    visible: { y: 0, transition: { type: "spring", damping: 38, stiffness: 340 } },
    exit: { y: "100%", transition: { duration: 0.16, ease: "easeIn" } },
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
        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
        onClick={handleClose}
      />

      {/* Modal */}
      <motion.div
        variants={isLandscape ? lv : pv}
        initial="hidden" animate="visible" exit="exit"
        className="relative z-10 flex flex-col bg-white overflow-hidden"
        style={{
          width: isLandscape ? "min(980px,97vw)" : "100%",
          height: isLandscape ? "auto" : undefined,
          maxHeight: isLandscape ? "97vh" : "97dvh",
          borderRadius: isLandscape ? "20px" : "20px 20px 0 0",
          boxShadow: isLandscape
            ? "0 0 0 1px rgba(0,0,0,0.07), 0 24px 80px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.08)"
            : "0 -2px 0 rgba(0,0,0,0.05), 0 -12px 60px rgba(0,0,0,0.16)",
        }}
      >
        {/* Portrait handle */}
        {!isLandscape && (
          <div className="flex justify-center pt-2.5 pb-0.5 shrink-0">
            <div className="w-9 h-[3px] rounded-full bg-slate-200" />
          </div>
        )}

        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-3.5 right-3.5 z-50 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-150"
          style={{ background: "rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.08)" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,0,0,0.13)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.07)"; }}
          aria-label="Close"
        >
          <X size={13} className="text-slate-500" />
        </button>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-5 h-5 rounded-full border-[1.5px] border-slate-200 border-t-slate-400 animate-spin" />
          </div>
        ) : (
          <motion.div
            variants={stagger} initial="hidden" animate="show"
            className="flex-1 flex flex-col"
            style={{ padding: isLandscape ? "20px 24px 18px" : "12px 14px 16px" }}
          >

            {/* TOP BAR */}
            <motion.div variants={row} className="flex items-center justify-between mb-2.5">
              <img src="/assets/ui/full_logo.png" alt="DiscoverArch" className="h-3.5 w-auto opacity-55" />
              <div
                className="flex items-center gap-1.5 px-2 py-0.5 rounded-full"
                style={{ background: "#fffbeb", border: "1px solid #fcd34d" }}
              >
                <span className="w-[4px] h-[4px] rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[8.5px] font-semibold text-amber-600 tracking-[0.07em]">Jury Reviewing</span>
              </div>
            </motion.div>

            {/* COMPETITION HERO CARD */}
            <motion.div variants={row} className="mb-2.5">
              <div
                className="relative overflow-hidden rounded-xl"
                style={{
                  background: "linear-gradient(135deg,#06060f 0%,#0e1128 35%,#130d2e 65%,#0a0f1e 100%)",
                  padding: isLandscape ? "18px 22px" : "12px 14px",
                }}
              >
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px,transparent 1px)", backgroundSize: "16px 16px" }} />
                <div className="absolute top-0 right-0 w-56 h-56 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(99,102,241,0.25) 0%,transparent 60%)" }} />
                <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(139,92,246,0.16) 0%,transparent 70%)" }} />

                <div className="relative z-10">
                  <p className="text-[7px] font-bold tracking-[0.28em] uppercase mb-1.5" style={{ color: "rgba(165,180,252,0.5)" }}>
                    Dream Dwelling Competition
                  </p>

                  <div className={isLandscape ? "flex items-center justify-between gap-6" : ""}>
                    <div className={isLandscape ? "flex-1" : ""}>
                      <h2
                        className="font-black tracking-tight leading-none mb-1.5"
                        style={{
                          fontSize: isLandscape ? "38px" : "26px",
                          background: "linear-gradient(140deg,#ffffff 0%,rgba(255,255,255,0.82) 55%,rgba(165,180,252,0.92) 100%)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                        }}
                      >
                        ARCHITOPIA 2.0
                      </h2>

                      {!isLandscape && (
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[9.5px] leading-[1.4]" style={{ color: "rgba(255,255,255,0.38)" }}>
                            Jury reviewing · Results{" "}
                            <span style={{ color: "rgba(165,180,252,0.85)", fontWeight: 600 }}>Aug 16, 2026</span>
                          </p>
                          <div className="flex items-center gap-2 shrink-0">
                            <Link href="/competitions/architopia-2" onClick={handleClose}
                              className="flex items-center gap-0.5 text-[9.5px] font-semibold text-white/55 hover:text-white/90 transition-colors duration-150 group whitespace-nowrap">
                              Details <ArrowUpRight size={8} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                            </Link>
                            <span style={{ color: "rgba(255,255,255,0.18)" }}>·</span>
                            <Link href="/competitions/get-certificate" onClick={handleClose}
                              className="text-[9.5px] font-semibold hover:opacity-80 transition-opacity duration-150 whitespace-nowrap"
                              style={{ color: "rgba(165,180,252,0.75)" }}>
                              Certificate
                            </Link>
                          </div>
                        </div>
                      )}

                      {isLandscape && (
                        <p className="text-[11px] leading-[1.55]" style={{ color: "rgba(255,255,255,0.4)", maxWidth: "420px" }}>
                          Registrations are closed. Our global jury is reviewing all submissions. Results on{" "}
                          <span style={{ color: "rgba(165,180,252,0.9)", fontWeight: 600 }}>August 16, 2026</span>.
                        </p>
                      )}
                    </div>

                    {isLandscape && (
                      <div className="shrink-0 flex items-center gap-2">
                        <Link href="/competitions/architopia-2" onClick={handleClose}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-semibold text-white transition-all duration-150 whitespace-nowrap"
                          style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.13)" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.16)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}>
                          View Details <ArrowUpRight size={10} />
                        </Link>
                        <Link href="/competitions/get-certificate" onClick={handleClose}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 whitespace-nowrap"
                          style={{ color: "rgba(165,180,252,0.85)", border: "1px solid rgba(165,180,252,0.22)" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "rgba(165,180,252,0.07)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                          Certificate
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* BELIEF STATEMENT */}
            <motion.div variants={row} className="mb-2.5">
              <div
                className="relative overflow-hidden rounded-xl"
                style={{
                  background: "linear-gradient(135deg,#f5f3ff 0%,#ede9fe 50%,#faf5ff 100%)",
                  border: "1.5px solid rgba(139,92,246,0.18)",
                  padding: isLandscape ? "14px 18px" : "10px 12px",
                }}
              >
                <div className="absolute top-0 right-0 w-36 h-36 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(167,139,250,0.18) 0%,transparent 70%)", transform: "translate(30%,-30%)" }} />

                <div className="relative z-10">
                  {isLandscape ? (
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 mb-2">
                        <div
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full"
                          style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)" }}
                        >
                          <Heart size={8} className="text-violet-500" />
                          <span className="text-[7.5px] font-black tracking-[0.18em] uppercase text-violet-600">Our Belief</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className="font-black leading-[1.18] mb-1.5"
                          style={{
                            fontSize: "17px",
                            background: "linear-gradient(135deg,#4c1d95 0%,#6d28d9 50%,#7c3aed 100%)",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                          }}
                        >
                          While other organizations profit from students, we exist to serve them.
                        </p>
                        <p className="text-[11px] leading-[1.6] text-slate-500 font-medium mb-2">
                          Architecture education already demands so much — time, creativity, and resources. We believe your portfolio should never be limited by your budget. That&apos;s why portfolio builder on DiscoverArch is{" "}
                          <strong className="text-violet-700 font-black">free, forever</strong>{" "}
                          — no trials, no hidden fees, no expiry date.
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1">
                          {[
                            { icon: <CheckCircle2 size={11} />, label: "Custom portfolio URL" },
                            { icon: <CheckCircle2 size={11} />, label: "Publish to global audience" },
                            { icon: <CheckCircle2 size={11} />, label: "No paywalls. No subscriptions." },
                          ].map((f, i) => (
                            <div key={i} className="flex items-center gap-1.5">
                              <span className="text-emerald-500 shrink-0">{f.icon}</span>
                              <span className="text-[10px] text-slate-600 font-medium">{f.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <div
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full shrink-0"
                          style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)" }}
                        >
                          <Heart size={7} className="text-violet-500" />
                          <span className="text-[7px] font-black tracking-[0.15em] uppercase text-violet-600">Our Belief</span>
                        </div>
                      </div>
                      <p
                        className="font-black leading-[1.2] mb-2"
                        style={{
                          fontSize: "13px",
                          background: "linear-gradient(135deg,#4c1d95 0%,#6d28d9 50%,#7c3aed 100%)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                        }}
                      >
                        We exist to serve students, not profit from them.
                      </p>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {mobileFeatures.map((f, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                            style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.18)" }}
                          >
                            <span className="text-emerald-500 shrink-0">{f.icon}</span>
                            <span className="text-[8.5px] text-slate-600 font-semibold">{f.label}</span>
                          </div>
                        ))}
                        <span className="text-[8.5px] font-black text-violet-600 ml-0.5">Free forever ✦</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* SECTION LABEL */}
            <motion.div variants={row} className="flex items-center gap-3 mb-2">
              <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-slate-400">What&apos;s New</span>
              <div className="flex-1 h-px bg-slate-100" />
              <span
                className="text-[7px] font-black tracking-[0.15em] uppercase px-2 py-0.5 rounded-full"
                style={{ background: "#dbeafe", color: "#1d4ed8" }}
              >
                Just Launched
              </span>
            </motion.div>

            {/* FEATURE CARDS */}
            <motion.div
              variants={row}
              className={isLandscape ? "grid grid-cols-2 gap-2.5 mb-3" : "flex flex-col gap-1.5 mb-2.5"}
            >
              {/* Portfolio Builder */}
              <Link
                href="/auth/signup"
                className="group flex items-center gap-2.5 rounded-xl border border-slate-100 cursor-pointer transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg,#fafafe 0%,#f5f3ff 100%)",
                  padding: isLandscape ? "12px" : "10px 12px",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#c7d2fe";
                  e.currentTarget.style.background = "linear-gradient(135deg,#f5f3ff 0%,#ede9fe 100%)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(99,102,241,0.1)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "#f1f5f9";
                  e.currentTarget.style.background = "linear-gradient(135deg,#fafafe 0%,#f5f3ff 100%)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg,#818cf8,#6366f1)", boxShadow: "0 3px 10px rgba(99,102,241,0.3)" }}
                >
                  <LayoutGrid size={14} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold text-slate-800">Portfolio Builder</span>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-[6.5px] font-black tracking-[0.15em] uppercase px-1.5 py-0.5 rounded-full" style={{ background: "#e0e7ff", color: "#4f46e5" }}>
                        Free Forever
                      </span>
                      <ArrowUpRight size={10} className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "#4f46e5" }} />
                    </div>
                  </div>
                  {isLandscape && (
                    <>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed mb-1.5 mt-0.5">
                        Showcase your work to studios, juries &amp; firms. Hosted, published, completely free for life.
                      </p>
                      <div className="flex items-center gap-3">
                        {[[Globe, "Custom URL"], [ShieldCheck, "SSL Secure"], [Zap, "Instant"]].map(([Icon, label], i) => (
                          <div key={i} className="flex items-center gap-1">
                            <Icon size={8} style={{ color: "#818cf8" }} />
                            <span className="text-[8.5px] text-slate-400 font-medium">{label}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {!isLandscape && (
                    <div className="flex items-center gap-2.5 mt-0.5">
                      {[[Globe, "Custom URL"], [ShieldCheck, "SSL"], [Zap, "Instant"]].map(([Icon, label], i) => (
                        <div key={i} className="flex items-center gap-1">
                          <Icon size={7} style={{ color: "#818cf8" }} />
                          <span className="text-[8px] text-slate-400 font-medium">{label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Link>

              {/* Blog Publishing */}
              <a
                href="mailto:contact.discoverarch@gmail.com?subject=Blog%20Submission%20-%20DiscoverArch"
                className="group flex items-center gap-2.5 rounded-xl border border-slate-100 transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg,#f9fffe 0%,#f0fdf9 100%)",
                  padding: isLandscape ? "12px" : "10px 12px",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#a7f3d0";
                  e.currentTarget.style.background = "linear-gradient(135deg,#f0fdf9 0%,#dcfce7 100%)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(16,185,129,0.1)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "#f1f5f9";
                  e.currentTarget.style.background = "linear-gradient(135deg,#f9fffe 0%,#f0fdf9 100%)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg,#34d399,#10b981)", boxShadow: "0 3px 10px rgba(16,185,129,0.28)" }}
                >
                  <PenLine size={14} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold text-slate-800">Publish Your Writing</span>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-[6.5px] font-black tracking-[0.15em] uppercase px-1.5 py-0.5 rounded-full" style={{ background: "#d1fae5", color: "#059669" }}>
                        Open
                      </span>
                      <ArrowUpRight size={10} className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "#10b981" }} />
                    </div>
                  </div>
                  {isLandscape && (
                    <>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed mb-1.5 mt-0.5">
                        Submit articles, research &amp; insights. Reach 500K+ architecture students and professionals globally.
                      </p>
                      <div className="flex items-center gap-3">
                        {[[Users, "500K+ Reach"], [Trophy, "Credited"], [Star, "Featured"]].map(([Icon, label], i) => (
                          <div key={i} className="flex items-center gap-1">
                            <Icon size={8} style={{ color: "#34d399" }} />
                            <span className="text-[8.5px] text-slate-400 font-medium">{label}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {!isLandscape && (
                    <div className="flex items-center gap-2.5 mt-0.5">
                      {[[Users, "500K+ Reach"], [Trophy, "Credited"], [Star, "Featured"]].map(([Icon, label], i) => (
                        <div key={i} className="flex items-center gap-1">
                          <Icon size={7} style={{ color: "#34d399" }} />
                          <span className="text-[8px] text-slate-400 font-medium">{label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            </motion.div>

            {/* FOOTER */}
            <motion.div variants={row}>
              <div
                className="flex items-center justify-between gap-4 pt-2.5"
                style={{ borderTop: "1px solid #f1f5f9" }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-5 h-5 rounded-full overflow-hidden"
                        style={{ border: "1.5px solid white", boxShadow: "0 0 0 1px rgba(0,0,0,0.05)" }}>
                        <img src={"https://api.dicebear.com/7.x/avataaars/svg?seed=Arch" + i + "&backgroundColor=b6e3f4"} alt="" className="w-full h-full" />
                      </div>
                    ))}
                  </div>
                  <span className="text-[9px] font-medium text-slate-400">2,500+ architects</span>
                  <div className="hidden sm:flex items-center gap-2">
                    {socials.map(s => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                        aria-label={s.label}
                        className="text-[10px] text-slate-300 hover:text-slate-500 transition-colors duration-150">
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-all duration-150"
                  style={{ border: "1px solid #e2e8f0" }}
                >
                  Dismiss
                </button>
              </div>
            </motion.div>

          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
