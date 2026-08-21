"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Character set for cybernetic scramble effect
const CHAR_SET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_\\/[]{}—=+*^?#_$%";

// Scramble Text component
function ScrambleText({ text, shuffleOnHover = true, className = "", as: Component = "span" }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovered, setIsHovered] = useState(false);

  const scramble = useCallback(() => {
    let iteration = 0;
    const maxIterations = text.length;
    const interval = setInterval(() => {
      setDisplayText(() =>
        text
          .split("")
          .map((char, index) => {
            if (char === " " || char === "\n" || char === "\t") return char;
            if (index < iteration) {
              return text[index];
            }
            return CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)];
          })
          .join("")
      );

      iteration += 1 / 2;
      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [text]);

  useEffect(() => {
    const cleanup = scramble();
    return cleanup;
  }, [scramble]);

  const handleMouseEnter = () => {
    if (shuffleOnHover && !isHovered) {
      setIsHovered(true);
      scramble();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <Component
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {displayText}
    </Component>
  );
}

// Background Architectural Silhouettes (ESC Easter Egg)
const SILHOUETTES = [
  { id: "none", name: "PURE TERMINAL" },
  { id: "monolith", name: "BRUTALIST MONOLITH" },
  { id: "arches", name: "COLONNADE & ARCHES" },
  { id: "wireframe", name: "PARAMETRIC LATTICE" },
  { id: "skyline", name: "METROPOLIS VOID" },
  { id: "pavilion", name: "ORGANIC CURVES" },
];

function BackgroundArtwork({ activeIndex }) {
  const current = SILHOUETTES[activeIndex % SILHOUETTES.length];

  if (current.id === "none") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-700 ease-in-out select-none"
      style={{ opacity: 0.3, mixBlendMode: "screen" }}
    >
      {current.id === "monolith" && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full text-white fill-current filter blur-[0.4px]"
        >
          <polygon points="120,900 380,300 890,300 950,420 540,420 400,900" fill="#ffffff" opacity="0.6" />
          <polygon points="450,900 680,210 1280,210 1340,360 810,360 580,900" fill="#ffffff" opacity="0.4" />
          <rect x="700" y="100" width="560" height="90" fill="#ffffff" opacity="0.8" />
          <polygon points="200,900 200,500 350,500 350,900" fill="#ffffff" opacity="0.7" />
          <polygon points="900,900 900,450 1150,450 1150,900" fill="#ffffff" opacity="0.5" />
        </svg>
      )}

      {current.id === "arches" && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full text-white fill-current"
        >
          {[160, 360, 560, 760, 960, 1160].map((x, i) => (
            <g key={x} opacity={0.25 + (i % 3) * 0.15}>
              <path
                d={`M ${x} 900 L ${x} 320 A 70 70 0 0 1 ${x + 140} 320 L ${x + 140} 900 Z`}
                fill="#ffffff"
              />
              <path
                d={`M ${x + 20} 900 L ${x + 20} 340 A 50 50 0 0 1 ${x + 120} 340 L ${x + 120} 900 Z`}
                fill="#0000ff"
              />
            </g>
          ))}
          <rect x="100" y="220" width="1240" height="40" fill="#ffffff" opacity="0.6" />
        </svg>
      )}

      {current.id === "wireframe" && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full stroke-white fill-none"
          strokeWidth="1.2"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 70} x2="1440" y2={i * 70 + 180} opacity="0.3" strokeDasharray="6 4" />
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 85} y1="0" x2={i * 85 - 200} y2="900" opacity="0.3" />
          ))}
          <polygon points="400,200 800,120 1100,340 700,450" opacity="0.7" strokeWidth="2" />
          <polygon points="400,600 800,520 1100,740 700,850" opacity="0.5" strokeWidth="2" />
          <line x1="400" y1="200" x2="400" y2="600" opacity="0.7" strokeWidth="2" />
          <line x1="800" y1="120" x2="800" y2="520" opacity="0.7" strokeWidth="2" />
          <line x1="1100" y1="340" x2="1100" y2="740" opacity="0.7" strokeWidth="2" />
          <line x1="700" y1="450" x2="700" y2="850" opacity="0.7" strokeWidth="2" />
        </svg>
      )}

      {current.id === "skyline" && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full text-white fill-current"
        >
          <rect x="180" y="240" width="140" height="660" fill="#ffffff" opacity="0.4" />
          <polygon points="180,240 250,140 320,240" fill="#ffffff" opacity="0.6" />
          <rect x="360" y="380" width="190" height="520" fill="#ffffff" opacity="0.3" />
          <rect x="600" y="160" width="220" height="740" fill="#ffffff" opacity="0.5" />
          <polygon points="600,160 710,60 820,160" fill="#ffffff" opacity="0.7" />
          <rect x="860" y="300" width="160" height="600" fill="#ffffff" opacity="0.35" />
          <rect x="1060" y="200" width="240" height="700" fill="#ffffff" opacity="0.45" />
        </svg>
      )}

      {current.id === "pavilion" && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full text-white fill-current"
        >
          <path
            d="M -100 900 Q 300 200 800 600 T 1600 200 L 1600 900 Z"
            fill="#ffffff"
            opacity="0.35"
          />
          <ellipse cx="650" cy="380" rx="280" ry="120" fill="#ffffff" opacity="0.5" />
          <ellipse cx="650" cy="380" rx="200" ry="70" fill="#0000ff" />
        </svg>
      )}
    </div>
  );
}

