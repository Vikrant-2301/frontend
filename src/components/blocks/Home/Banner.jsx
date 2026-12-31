// src/components/blocks/Home/Banner.jsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import AsdBanner from "@/components/ui/asd";
import LensWordmark from "@/components/ui/lens-wordmark";
import BannerSnow from "@/components/ui/banner-snow";
import NewYearWordmark from "@/components/ui/NewYearWordmark";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Layers,
  Trophy,
} from "lucide-react";

/* ─── Rotating dynamic keywords (Zero line jumping) ────────── */
const dynamicWords = [
  "win global design challenges",
  "build verified 3D portfolios",
  "publish spatial discourse",
  "connect with fellow creators",
];

/* ─── Bottom Quick-Jump Studio Dock (Replaces static stats) ── */
const studioHighlights = [
  {
    tag: "Live Competition",
    title: "The Social Hub 2.0",
    shortLabel: "Compete",
    description: "Final jury & ₹20,000 prize pool",
    shortNote: "₹20K prizes",
    href: "/competitions",
    icon: Trophy,
    accent: "text-blue-400",
    dot: "bg-blue-400",
  },
  {
    tag: "Portfolio Studio",
    title: "Portfolio Builder",
    shortLabel: "Portfolio",
    description: "Verified architectural boards & CVs",
    shortNote: "Boards & CVs",
    href: "/auth/signup",
    icon: Layers,
    accent: "text-sky-400",
    dot: "bg-sky-400",
  },
  {
    tag: "Editorial & Archive",
    title: "Design Discourse",
    shortLabel: "Discourse",
    description: "Essays, briefs & past winners",
    shortNote: "Essays & briefs",
    href: "/blog",
    icon: BookOpen,
    accent: "text-indigo-300",
    dot: "bg-indigo-400",
  },
];

const HERO_BEAM_CSS = `
@keyframes daHeroBeamSweep {
  0%, 100% {
    transform: translate3d(-6%, 0, 0) rotate(-14deg);
    opacity: 0.45;
  }
  50% {
    transform: translate3d(6%, 0, 0) rotate(-11deg);
    opacity: 0.78;
  }
}
.da-hero-beam {
  animation: daHeroBeamSweep 16s ease-in-out infinite;
  will-change: transform, opacity;
}
@media (prefers-reduced-motion: reduce) {
  .da-hero-beam {
    animation: none;
  }
}
`;

