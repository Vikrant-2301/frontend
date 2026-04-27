"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

// ─── Animation Variants ───────────────────────────────────────
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit:   { opacity: 0, transition: { duration: 0.3 } },
};

const modalVariants = {
  hidden:  { opacity: 0, scale: 0.95, y: 30, rotateX: 10 },
  visible: { 
    opacity: 1, 
    scale: 1,    
    y: 0,
    rotateX: 0,  
    transition: { type: "spring", damping: 30, stiffness: 150, delay: 0.1 } 
  },
  exit:    { opacity: 0, scale: 0.95, y: 20, transition: { ease: "easeInOut", duration: 0.2 } },
};

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 15, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: "easeOut" } },
};

// ─── Data ─────────────────────────────────────────────────────
const affectedServices = [
  { label: "Registration Portal",    status: "Offline" },
  { label: "Authentication (Login)", status: "Offline" },
  { label: "Blog Infrastructure",    status: "Degraded" },
  { label: "Certificate Generation", status: "Offline" },
];

const socialLinks = [
  { href: "https://instagram.com/discoverarch",             icon: <FaInstagram />,  label: "Instagram" },
  { href: "https://www.linkedin.com/company/discoverarch/", icon: <FaLinkedinIn />, label: "LinkedIn"  },
  { href: "https://www.youtube.com/@discoverarch",          icon: <FaYoutube />,    label: "YouTube"   },
  { href: "https://x.com/discoverarch",                     icon: <FaTwitter />,    label: "X"         },
];

// ─── Component ────────────────────────────────────────────────
export default function RegistrationPopup({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose();
  };

  return (
    /* ── Backdrop ── */
    <motion.div
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={handleClose}
      className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-2xl
                 flex items-center justify-center p-4 sm:p-6 perspective-1000"
    >
      {/*
        ── Modal shell ──
        Premium Dark Glassmorphic Design
      */}
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
        className="
          relative w-full max-w-[28rem] landscape:max-w-4xl
          bg-slate-950/80 backdrop-blur-xl
          rounded-[2rem] shadow-[0_0_80px_rgba(220,38,38,0.15)]
          border border-white/10
          overflow-hidden
          flex flex-col landscape:flex-row
        "
      >
        {/* Glow Effects */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-red-600/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />

        {/* ── Close button ── */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-6 right-6 p-2 rounded-full text-slate-400
                     hover:text-white hover:bg-white/10 transition-all z-30"
        >
          <FaTimes className="text-sm" />
        </button>

        {/* ══════════════════════════════════
            LEFT PANE / TOP PANE
            ══════════════════════════════════ */}
        <div className="relative flex flex-col landscape:w-[55%] p-8 sm:p-10 landscape:p-12 z-10">
          
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col h-full justify-center"
          >
            {/* Status Badge */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-red-400 text-[10px] font-bold uppercase tracking-[0.2em]">System Status</span>
                <span className="text-white text-xs font-medium">Active Incident</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeUp} className="space-y-4 mb-8">
              <h2 className="text-3xl sm:text-4xl landscape:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 tracking-tight leading-[1.1]">
                Service Disruption
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-sm">
                We are experiencing a temporary network outage. Our engineering team has identified the issue and is actively fixing it.
              </p>
            </motion.div>

            {/* Metrics/Status Grid */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 mt-auto">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Impact Level</p>
                <p className="text-slate-200 text-sm font-semibold">Critical Systems</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Current Status</p>
                <p className="text-slate-200 text-sm font-semibold">In Progress</p>
              </div>
            </motion.div>
            
          </motion.div>
        </div>

        {/* ══════════════════════════════════
            RIGHT PANE / BOTTOM PANE
            ══════════════════════════════════ */}
        <div className="relative flex flex-col landscape:w-[45%] bg-white/5 border-t landscape:border-t-0 landscape:border-l border-white/10 p-8 sm:p-10 landscape:p-12 z-10 backdrop-blur-md">
          
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col h-full justify-center gap-8"
          >
            {/* Affected Services List */}
            <motion.div variants={fadeUp} className="space-y-3">
              <h3 className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.15em] mb-4">
                Affected Endpoints
              </h3>
              <div className="space-y-2">
                {affectedServices.map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-slate-300 text-sm font-medium">{service.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${service.status === 'Offline' ? 'text-red-400' : 'text-orange-400'}`}>
                        {service.status}
                      </span>
                      <div className={`w-1.5 h-1.5 rounded-full ${service.status === 'Offline' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Actions & Socials */}
            <motion.div variants={fadeUp} className="mt-auto pt-4 space-y-6">
              
              <button onClick={handleClose}
                className="w-full py-4 rounded-xl bg-white text-slate-950 font-bold text-sm tracking-wide
                           transition-all hover:bg-slate-200 hover:scale-[1.02] active:scale-[0.98]
                           shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Acknowledge
              </button>

              <div className="flex flex-col items-center gap-3">
                <span className="text-slate-500 text-[10px] font-semibold uppercase tracking-widest">Live Updates</span>
                <div className="flex items-center gap-4">
                  {socialLinks.map((link, idx) => (
                    <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer"
                      className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>

            </motion.div>

          </motion.div>
        </div>

      </motion.div>
    </motion.div>
  );
}
