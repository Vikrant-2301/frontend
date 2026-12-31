"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const PAGE_HERO_BEAM_CSS = `
@keyframes daPageHeroBeamSweep {
  0%, 100% {
    transform: translate3d(-8%, -4%, 0) rotate(-24deg);
    opacity: 0.45;
  }
  50% {
    transform: translate3d(8%, 4%, 0) rotate(-21deg);
    opacity: 0.72;
  }
}
.da-page-hero-beam {
  animation: daPageHeroBeamSweep 14s ease-in-out infinite;
  will-change: transform, opacity;
}
@media (prefers-reduced-motion: reduce) {
  .da-page-hero-beam { animation: none; }
}
`;

/**
 * Premium dark architectural page header matching the DiscoverArch Footer aesthetic:
 * - Deep obsidian #02091a background
 * - Slow diagonal cobalt light beam
 * - Interactive pointer radial glow
 * - 72px fine architectural grid
 * - Two-tone white / slate editorial typography
 */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  children,
  className = "",
}) {
  const [pointer, setPointer] = useState({ x: 50, y: 40, active: false });
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (reduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  const isCentered = align === "center";

  return (
    <header
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className={`relative bg-[#02091a] text-slate-300 overflow-hidden border-b border-white/10 pt-32 pb-20 md:pt-40 md:pb-24 ${className}`}
    >
      <style dangerouslySetInnerHTML={{ __html: PAGE_HERO_BEAM_CSS }} />

      {/* Slow Diagonal Shaft of Ambient Light (matching Footer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 left-[-10%] w-[120%] h-[200%] da-page-hero-beam"
        style={{
          background:
            "linear-gradient(90deg, transparent 20%, rgba(59,130,246,0.12) 45%, rgba(147,197,253,0.18) 50%, rgba(59,130,246,0.10) 55%, transparent 80%)",
          filter: "blur(36px)",
        }}
      />

      {/* Interactive Pointer Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0.35,
          background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(37, 99, 235, 0.16), transparent 65%)`,
        }}
      />

      {/* Fine 72px Architectural Grid (matching Footer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Subtle Bottom Horizon Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
        style={{
          background: "linear-gradient(0deg, rgba(2,9,26,0.8) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={isCentered ? "max-w-3xl mx-auto text-center" : "max-w-3xl text-left"}>
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-md ${
                isCentered ? "mx-auto" : ""
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400">
                {eyebrow}
              </span>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08] text-white"
          >
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-slate-400 font-normal">{highlight}</span>
              </>
            )}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className={`mt-5 text-base sm:text-lg text-slate-400 leading-relaxed font-normal ${
                isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
              }`}
            >
              {subtitle}
            </motion.p>
          )}

          {children && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}