export function Banner() {
  const containerRef = useRef(null);
  const badgeRef = useRef(null);
  const wordmarkRef = useRef(null);
  const titleLine1 = useRef(null);
  const titleLine2 = useRef(null);
  const descRef = useRef(null);
  const dynamicWordRef = useRef(null);
  const actionsRef = useRef(null);
  const dockRef = useRef(null);
  const glowOrb1Ref = useRef(null);
  const glowOrb2Ref = useRef(null);
  const spotlightRef = useRef(null);

  const [wordIndex, setWordIndex] = useState(0);

  // Rotating subtitle words with GSAP flip animation
  useEffect(() => {
    const interval = setInterval(() => {
      if (!dynamicWordRef.current) return;

      gsap.to(dynamicWordRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setWordIndex((prev) => (prev + 1) % dynamicWords.length);
          gsap.fromTo(
            dynamicWordRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
          );
        },
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  // Interactive mouse spotlight (updates DOM directly without React re-renders)
  const handleMouseMove = (e) => {
    if (!containerRef.current || !spotlightRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  // GSAP Master Entrance & Ambient Loops
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      gsap.to(glowOrb1Ref.current, {
        scale: 1.18,
        opacity: 0.65,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(glowOrb2Ref.current, {
        scale: 1.22,
        opacity: 0.55,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -16, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.6)" },
        0.1
      );

      tl.fromTo(
        wordmarkRef.current,
        { opacity: 0, y: 20, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9 },
        0.2
      );

      tl.fromTo(
        titleLine1.current,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.85 },
        0.35
      );

      tl.fromTo(
        titleLine2.current,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.85 },
        0.48
      );

      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.75 },
        0.62
      );

      tl.fromTo(
        actionsRef.current?.children || [],
        { opacity: 0, y: 16, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.1, ease: "back.out(1.4)" },
        0.75
      );

      tl.fromTo(
        dockRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.85 },
        0.9
      );

      // Magnetic hover on buttons
      const buttons = containerRef.current?.querySelectorAll(".magnetic-btn");
      buttons?.forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
          gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[100svh] overflow-hidden bg-[#02091a] text-white flex flex-col justify-between select-none"
    >
      <style dangerouslySetInnerHTML={{ __html: HERO_BEAM_CSS }} />

      {/* ────────────────── 1. BACKGROUND SHADER, BEAM & GLOWS ────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AsdBanner />
      </div>

      {/* Diagonal Shaft of Ambient Light matching Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 left-[-10%] w-[120%] h-[180%] z-[1] da-hero-beam"
        style={{
          background:
            "linear-gradient(90deg, transparent 20%, rgba(59,130,246,0.10) 45%, rgba(147,197,253,0.16) 50%, rgba(59,130,246,0.08) 55%, transparent 80%)",
          filter: "blur(42px)",
        }}
      />

      {/* Ambient Glowing Orbs */}
      <div
        ref={glowOrb1Ref}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[680px] h-[320px] sm:h-[680px] rounded-full pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.20) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 70%)",
          filter: "blur(64px)",
        }}
      />

      <div
        ref={glowOrb2Ref}
        className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[280px] sm:w-[520px] h-[280px] sm:h-[520px] rounded-full pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 65%)",
          filter: "blur(52px)",
        }}
      />

      {/* Dynamic Mouse Spotlight Glow */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 z-[2] pointer-events-none transition-opacity duration-300 opacity-0 sm:opacity-90"
        style={{
          transform: "translate3d(-1000px, -1000px, 0) translate(-50%, -50%)",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.14) 0%, transparent 65%)",
          filter: "blur(44px)",
        }}
      />

      {/* Top & Bottom Vignettes */}
      <div
        className="absolute inset-x-0 top-0 h-32 z-[3] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(2, 9, 26, 0.9) 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-36 z-[3] pointer-events-none"
        style={{
          background:
            "linear-gradient(0deg, rgba(2, 9, 26, 0.96) 0%, transparent 100%)",
        }}
      />

      {/* Interactive Snowfall + Cursor Wake + Bottom Collected Snowdrift */}
      <BannerSnow />

      {/* ────────────────── 2. CENTER BALANCED HERO CLUSTER ─────────────── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 flex-1 flex flex-col items-center justify-center text-center pt-24 sm:pt-28 pb-4 sm:pb-6">
        {/* Micro Live Network Badge */}
        <div ref={badgeRef} style={{ opacity: 0 }} className="mb-5 sm:mb-4">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-400/25 bg-blue-950/45 backdrop-blur-xl shadow-[0_0_20px_rgba(59,130,246,0.18)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-blue-200/90 font-mono">
              Global Architecture Network
            </span>
          </div>
        </div>

        {/* Interactive Glowing DiscoverArch Lens Wordmark (No dark mist box over grid) */}
        <div
          ref={wordmarkRef}
          style={{ opacity: 0 }}
          className="w-full max-w-xl sm:max-w-2xl mx-auto mb-4 sm:mb-4"
        >
          <NewYearWordmark>
            <LensWordmark
              text="discoverarch"
              backgroundColor="transparent"
              mist={0}
              blur={0.12}
              inset={1}
              lensSize={115}
              color="#FFFFFF"
              midColor="rgba(219, 234, 254, 0.92)"
              bottomColor="rgba(96, 165, 250, 0.82)"
              outlineColor="rgba(147, 197, 253, 0.95)"
              glassColor="rgba(59, 130, 246, 0.16)"
              glowColor="rgba(147, 197, 253, 0.5)"
              font={{ fontFamily: "Raisah", fontWeight: 500, letterSpacing: "-0.02em" }}
              showGuides={false}
              align="center"
            />
          </NewYearWordmark>
        </div>

        {/* Symmetrical Master Headline */}
        <div className={`${spaceGrotesk.className} w-full max-w-3xl mx-auto space-y-0.5`}>
          <h1
            ref={titleLine1}
            style={{ opacity: 0 }}
            className="[text-wrap:balance] sm:[text-wrap:wrap] text-[clamp(1.6rem,7.4vw,2.1rem)] sm:text-[clamp(1.35rem,2.6vw,2.15rem)] font-medium tracking-[-0.02em] leading-[1.2] text-white/95"
          >
            Where Architecture&apos;s Next Generation
          </h1>

          <h2
            ref={titleLine2}
            style={{ opacity: 0 }}
            className="[text-wrap:balance] sm:[text-wrap:wrap] mt-1.5 sm:mt-0 text-[clamp(1.25rem,5.6vw,1.6rem)] sm:text-[clamp(1.35rem,2.6vw,2.15rem)] font-normal tracking-[-0.02em] leading-[1.2] text-blue-200/65"
          >
            Designs, Showcases &amp; Connects.
          </h2>
        </div>

        {/* Guaranteed Single-Line Subtitle */}
        <div
          ref={descRef}
          style={{ opacity: 0 }}
          className="min-h-[28px] sm:min-h-[32px] flex items-center justify-center mt-5 sm:mt-4 max-w-xl sm:max-w-2xl mx-auto px-2"
        >
          <p className="text-[13px] sm:text-sm md:text-base text-slate-300/75 font-normal leading-relaxed sm:leading-normal">
            An ecosystem built for architects and students to{" "}
            <span className="block sm:inline-block mt-1 sm:mt-0 text-[15px] sm:text-[length:inherit] font-semibold text-white sm:min-w-[240px] text-center">
              <span
                ref={dynamicWordRef}
                className="inline-block text-blue-300"
                suppressHydrationWarning
              >
                {dynamicWords[wordIndex]}
              </span>
            </span>
          </p>
        </div>

        {/* Action Buttons with Magnetic Feel */}
        <div
          ref={actionsRef}
          className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none"
        >
          <Link
            href="/competitions"
            data-snow-surface="pill"
            className="magnetic-btn btn-apple-glow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-sm font-semibold text-white"
          >
            <Trophy className="w-4 h-4 text-blue-100" />
            <span>Explore Competitions</span>
            <ArrowRight className="w-4 h-4 text-white/80" />
          </Link>

          <Link
            href="/auth/signup"
            data-snow-surface="pill"
            className="magnetic-btn btn-apple-glass w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-sm font-medium"
          >
            <Layers className="w-4 h-4 text-white/75" />
            <span>Build Portfolio</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-medium border border-emerald-500/30">
              Free
            </span>
          </Link>
        </div>
      </div>

      {/* ────────────────── 3. STUDIO QUICK-JUMP DOCK ──────────────────────── */}
      <div
        ref={dockRef}
        style={{ opacity: 0 }}
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-14 sm:pb-7"
      >
        {/* Mobile: compact 3-up tiles (no snow caps, keeps the hero on one screen) */}
        <nav aria-label="Quick links" className="grid grid-cols-3 gap-2 sm:hidden">
          {studioHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="flex min-w-0 flex-col items-center gap-1 rounded-2xl border border-white/[0.09] bg-white/[0.04] backdrop-blur-xl px-1.5 py-3 text-center active:scale-[0.97] active:bg-white/[0.09] transition"
              >
                <span className="mb-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.06]">
                  <Icon aria-hidden="true" className={`w-4 h-4 ${item.accent}`} />
                </span>
                <span className="text-[12.5px] font-semibold leading-tight text-white">
                  {item.shortLabel}
                </span>
                <span className="text-[10.5px] leading-tight text-slate-400">
                  {item.shortNote}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Tablet & desktop: original cards */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3.5">
          {studioHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                data-snow-surface="card"
                className="group relative flex items-center justify-between gap-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-blue-400/35 hover:bg-white/[0.06] backdrop-blur-xl px-4 py-3.5 transition-all duration-300 shadow-[0_8px_28px_rgba(0,0,0,0.3)]"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-blue-400/30 transition-colors">
                    <Icon className={`w-4 h-4 ${item.accent}`} />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                      <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white truncate mt-0.5">
                      {item.title}
                    </p>
                    <p className="text-[11.5px] text-slate-400 truncate">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Banner;