export default function NotFoundPage() {
  const router = useRouter();
  const [silhouetteIndex, setSilhouetteIndex] = useState(0);
  const [isRebooting, setIsRebooting] = useState(false);
  const [rebootCount, setRebootCount] = useState(3);
  const [timeString, setTimeString] = useState("00:00:00");

  // Lock body scroll strictly on mount
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalDocOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toTimeString().split(" ")[0] + "." + String(now.getMilliseconds()).padStart(3, "0").slice(0, 2)
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 100);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.documentElement.style.overflow = originalDocOverflow;
      clearInterval(interval);
    };
  }, []);

  // Keyboard shortcut handlers
  const triggerReboot = useCallback(() => {
    if (isRebooting) return;
    setIsRebooting(true);
  }, [isRebooting]);

  const cycleSilhouette = useCallback(() => {
    setSilhouetteIndex((prev) => (prev + 1) % SILHOUETTES.length);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        triggerReboot();
      } else if (e.key === "Escape") {
        e.preventDefault();
        cycleSilhouette();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerReboot, cycleSilhouette]);

  // Reboot sequence
  useEffect(() => {
    if (!isRebooting) return;
    if (rebootCount <= 0) {
      router.push("/");
      return;
    }
    const timer = setTimeout(() => {
      setRebootCount((prev) => prev - 1);
    }, 450);
    return () => clearTimeout(timer);
  }, [isRebooting, rebootCount, router]);

  return (
    <div
      className="fixed inset-0 z-[999999] h-screen h-[100dvh] w-screen max-w-full overflow-hidden bg-[#0000ff] text-white font-mono text-[10px] sm:text-[11px] md:text-[11.5px] lg:text-[12px] xl:text-[12.5px] 2xl:text-[13px] leading-[1.28] sm:leading-[1.32] uppercase tracking-wider select-none antialiased"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      <style jsx global>{`
        /* Suppress scrollbars entirely */
        html, body {
          overflow: hidden !important;
          height: 100% !important;
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }
        ::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
      `}</style>

      {/* CRT Scanline Effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.18) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.02), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.02))",
          backgroundSize: "100% 3px, 6px 100%",
          opacity: 0.6,
        }}
      />

      {/* Background Architectural Artwork */}
      <BackgroundArtwork activeIndex={silhouetteIndex} />

      {/* Reboot Overlay */}
      {isRebooting && (
        <div className="fixed inset-0 z-50 bg-[#0000ff] flex flex-col items-center justify-center p-6 text-center animate-pulse">
          <div className="border border-white p-6 max-w-md w-full bg-[#0000ff] shadow-2xl">
            <p className="text-sm md:text-base font-bold mb-3">
              <ScrambleText text=">>> INITIATING CORE BLUEPRINT REBOOT <<<" />
            </p>
            <p className="text-xs opacity-90 mb-1">RESTORING SPATIAL COORDINATES...</p>
            <p className="text-xs opacity-90 mb-4">REBUILDING THE STUDIO MATRIX</p>
            <div className="text-2xl font-bold font-mono tracking-widest text-white">
              {rebootCount > 0 ? `RESTARTING IN 0${rebootCount}...` : "LOADING HOME..."}
            </div>
            <div className="mt-4 w-full bg-blue-900 h-1.5 border border-white overflow-hidden">
              <div
                className="bg-white h-full transition-all duration-300"
                style={{ width: `${((3 - rebootCount) / 3) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* DESKTOP / TABLET VIEW (md and above: 3 Columns, 100% 1-page fit)           */}
      {/* ========================================================================= */}
      <div className="hidden md:flex flex-col justify-between h-full p-5 lg:p-7 xl:p-8 relative z-20 overflow-hidden">
        
        {/* Main 3-Column Grid */}
        <div className="grid grid-cols-12 gap-5 lg:gap-7 xl:gap-8 items-start h-[calc(100%-36px)]">

          {/* ────── COLUMN 1: SYSTEM IDENTIFIER (Left, span 3) ────── */}
          <div className="col-span-3 flex flex-col justify-between h-full">
            <div>
              {/* Header */}
              <div className="mb-6 lg:mb-8">
                <Link
                  href="/"
                  className="font-bold text-sm lg:text-base hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors duration-150 inline-block"
                >
                  <ScrambleText text=":/ DISCOVERARCH.ORG" />
                </Link>
              </div>

              {/* System Specs & Architecture Jokes */}
              <div className="space-y-3.5 lg:space-y-4">
                <div>
                  <p className="font-bold">SYSTEM: STUDIO_PANIC_HANDLER</p>
                  <p className="text-yellow-200 mt-0.5">
                    <ScrambleText text=">>> REVIT_CRASH_BEFORE_AUTOSAVE" />
                  </p>
                </div>

                <div className="space-y-0.5 opacity-90">
                  <p>1401 ARCHITECT // ELEVATION RETRIEVAL FAILURE</p>
                  <p>LOC 004: ATTEMPTED TO LOAD CANTILEVER IN MID-AIR</p>
                  <p>STATUS: UNRESOLVED_PERMIT_EXCEPTION</p>
                  <p>RETURN CODE: -404</p>
                  <p>STUDIO SYNC: {timeString}</p>
                </div>

                <div className="border-t border-white/20 pt-2 opacity-85 text-[11px]">
                  <p className="font-bold">JURY CRITIQUE #404:</p>
                  <p>&quot;THE CONCEPT IS BOLD, BUT WHERE IS THE REST OF THE BUILDING?&quot;</p>
                </div>
              </div>
            </div>

            {/* Bottom Left Status */}
            <div className="pb-0.5">
              <p className="opacity-90 font-bold">&gt; 404 ELEVATION MISSING IN ACTION</p>
            </div>
          </div>

          {/* ────── COLUMN 2: TRACE, LOGS & RECOVERY (Center, span 4) ────── */}
          <div className="col-span-4 flex flex-col justify-between h-full">
            <div className="space-y-2.5 lg:space-y-3">
              
              {/* Error Header with Line Numbers */}
              <div>
                <div className="flex justify-between items-center mb-0.5">
                  <span className="font-bold bg-white text-[#0000ff] px-1.5 py-0.2 inline-block">
                    ■■■■ 404 ERROR : BLUEPRINT NOT FOUND
                  </span>
                  <span className="opacity-80 font-mono text-[11px]">10</span>
                </div>
                <div className="flex justify-between items-center">
                  <p>1401 CAD_ENGINE // LAYER WAS ACCIDENTALLY HIDDEN</p>
                  <span className="opacity-80 font-mono text-[11px]">20</span>
                </div>
                <div className="flex justify-between items-center">
                  <p>LOC 004: ATTEMPTED TO RENDER NON-EXISTENT VOID</p>
                  <span className="opacity-80 font-mono text-[11px]">30</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="font-bold">STRUCTURAL ENGINEER SAID: &quot;ABSOLUTELY NOT&quot;</p>
                  <span className="opacity-80 font-mono text-[11px]">40</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="opacity-85">RESTORING SAFE LOAD-BEARING GRIDS...</p>
                  <span className="opacity-80 font-mono text-[11px]">50</span>
                </div>
              </div>

              {/* System Trace Links */}
              <div className="space-y-0.5">
                <p className="font-bold">SYSTEM TRACE (SAFE EXITS):</p>
                <div className="space-y-0.5 pl-0.5">
                  <Link
                    href="/"
                    className="block hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors"
                  >
                    0001 LOAD /HOME (SOLID FOUNDATION)
                  </Link>
                  <Link
                    href="/competitions"
                    className="block hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors"
                  >
                    0002 RUN /COMPETITIONS (TEST YOUR SKILLS)
                  </Link>
                  <Link
                    href="/gallery"
                    className="block hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors"
                  >
                    0003 RUN /GALLERY (BETTER THAN THIS VOID)
                  </Link>
                  <Link
                    href="/about"
                    className="block hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors"
                  >
                    0004 RUN /ABOUT (WHO DESIGNED THIS?)
                  </Link>
                  <button
                    onClick={triggerReboot}
                    className="block text-left w-full hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors"
                  >
                    0005 ESCAPE TO COFFEE MACHINE
                  </button>
                </div>
              </div>

              {/* Architecture Philosophy */}
              <div className="space-y-0.5">
                <p>IF LOST == TRUE THEN</p>
                <p className="font-bold">PRINT &quot;ARCHITECTURE IS NEVER LOST — ONLY UNBUILT.&quot;</p>
              </div>

              {/* Execution Status with Line Numbers */}
              <div>
                <div className="flex justify-between items-center">
                  <p>&gt; RENDERING PIPELINE STALLED (OUT OF RAM)</p>
                  <span className="opacity-80 font-mono text-[11px]">60</span>
                </div>
                <div className="flex justify-between items-center">
                  <p>&gt; CLIENT REQUESTED GLASS CEILING ON BUDGET OF ZERO</p>
                  <span className="opacity-80 font-mono text-[11px]">70</span>
                </div>
                <div className="flex justify-between items-center">
                  <p>&gt; REDIRECT PATH UNDEFINED IN SITE PLAN</p>
                  <span className="opacity-80 font-mono text-[11px]">80</span>
                </div>
                <div className="flex justify-between items-center">
                  <p>&gt; INITIATE MANUAL REBOOT (HOME SWEET HOME)</p>
                  <span className="opacity-80 font-mono text-[11px]">90</span>
                </div>
              </div>

              {/* Studio Memory Stream */}
              <div className="space-y-0.5 opacity-90 text-[10.5px]">
                <p>0001 - ALLOCATE FOAM BOARD [MODEL.SCALE_1_100]</p>
                <p>0002 - X-ACTO KNIFE BLADE DULL... REPLACING</p>
                <p>0003 - RETRIEVE FINAL_FINAL_V7_PRINT.PDF... TIMEOUT</p>
                <p>0004 - PLOTTER OUT OF CYAN INK</p>
              </div>

              {/* Error Cause & Recovery */}
              <div className="space-y-0.5 text-[11px]">
                <p className="font-bold text-yellow-200">ERROR 404XAF: DRAWING MISPLACED</p>
                <p>LIKELY CAUSES: 3AM RENDERING ACCIDENT / DELETED XREF</p>
                <div className="flex items-center gap-3 pt-0.5 font-bold">
                  <button
                    onClick={() => window.location.reload()}
                    className="hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors"
                  >
                    &gt; TRY AGAIN
                  </button>
                  <Link
                    href="/"
                    className="hover:bg-white hover:text-[#0000ff] px-1 transition-colors"
                  >
                    &gt; GO HOME
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Center: Stretched GO HOME & Reboot Prompt */}
            <div className="space-y-1">
              <div className="flex justify-between items-end">
                <div className="flex flex-col leading-none font-bold">
                  <span>&gt; GO HOME</span>
                  <span className="opacity-90">&gt; GO HOME</span>
                  <span className="opacity-75">&gt; GO HOME</span>
                  <span className="opacity-60">&gt; GO HOME</span>
                </div>
                <div className="flex flex-col text-right opacity-80 leading-none font-mono text-[11px]">
                  <span>100</span>
                  <span>100</span>
                  <span>100</span>
                  <span>100</span>
                </div>
              </div>

              <div className="pt-1.5">
                <button
                  onClick={triggerReboot}
                  className="hover:bg-white hover:text-[#0000ff] px-1 -ml-1 transition-colors font-bold flex items-center gap-1.5"
                >
                  &gt; PRESS <span className="underline">ENTER</span> TO REBOOT
                </button>
              </div>
            </div>
          </div>

          {/* ────── COLUMN 3: PHILOSOPHY, LOGS & VOID (Right, span 5) ────── */}
          <div className="col-span-5 flex flex-col justify-between h-full">
            <div className="space-y-2.5 lg:space-y-3">
              
              {/* Architecture Notes (Witty & Real) */}
              <div className="space-y-0.5">
                <p>NOTE_01: MIES SAID &quot;LESS IS MORE&quot;, BUT THIS HAS NOTHING.</p>
                <p>NOTE_02: SOMETIMES EMPTY SPACE CREATES FORM (OR CONFUSION).</p>
                <p>NOTE_03: EVEN FRANK GEHRY COULDN&apos;T CRUMPLE A PAGE THIS HARD.</p>
                <p>NOTE_04: CTRL+Z DOES NOT WORK IN REAL CONSTRUCTION.</p>
              </div>

              {/* System Framework */}
              <div className="space-y-0.5 opacity-90">
                <p>&gt; INITIALIZING DISCOVERARCH.V2 FRAMEWORK</p>
                <p>&gt; STRUCTURAL GRID SYNC: ±0.000MM</p>
                <p>&gt; SITE BOUNDARIES: UNDEFINED</p>
              </div>

              {/* ASCII Pattern Divider */}
              <div className="opacity-60 overflow-hidden select-none text-[10px] tracking-tighter">
                ░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░░▒▓█▓▒░
              </div>

              {/* Studio Reflection */}
              <div className="space-y-0.5 opacity-90">
                <p>&gt; SYSTEM TRACE INDICATES AN ABSENCE RATHER THAN AN ERROR.</p>
                <p>&gt; NO PERMIT VIOLATIONS DETECTED. NO BUILDING COLLAPSE.</p>
                <p>&gt; THE PLOTTER REPORTS SILENCE — SIMPLY A FRESH BLANK CANVAS.</p>
              </div>

              {/* Memory Dump */}
              <div className="space-y-0.5 opacity-90 text-[10.5px]">
                <p className="font-bold">[MEMORY DUMP /DEV/DISCOVERARCH/LOGS/404]</p>
                <p>0001 &gt; THE DRAFTING TABLE REMEMBERS LIGHT, BUT NOT THE ELEVATION.</p>
                <p>0002 &gt; IT RECALLS VISITORS — GHOST REQUESTS, PHANTOM SIGHTLINES.</p>
                <p>0003 &gt; SOMEONE TYPED A URL THAT EVEN CORBUSIER WOULD QUESTION.</p>
                <p>0004 &gt; LOGS FILLED WITH POETIC MINIMALISM AND UNRENDERED FACADES.</p>
                <p>0005 &gt; &quot;IT&apos;S NOT A BUG,&quot; THE INTERN SAID. &quot;IT&apos;S BRUTALIST ARCHITECTURE.&quot;</p>
                <p>0006 &gt; SOMEWHERE INSIDE THE MATRIX, A NEW CONCEPT IS FORMING.</p>
                <p>0007 &gt; END OF STUDIO LOG SECTOR 404.</p>
              </div>

              {/* Self-Diagnosis */}
              <div className="space-y-0.5 opacity-90">
                <p>&gt;&gt;&gt; RUNNING STRUCTURAL SELF-DIAGNOSIS</p>
                <p>&gt;&gt;&gt; SEARCHING FOR GOLDEN RATIO ACROSS THE VOID...</p>
                <p>&gt;&gt;&gt;</p>
                <p className="font-bold">&gt;&gt;&gt; MESSAGE FROM THE CHIEF ARCHITECT:</p>
                <p>&gt;&gt;&gt; &quot;DEAR VISITOR, YOU ARE STANDING ON AN UNMAPPED FLOOR.&quot;</p>
                <p>&gt;&gt;&gt; &quot;THE CONTRACTOR HAS NOT YET POURED THIS SLAB.&quot;</p>
                <p>&gt;&gt;&gt; &quot;IT&apos;S NOT YOUR FAULT, NOR OURS. TAKE A COFFEE AND REBOOT.&quot;</p>
              </div>
            </div>

            {/* Bottom Right: Void Stretched Text & ESC Toggle */}
            <div className="space-y-1.5">
              {/* Stretched Vertical Void Bar Block */}
              <div className="space-y-0.5 select-none">
                <p className="font-bold tracking-wider">&gt;&gt;&gt; ATTEMPTING TO RENDER THE VOID AS STRUCTURE...</p>
                <p className="font-bold tracking-wider opacity-85">&gt;&gt;&gt; ATTEMPTING TO RENDER THE VOID AS STRUCTURE...</p>
                <div className="font-bold tracking-tighter opacity-80 leading-none text-[10px] lg:text-[11px]">
                  <p>||| ATTEMPTING TO RENDER THE VOID AS STRUCTURE...</p>
                  <p className="opacity-70">||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||</p>
                  <p className="opacity-50">||| | |||| | |||||||| |||| | |||||| ||||||||| ||||| |||||| |||||| ||||||||||||||||||</p>
                  <p className="opacity-30">||| | |||| | |||||||| |||| | |||||| ||||||||| ||||| |||||| |||||| ||||||||||||||||||</p>
                </div>
              </div>

              {/* ESC Button */}
              <div className="flex justify-end pt-0.5">
                <button
                  onClick={cycleSilhouette}
                  className="hover:bg-white hover:text-[#0000ff] px-2 py-0.5 transition-colors font-bold flex items-center gap-1.5 text-[11px]"
                >
                  OR PRESS <span className="border border-white px-1 font-black bg-white/10">ESC</span> IF YOU DARE.
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>


      {/* ========================================================================= */}
      {/* MOBILE VIEW (< md: Balanced, rich, witty, single-screen fit, NO scroll)    */}
      {/* ========================================================================= */}
      <div className="md:hidden flex flex-col justify-between h-full p-3.5 pb-16 relative z-20 overflow-hidden">
        
        {/* Top: Header */}
        <div className="flex items-center justify-between border-b border-white/20 pb-1.5">
          <Link
            href="/"
            className="font-bold text-xs hover:bg-white hover:text-[#0000ff] px-1 -ml-1 inline-block"
          >
            <ScrambleText text=":/ DISCOVERARCH.ORG" />
          </Link>
          <span className="text-[9.5px] opacity-75 font-mono">{timeString.slice(0, 8)}</span>
        </div>

        {/* Section 1: Error Code & Studio Joke */}
        <div className="space-y-1 my-auto py-1">
          <div className="flex justify-between items-center">
            <span className="font-bold bg-white text-[#0000ff] px-1.5 py-0.5 text-[10px]">
              ■■■■ 404 : ELEVATION UNBUILT
            </span>
            <span className="opacity-80 text-[10px]">#404</span>
          </div>
          <p className="text-[10px] opacity-90">
            LOC 004: THE INTERN DELETED THE WRONG AUTOCAD LAYER.
          </p>
          <p className="text-[10px] text-yellow-200 font-bold">
            &quot;MIES SAID LESS IS MORE, BUT THIS HAS NOTHING.&quot;
          </p>
        </div>

        {/* Section 2: System Trace / Safe Portals */}
        <div className="space-y-1 my-auto py-1 border-t border-b border-white/20">
          <p className="font-bold text-[10.5px] text-white">SAFE EXITS (REBOOT PORTALS):</p>
          <div className="grid grid-cols-2 gap-1 text-[10px]">
            <Link
              href="/"
              className="bg-white/10 active:bg-white active:text-[#0000ff] p-1.5 font-bold transition-colors block text-center"
            >
              01. HOME (SAFE)
            </Link>
            <Link
              href="/competitions"
              className="bg-white/10 active:bg-white active:text-[#0000ff] p-1.5 font-bold transition-colors block text-center"
            >
              02. COMPETITIONS
            </Link>
            <Link
              href="/gallery"
              className="bg-white/10 active:bg-white active:text-[#0000ff] p-1.5 font-bold transition-colors block text-center"
            >
              03. GALLERY
            </Link>
            <Link
              href="/about"
              className="bg-white/10 active:bg-white active:text-[#0000ff] p-1.5 font-bold transition-colors block text-center"
            >
              04. ABOUT US
            </Link>
          </div>
        </div>

        {/* Section 3: Studio Diagnostic & Funny Log */}
        <div className="space-y-0.5 my-auto py-1 text-[9.5px] opacity-90">
          <p className="font-bold text-white text-[10px]">[STUDIO MEMORY LOG]</p>
          <p>&gt; CLIENT: &quot;MAKE THE WALL TRANSPARENT ON ZERO BUDGET.&quot;</p>
          <p>&gt; JURY: &quot;BOLD CONCEPT, BUT WHERE IS THE BUILDING?&quot;</p>
          <p>&gt; PLOTTER OUT OF CYAN INK. REDIRECTING HOME...</p>
        </div>

        {/* Section 4: Stretched Void / Bottom Indicator */}
        <div className="flex justify-between items-end pt-1">
          <div className="flex flex-col leading-tight font-bold text-[10px]">
            <span>&gt; ARCHITECTURE IS NEVER LOST</span>
            <span className="opacity-70">&gt; ONLY UNBUILT IN THE MATRIX</span>
          </div>
          <span className="opacity-80 font-mono text-[9.5px]">SECTOR_404</span>
        </div>

        {/* Mobile Sticky Dark Bottom Bar (Artefakt Style) */}
        <div className="fixed bottom-0 left-0 right-0 p-2.5 bg-[#0000ff] border-t border-white/20 z-30 flex items-center gap-2">
          <Link
            href="/"
            className="flex-1 bg-[#18181b] text-white text-center py-2.5 text-[11px] font-bold uppercase tracking-widest active:bg-white active:text-black transition-colors"
          >
            BACK TO HOME
          </Link>
          <button
            onClick={cycleSilhouette}
            className="bg-[#18181b] text-white px-3.5 py-2.5 text-[11px] font-bold border border-white/20 active:bg-white active:text-black"
          >
            ESC
          </button>
        </div>

      </div>
    </div>
  );
}