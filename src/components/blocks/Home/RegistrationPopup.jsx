"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  FaInstagram, FaFacebookF, FaLinkedinIn,
  FaYoutube, FaTwitter, FaHashtag,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  Trophy,
  Award,
  Users,
  Globe,
  Download,
  Sparkles,
  ChevronRight,
  ExternalLink
} from "lucide-react";

const socials = [
  { href: "https://instagram.com/discoverarch",             Icon: FaInstagram,  label: "Instagram" },
  { href: "https://www.linkedin.com/company/discoverarch/", Icon: FaLinkedinIn, label: "LinkedIn" },
  { href: "https://www.youtube.com/@discoverarch",          Icon: FaYoutube,    label: "YouTube" },
  { href: "https://x.com/discoverarch",                     Icon: FaTwitter,    label: "X" },
  { href: "https://www.threads.com/@discoverarch",          Icon: FaHashtag,    label: "Threads" },
  { href: "https://www.facebook.com/discoverarch1",         Icon: FaFacebookF,  label: "Facebook" },
];


/* Stagger variants for right panel */
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 320, damping: 26 },
  },
};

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

  const handleDownloadBrief = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const a = document.createElement("a");
    a.href = "/assets/competitions/socialhub-2/the%20social%20hub%20brief%202.0.pdf";
    a.download = "The Social Hub 2.0 Brief.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto sm:overflow-hidden">
        {/* Cinematic Backdrop with soft blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 bg-[#02091a]/80 backdrop-blur-md"
          onClick={handleClose}
        />

        {/* Ambient Radial Blue Glow - Static, luxury, NO ROTATING SHAPES */}
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
          <div
            className="w-[700px] h-[700px] rounded-full opacity-60 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(29,78,216,0.18) 0%, rgba(37,99,235,0.08) 45%, transparent 70%)",
              filter: "blur(90px)",
            }}
          />
        </div>

        {/* Outer Modal Container with precision border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="relative w-full max-w-[1040px] rounded-[28px] sm:rounded-[32px] p-[1.5px] bg-gradient-to-r from-blue-600/40 via-blue-400/25 to-slate-200/80 shadow-[0_25px_80px_-15px_rgba(2,9,26,0.55),0_0_50px_rgba(29,78,216,0.2)] my-auto z-10"
        >
          {/* Main Modal Shell (Split Left Dark Navy + Right Crisp Light) */}
          <div className="relative w-full flex flex-col lg:flex-row rounded-[26.5px] sm:rounded-[30.5px] overflow-hidden bg-white">
            
            {/* Close Button (Upper right) */}
            <button
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-50 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-slate-100/90 hover:bg-slate-200 border border-slate-200/80 text-slate-500 hover:text-slate-900 transition-all duration-200 hover:rotate-90 shadow-sm"
            >
              <X size={16} />
            </button>

            {/* 
              ========================================================================
              LEFT COLUMN (Desktop Only) — SIGNATURE DARK NAVY & ROYAL BLUE
              (Inspired by AboutSectionOne & DiscoverArch AI)
              ========================================================================
            */}
            <div
              className="hidden lg:flex relative flex-col justify-between w-[43%] p-8 overflow-hidden shrink-0 text-white"
              style={{ background: "#02091a" }}
            >
              {/* Subtle architectural drafting grid */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.035]"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />

              {/* Subtle Diwali lights — warm gold within the DiscoverArch palette */}
              <div className="absolute top-0 left-8 right-8 h-px pointer-events-none bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
              <div className="absolute top-3 left-10 right-10 flex justify-between pointer-events-none opacity-80">
                {[0, 1, 2, 3, 4, 5, 6].map((light) => (
                  <span
                    key={light}
                    className="w-1.5 h-1.5 rounded-full bg-amber-300"
                    style={{ boxShadow: "0 0 10px 2px rgba(251,191,36,0.45)" }}
                  />
                ))}
              </div>

              {/* Ambient Blue Gradients (DiscoverArch AI aesthetic) */}
              <div
                className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(29,78,216,0.35) 0%, transparent 70%)",
                  filter: "blur(60px)",
                }}
              />
              <div
                className="absolute -bottom-20 -right-20 w-[300px] h-[300px] rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)",
                  filter: "blur(50px)",
                }}
              />

              {/* Top Row: Brand Header */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <img
                    src="/assets/ui/full_logo.png"
                    alt="DiscoverArch"
                    className="h-5 object-contain filter brightness-0 invert opacity-95"
                  />
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-bold tracking-[0.2em] uppercase border"
                    style={{
                      background: "linear-gradient(135deg, rgba(29,78,216,0.20), rgba(217,119,6,0.12))",
                      borderColor: "rgba(251,191,36,0.38)",
                      color: "#fcd34d",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    Edition 2.0
                  </span>
                </div>

                {/* 3D Architectural Visual Showcase Card */}
                <div
                  className="relative rounded-2xl overflow-hidden p-3 border shadow-2xl group transition-all duration-500"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
                    borderColor: "rgba(255,255,255,0.08)",
                  }}
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#030c22] flex items-center justify-center border border-white/5">
                    <img
                      src="/assets/competitions/socialhub-2/socialhub2.png"
                      alt="The Social Hub 2.0 Architectural Concept"
                      className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Floating Typology Pill */}
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-[#02091a]/80 backdrop-blur-md border border-white/10 text-[9px] font-mono tracking-wider uppercase text-blue-200">
                      Socio-Cultural Space
                    </div>

                    {/* Floating Prize Badge */}
                    <div
                      className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 px-3 py-1.5 rounded-lg shadow-lg backdrop-blur-md border"
                      style={{
                        background: "rgba(2,9,26,0.85)",
                        borderColor: "rgba(251,191,36,0.42)",
                      }}
                    >
                      <Trophy size={13} className="text-amber-400" />
                      <span className="text-[11px] font-bold text-white tracking-tight">₹20,000 INR</span>
                    </div>
                  </div>

                  {/* Architecture Subheading */}
                  <div className="mt-3 px-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3.5 h-[2px] rounded-full" style={{ background: "linear-gradient(90deg,#1d4ed8,#3b82f6)" }} />
                      <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-blue-400">
                        Design Competition
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      The Social Hub 2.0
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1 font-light">
                      Design transformative spaces rooted in heritage, community memory, and sustainable architecture.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Community Proof & Socials */}
              <div className="relative z-10 pt-6 mt-auto">
                <div
                  className="flex items-center gap-3 p-3 rounded-xl border backdrop-blur-sm mb-4"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    borderColor: "rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="flex -space-x-2.5">
                    <div className="w-7 h-7 rounded-full border-2 border-[#02091a] bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">S</div>
                    <div className="w-7 h-7 rounded-full border-2 border-[#02091a] bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">A</div>
                    <div className="w-7 h-7 rounded-full border-2 border-[#02091a] bg-cyan-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">R</div>
                    <div className="w-7 h-7 rounded-full border-2 border-[#02091a] bg-sky-700 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">K</div>
                    <div className="w-7 h-7 rounded-full border-2 border-[#02091a] bg-blue-500 flex items-center justify-center text-[9px] font-extrabold text-white shadow-sm">+2k</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">2,400+ Architects & Students</div>
                    <div className="text-[10px] text-slate-400">Participating from 25+ countries</div>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-slate-400">DiscoverArch</span>
                  <div className="flex items-center gap-3.5">
                    {socials.slice(0, 5).map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="text-slate-400 hover:text-blue-400 transition-colors duration-200 hover:scale-110"
                      >
                        <s.Icon size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 
              ========================================================================
              RIGHT COLUMN: CRISP EDITORIAL LIGHT THEME WITH BLUE ACCENTS
              (Inspired by AboutSectionOne's WhoWeAre & Bento Editorial Design)
              ========================================================================
            */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex-1 p-6 sm:p-8 lg:p-9 flex flex-col justify-between relative bg-white"
            >
              {/* Soft blue + Diwali-gold corner glow */}
              <div
                className="absolute -top-20 right-12 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(251,191,36,0.13) 0%, transparent 70%)", filter: "blur(18px)" }}
              />
              <div
                className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(219,234,254,0.45) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10">
                {/* Mobile Top Header (Brand Logo) */}
                <motion.div
                  variants={itemVariants}
                  className="flex lg:hidden items-center justify-between mb-4 pb-3 border-b border-slate-100 pr-10"
                >
                  <img
                    src="/assets/ui/full_logo.png"
                    alt="DiscoverArch"
                    className="h-4 sm:h-5 object-contain opacity-90"
                  />
                  <span className="text-[9px] font-bold tracking-[0.16em] uppercase text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    The Social Hub 2.0
                  </span>
                </motion.div>

                {/* Top Status & Category Badge */}
                <motion.div variants={itemVariants} className="flex items-center gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border"
                    style={{
                      background: "rgba(219,234,254,0.6)",
                      borderColor: "rgba(147,197,253,0.8)",
                      color: "#1d4ed8",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                    "REGISTRATIONS OPEN"
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-bold tracking-[0.22em] uppercase text-slate-400">
                    Architecture Competition
                  </span>
                </motion.div>

                {/* Competition Official Brand & Title */}
                <motion.div variants={itemVariants} className="mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src="/assets/competitions/socialhub-2/socialhub2_logo.png"
                      alt="The Social Hub 2.0"
                      className="h-10 sm:h-12 object-contain"
                    />
                  </div>
                  <div className="flex items-start gap-3 mt-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-1 self-stretch rounded-full bg-gradient-to-b from-blue-600 to-indigo-600 shrink-0" />
                    <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                      <span className="font-semibold text-slate-900 italic">
                        "Reimagine community spaces. Foster connection, inclusivity, and sustainable living."
                      </span>{" "}
                      Open to visionary students and architects worldwide. Submit your design for global recognition.
                    </p>
                  </div>
                </motion.div>

                {/* Diwali deadline extension announcement */}
                <motion.div
                  variants={itemVariants}
                  className="relative mb-5 overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-r from-amber-50 via-white to-orange-50 p-3.5 sm:p-4 shadow-[0_8px_24px_-18px_rgba(180,83,9,0.45)]"
                >
                  <div className="absolute -right-5 -top-7 h-24 w-24 rounded-full bg-amber-200/30 blur-2xl pointer-events-none" />
                  <div className="relative flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-600 shadow-sm">
                      <Sparkles size={17} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[9px] font-extrabold tracking-[0.2em] uppercase text-amber-700">
                          Diwali Special · Deadline Extended
                        </span>
                        <span className="h-1 w-1 rounded-full bg-amber-500" />
                        <span className="text-[9px] font-semibold tracking-wide text-amber-700/80">
                          A little more time to create
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold tracking-tight text-slate-900">
                        Registrations extended till <span className="text-amber-700">20 November 2026</span>
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* 
                  ====================================================================
                  Bento Stat Grid (Refined Light Editorial Style)
                  ====================================================================
                */}
                <motion.div variants={itemVariants} className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-6">
                  {/* Prize Pool */}
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all duration-300 group">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 shrink-0 group-hover:scale-110 transition-transform">
                      <Trophy size={15} />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        ₹20,000
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Prize Pool
                      </div>
                    </div>
                  </div>

                  {/* Certificates */}
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all duration-300 group">
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-700 shrink-0 group-hover:scale-110 transition-transform">
                      <Award size={15} />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        Certificates
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        All Participants
                      </div>
                    </div>
                  </div>

                  {/* Team Size */}
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all duration-300 group">
                    <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center text-sky-700 shrink-0 group-hover:scale-110 transition-transform">
                      <Users size={15} />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                        1–4 Members
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Team Size
                      </div>
                    </div>
                  </div>

                  {/* Global Jury */}
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all duration-300 group">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 group-hover:scale-110 transition-transform">
                      <Globe size={15} />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        Global Jury
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Elite Network
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* 
                ======================================================================
                CTA Action Buttons (Premium Royal Blue Gradient from AI & About)
                ======================================================================
              */}
              <motion.div variants={itemVariants} className="pt-2 relative z-10 mt-auto">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href="https://forms.gle/HU6abofnGRpLmepC9"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 shadow-[0_10px_25px_-5px_rgba(29,78,216,0.45)] group cursor-pointer"
                    style={{ background: "linear-gradient(110deg, #1d4ed8 0%, #2563eb 58%, #b7791f 140%)" }}
                  >
                    <span>Submit Your Entry</span>
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </a>

                  <button
                    type="button"
                    onClick={handleDownloadBrief}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 text-slate-700 font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <Download size={14} className="text-blue-600" />
                    <span>Brief (PDF)</span>
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3 text-[11px] text-slate-400">
                  <Link
                    href="/competitions/socialhub-2"
                    onClick={handleClose}
                    className="hover:text-blue-700 transition-colors flex items-center gap-1 group"
                  >
                    <span>Explore competition details & guidelines</span>
                    <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <button
                    onClick={handleClose}
                    className="hover:text-slate-600 transition-colors hidden sm:block"
                  >
                    Dismiss
                  </button>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
