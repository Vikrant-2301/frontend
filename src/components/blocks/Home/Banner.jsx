// src/components/blocks/Home/Banner.jsx

"use client";

import React from "react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
// Import the background component from asd.jsx
// Renaming default import to avoid conflicts
import AsdBanner from "@/components/ui/asd";
import { ReactTyped } from "react-typed";

function NavLink({ children, href, gradient }) {
  const linkRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;

    const handleMouseEnter = () => {
      setIsHovered(true);
      gsap.to(link, {
        scale: 1.05,
        rotationX: -2,
        z: 20,
        filter: "brightness(1.2) saturate(1.3)",
        textShadow: "0 5px 20px rgba(255,255,255,0.2)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      gsap.to(link, {
        scale: 1,
        rotationX: 0,
        z: 0,
        filter: "brightness(1) saturate(1)",
        textShadow: "0 0 0px rgba(255,255,255,0)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    link.addEventListener("mouseenter", handleMouseEnter);
    link.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      link.removeEventListener("mouseenter", handleMouseEnter);
      link.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    // --- MODIFICATION: Removed <a> tag, passHref, and legacyBehavior ---
    // All props (ref, className, style) are now on the <Link> component
    <Link
      href={href}
      ref={linkRef}
      className={`block text-6xl sm:text-7xl md:text-8xl lg:text-8xl font-black leading-tight cursor-pointer transform-gpu mb-2`}
      style={{
        background: gradient,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
    >
      {children}
    </Link>
  );
}

export function Banner() {
  const heroTextRef = useRef(null);
  const navRef = useRef(null);
  const ctaRef = useRef(null);

  const navLinks = [
    {
      text: "DESIGN",
      href: "/competitions",
      gradient: "linear-gradient(135deg, #ffffff, #cccccc)",
    },
    {
      text: "SHOWCASE",
      href: "/featured",
      gradient: "linear-gradient(135deg, #ffffff, #cccccc)",
    },
    {
      text: "LEARN",
      href: "/products",
      gradient: "linear-gradient(135deg, #ffffff, #cccccc)",
    },
    {
      text: "CONNECT",
      href: "/about",
      gradient: "linear-gradient(135deg, #ffffff, #cccccc)",
    },
  ];

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: { duration: 1.2, ease: "power3.out" },
    });
    tl.to(heroTextRef.current, { opacity: 1, y: 0, delay: 0.2 })
      .to(navRef.current, { opacity: 1, y: 0 }, "-=0.6")
      .to(ctaRef.current, { opacity: 1, y: 0 }, "-=0.6");
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100svh" }}
    >
      {/* ── Shader Background ─────────────────────────────── */}
      <div className="absolute inset-0  z-0">
        <AsdBanner />
      </div>

      {/* ── Gradient overlays ─────────────────────────────── */}
      {/* Top fade (nav legibility) */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,8,23,0.72) 0%, rgba(2,8,23,0.0) 22%, rgba(2,8,23,0.0) 55%, rgba(2,8,23,0.82) 100%)",
        }}
      />
      {/* Left atmospheric depth */}
      <div
        className="absolute inset-0  pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 0% 55%, rgba(2,8,23,0.55) 0%, transparent 70%)",
        }}
      />

      {/* ---
            Main content wrapper
            MODIFICATION: Replaced `md:justify-between` with `landscape:justify-between`
            --- */}
      <div className="relative z-10 flex flex-col h-full landscape:justify-between px-6 md:px-10 pt-24 md:pt-28 pb-6 md:pb-10 text-white">
        {/* Child 1: Top Text */}
        <div
          ref={heroTextRef}
          className="opacity-0 text-left"
          style={{ transform: "translateY(30px)" }}
        >
          <div className="text-gray-100 text-sm md:text-base uppercase tracking-wider font-bold [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            A GLOBAL PLATFORM FOR{" "}
            <ReactTyped
              strings={[
                "ARCHITECTURE",
                "CREATIVITY",
                "INNOVATION",
                "DESIGNERS",
                "STUDENTS",
              ]}
              typeSpeed={50}
              backSpeed={60}
              backDelay={2000}
              loop
              className="text-cyan-300"
            />
          </div>
        </div>

        {/* ---
              Child 2: Nav and CTA Wrapper
              MODIFICATION: Replaced all `md:` prefixes with `landscape:`
              This now handles the layout switch from portrait (stacked) to landscape (side-by-side)
            --- */}
        <div className="flex-grow flex flex-col justify-evenly landscape:flex-grow-0 landscape:flex-row landscape:justify-between landscape:items-end">
          <nav
            ref={navRef}
            className="opacity-0 text-left"
            style={{ transform: "translateY(30px)" }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.text}
                href={link.href}
                gradient={link.gradient}
              >
                {link.text}
              </NavLink>
            ))}
          </nav>

          {/* ---
                  MODIFICATION: Removed stray `_BANNERS_` text from this div
                  --- */}
          <div
            ref={ctaRef}
            className="opacity-0 text-left landscape:text-right max-w-xs landscape:max-w-sm [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]"
            style={{ transform: "translateY(30px)" }}
          >
            <p className="mb-2 font-semibold text-white">
              Join a global community
            </p>
            <p className="mb-2 font-semibold text-white">
              of students and enthusiasts.
            </p>
            <p className="mb-4 text-gray-200">
              Participate in design challenges, get your work featured, and grow
              your skills.
            </p>
            <p className="mb-6 text-gray-200">
              {/* --- MODIFICATION: Removed <a>, passHref, legacyBehavior, and stray text --- */}
              <Link
                href="/competitions/architopia-2"
                className="font-bold text-white hover:text-cyan-300 transition-colors border-b border-cyan-300/50 hover:border-cyan-300"
              >
                Explore ARCHITOPIA 2.0
              </Link>
            </p>
            <p className="text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text font-bold">
              www.discoverarch.org
            </p>
            <div className="mt-5 inline-block px-4 py-2 rounded-lg border border-cyan-500/30 bg-cyan-900/20 backdrop-blur-sm">
              <p className="text-[11px] uppercase tracking-[0.15em] text-cyan-300 font-bold">
                100% Free for Lifetime : Portfolios & Publishing
              </p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-white/60 font-medium mt-1">
                No Paywalls • No Subscriptions • No Credits
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
