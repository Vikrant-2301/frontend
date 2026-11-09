// src/components/blocks/Home/Banner.jsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import Image from "next/image";
import AsdBanner from "@/components/ui/asd";
import DiwaliOverlay from "@/components/blocks/Home/DiwaliOverlay";
import {
  ArrowRight,
  Layers,
  Trophy,
  Globe2,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";

/* ─── Rotating dynamic keywords (Zero line jumping) ────────── */
const dynamicWords = [
  "win global design challenges",
  "build verified 3D portfolios",
  "publish spatial discourse",
  "connect with 5,000+ creators",
];

/* ─── Key Metrics ──────────────────────────────────────────── */
const stats = [
  { value: "5,000+", label: "Architects & Students", icon: Users },
  { value: "25+",    label: "Global Countries",    icon: Globe2 },
  { value: "250+",   label: "Institutions & Unis", icon: GraduationCap },
  { value: "500K+",  label: "Community Reach",     icon: Sparkles },
];

export function Banner() {
  const containerRef = useRef(null);
  const badgeRef     = useRef(null);
  const logoRef      = useRef(null);
  const titleLine1   = useRef(null);
  const titleLine2   = useRef(null);
  const descRef      = useRef(null);
  const dynamicWordRef = useRef(null);
  const actionsRef   = useRef(null);
  const statsBarRef  = useRef(null);
  const glowOrb1Ref  = useRef(null);
  const glowOrb2Ref  = useRef(null);

  const [wordIndex, setWordIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  // Rotating subtitle words with GSAP flip animation
  useEffect(() => {
    const interval = setInterval(() => {
      if (!dynamicWordRef.current) return;

      gsap.to(dynamicWordRef.current, {
        y: -16,
        opacity: 0,
        duration: 0.32,
        ease: "power2.in",
        onComplete: () => {
          setWordIndex((prev) => (prev + 1) % dynamicWords.length);
          gsap.fromTo(
            dynamicWordRef.current,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" }
          );
        },
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  // Interactive mouse spotlight
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // GSAP Master Entrance & Ambient Loops
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Ambient Background Glow Orbs Breathing Loop
      gsap.to(glowOrb1Ref.current, {
        scale: 1.2,
        opacity: 0.65,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(glowOrb2Ref.current, {
        scale: 1.25,
        opacity: 0.55,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 1. Top floating badge reveal
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)" },
        0.15
      );

      // 2. Logo reveal with smooth scale
      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 20, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9 },
        0.3
      );

      // 3. Headline Line 1 reveal
      tl.fromTo(
        titleLine1.current,
        { opacity: 0, y: 35, skewY: 1.2 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.95 },
        0.45
      );

      // 4. Headline Line 2 reveal
      tl.fromTo(
        titleLine2.current,
        { opacity: 0, y: 35, skewY: 1.2 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.95 },
        0.6
      );

      // 5. Subtitle reveal
      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.75
      );

      // 6. Action buttons with bounce
      tl.fromTo(
        actionsRef.current?.children || [],
        { opacity: 0, y: 20, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.4)" },
        0.9
      );

      // 7. Stats bar reveal & stagger items
      tl.fromTo(
        statsBarRef.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.9 },
        1.05
      );

      // Magnetic hover on buttons
      const buttons = containerRef.current?.querySelectorAll(".magnetic-btn");
      buttons?.forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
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
      className="relative w-full h-[100svh] min-h-[600px] max-h-[1080px] overflow-hidden bg-[#030712] text-white flex flex-col justify-between select-none"
    >
      {/* ────────────────── 1. BACKGROUND SHADER & AMBIENT GLOWS ────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AsdBanner />
      </div>

      {/* Ambient Glowing Orbs for Rich Atmosphere (Mobile & Desktop) */}
      <div
        ref={glowOrb1Ref}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[320px] sm:h-[650px] rounded-full pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(circle, rgba(37, 99, 235, 0.18) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div
        ref={glowOrb2Ref}
        className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[280px] sm:w-[500px] h-[280px] sm:h-[500px] rounded-full pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 65%)",
          filter: "blur(50px)",
        }}
      />

      {/* Dynamic Mouse Spotlight Glow */}
      <div
        className="absolute z-[2] pointer-events-none transition-opacity duration-300 opacity-0 sm:opacity-80"
        style={{
          top: mousePos.y,
          left: mousePos.x,
          transform: "translate(-50%, -50%)",
          width: 550,
          height: 550,
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.09) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />

      {/* Top Vignette */}
      <div
        className="absolute inset-x-0 top-0 h-32 z-[3] pointer-events-none"
        style={{
          background: "linear-gradient(180deg, rgba(3, 7, 18, 0.9) 0%, transparent 100%)",
        }}
      />

      {/* Bottom Vignette */}
      <div
        className="absolute inset-x-0 bottom-0 h-36 z-[3] pointer-events-none"
        style={{
          background: "linear-gradient(0deg, rgba(3, 7, 18, 0.95) 0%, transparent 100%)",
        }}
      />

      {/* ────────────────── DIWALI FESTIVE OVERLAY ───────────────────────── */}
      <DiwaliOverlay />

      {/* ────────────────── 2. CENTER BALANCED HERO CLUSTER ─────────────── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 flex-1 flex flex-col items-center justify-center text-center pt-16 sm:pt-20 pb-4">

        {/* Micro Live Network Badge */}
        <div ref={badgeRef} style={{ opacity: 0 }} className="mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/25 bg-blue-950/40 backdrop-blur-xl shadow-[0_0_16px_rgba(59,130,246,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-blue-200/90 font-mono">
              Global Architecture Network
            </span>
          </div>
        </div>

        {/* Centered DiscoverArch Brand Emblem */}
        <div ref={logoRef} style={{ opacity: 0 }} className="mb-4 sm:mb-5">
          <div className="p-1.5 sm:p-2 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm shadow-inner inline-flex">
            <Image
              src="/assets/ui/full_logo.png"
              alt="DiscoverArch"
              width={220}
              height={54}
              className="object-contain w-auto h-7 sm:h-9 md:h-10"
              style={{
                filter: "brightness(0) invert(1)",
                opacity: 0.95,
              }}
              priority
            />
          </div>
        </div>

        {/* Symmetrical Master Headline */}
        <div className="w-full max-w-4xl mx-auto space-y-1 sm:space-y-1.5">
          <h1
            ref={titleLine1}
            style={{ opacity: 0 }}
            className="text-[clamp(1.85rem,4.4vw,3.6rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-white"
          >
            <span className="hidden sm:inline">Where Architecture&apos;s Next Generation</span>
            <span className="inline sm:hidden">
              Where Architecture&apos;s<br />Next Generation
            </span>
          </h1>

          <h2
            ref={titleLine2}
            style={{ opacity: 0 }}
            className="text-[clamp(1.85rem,4.4vw,3.6rem)] font-extrabold tracking-[-0.035em] leading-[1.12] text-white/55"
          >
            <span className="hidden sm:inline">Designs, Showcases & Connects.</span>
            <span className="inline sm:hidden">
              Designs, Showcases<br />& Connects.
            </span>
          </h2>
        </div>

        {/* Guaranteed Single-Line Subtitle (Fixed Height, No Jump) */}
        <div
          ref={descRef}
          style={{ opacity: 0 }}
          className="min-h-[28px] sm:min-h-[32px] flex items-center justify-center mt-3 sm:mt-5 max-w-xl sm:max-w-2xl mx-auto px-2"
        >
          <p className="text-xs sm:text-sm md:text-base text-white/60 font-normal leading-normal">
            DiscoverArch is the global ecosystem for architects and students to{" "}
            <span className="inline-block font-semibold text-white min-w-[190px] sm:min-w-[240px] text-left sm:text-center">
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

        {/* Apple-Style Action Buttons with Magnetic Feel */}
        <div
          ref={actionsRef}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none"
        >
          <Link
            href="/competitions"
            className="magnetic-btn btn-apple-glow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white"
          >
            <Trophy className="w-4 h-4 text-blue-100" />
            <span>Explore Competitions</span>
            <ArrowRight className="w-4 h-4 text-white/80" />
          </Link>

          <Link
            href="/auth/signup"
            className="magnetic-btn btn-apple-glass w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium"
          >
            <Layers className="w-4 h-4 text-white/70" />
            <span>Build Portfolio</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-medium border border-emerald-500/30">
              Free
            </span>
          </Link>
        </div>

      </div>

      {/* ────────────────── 3. BOTTOM METRICS BAR ─────────────────────────── */}
      <div
        ref={statsBarRef}
        style={{ opacity: 0 }}
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-4 sm:pb-6"
      >
        <div className="w-full rounded-2xl bg-white/[0.025] border border-white/[0.07] backdrop-blur-xl px-4 sm:px-6 py-3 sm:py-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 divide-y-0 sm:divide-y-0 md:divide-x divide-white/[0.06]">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className={`flex flex-col items-center text-center p-1.5 sm:p-2 ${
                    i > 0 ? "md:pl-4" : ""
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Icon className="w-3.5 h-3.5 text-blue-400/80 hidden sm:inline-block" />
                    <span className="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-white">
                      {s.value}
                    </span>
                  </div>
                  <span className="text-[9.5px] sm:text-[11px] font-medium text-white/45 tracking-wider uppercase">
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}

export default Banner;
