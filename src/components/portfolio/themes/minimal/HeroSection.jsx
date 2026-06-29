// src/components/portfolio/themes/minimal/HeroSection.jsx
"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { MapPin, Briefcase, ArrowDown, Linkedin, ExternalLink } from "lucide-react";

const AVAIL = {
  available:           { text: "Available for work",    dot: "bg-emerald-400", ring: "ring-emerald-400/30", label: "text-emerald-400" },
  open:                { text: "Open to opportunities", dot: "bg-blue-400",    ring: "ring-blue-400/30",    label: "text-blue-400" },
  busy:                { text: "Currently busy",        dot: "bg-amber-400",   ring: "ring-amber-400/30",   label: "text-amber-400" },
  "prefer-not-to-say": { text: "",                      dot: "",               ring: "",                    label: "" },
};

export default function MinimalHeroSection({ portfolio, userProfile }) {
  const avail    = AVAIL[portfolio?.contactAvailability] || AVAIL["prefer-not-to-say"];
  const fullName = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ") || "Portfolio";
  const headline = portfolio?.headline || userProfile?.professionalTitle || "";
  const story    = portfolio?.story || userProfile?.bio || "";
  const avatar   = userProfile?.avatarUrl || userProfile?.profilePic;

  const scrollDown = () => {
    const el = document.querySelector("#about") || document.querySelector("#services") || document.querySelector("#projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Subtle parallax mouse follow for blob
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const blobX  = useSpring(useTransform(mouseX, [-500, 500], [-60, 60]), { stiffness: 40, damping: 20 });
  const blobY  = useSpring(useTransform(mouseY, [-500, 500], [-40, 40]), { stiffness: 40, damping: 20 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left - width / 2);
    mouseY.set(e.clientY - top - height / 2);
  };

  const stagger = (i) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="hero" onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">

      {/* Ambient gradient blobs */}
      <motion.div style={{ x: blobX, y: blobY }}
        className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
          x: blobX, y: blobY
        }}
      />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)" }}
      />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
      />

      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "72px 72px" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-24">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-16 lg:gap-24">

          {/* ── Left: Content ───────────────────────────────────────────── */}
          <div className="flex-1 max-w-2xl">
            {/* Availability badge */}
            {avail.text && (
              <motion.div {...stagger(0)} className="mb-8">
                <span className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm ${avail.label}`}>
                  <span className={`relative flex h-2 w-2`}>
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${avail.dot} opacity-75`} />
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${avail.dot}`} />
                  </span>
                  {avail.text}
                </span>
              </motion.div>
            )}

            {/* Name */}
            <motion.div {...stagger(1)}>
              <h1 className="text-[clamp(3rem,9vw,6.5rem)] font-black text-white leading-[0.95] tracking-tight mb-6">
                {fullName.split(" ").map((word, wi) => (
                  <span key={wi} className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, delay: 0.15 + wi * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </motion.div>

            {/* Headline */}
            {headline && (
              <motion.p {...stagger(3)}
                className="text-lg sm:text-xl text-white/50 font-medium leading-relaxed mb-8 max-w-lg">
                {headline}
              </motion.p>
            )}

            {/* Meta chips */}
            <motion.div {...stagger(4)} className="flex flex-wrap gap-2.5 mb-10">
              {userProfile?.currentLocation && (
                <span className="flex items-center gap-1.5 text-xs text-white/40 border border-white/[0.08] bg-white/[0.04] px-3.5 py-2 rounded-full font-medium">
                  <MapPin className="w-3 h-3" /> {userProfile.currentLocation}
                </span>
              )}
              {userProfile?.nameOfOrganisation && (
                <span className="flex items-center gap-1.5 text-xs text-white/40 border border-white/[0.08] bg-white/[0.04] px-3.5 py-2 rounded-full font-medium">
                  <Briefcase className="w-3 h-3" /> {userProfile.nameOfOrganisation}
                </span>
              )}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div {...stagger(5)} className="flex flex-wrap gap-3">
              <button
                onClick={() => { const el = document.querySelector("#contact"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}
                className="group relative px-7 py-3.5 bg-white text-black font-bold text-sm rounded-xl overflow-hidden hover:bg-white/90 transition-all hover:shadow-2xl hover:shadow-white/10 hover:-translate-y-0.5 active:translate-y-0">
                <span className="relative z-10">Get in Touch</span>
              </button>
              {userProfile?.socialLinks?.linkedin && (
                <a href={userProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-bold text-sm rounded-xl border border-white/10 transition-all hover:-translate-y-0.5 backdrop-blur-sm">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              )}
              <button
                onClick={() => { const el = document.querySelector("#projects"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}
                className="flex items-center gap-2 px-6 py-3.5 text-white/50 hover:text-white font-semibold text-sm transition-all hover:-translate-y-0.5">
                View Work <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </div>

          {/* ── Right: Avatar ────────────────────────────────────────────── */}
          {avatar && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex-shrink-0 relative hidden lg:block"
            >
              {/* Glow behind image */}
              <div className="absolute inset-0 rounded-3xl blur-3xl scale-105"
                style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.3) 0%, transparent 70%)" }} />
              {/* Frame */}
              <div className="relative w-[340px] h-[440px] rounded-3xl overflow-hidden ring-1 ring-white/10">
                <Image src={avatar} alt={fullName} fill className="object-cover" priority />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
              </div>
              {/* Floating name tag */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="absolute -bottom-4 -left-4 bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3">
                <p className="text-white font-bold text-sm">{fullName}</p>
                <p className="text-white/40 text-xs mt-0.5">{userProfile?.professionalTitle || "Architect"}</p>
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
          onClick={scrollDown}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/70 transition-colors group">
          <span className="text-[9px] font-bold uppercase tracking-[0.25em]">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
