// src/components/blocks/Home/DiwaliOverlay.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Purely decorative Diwali festive overlay for the DiscoverArch hero section.
// All elements are pointer-events-none and aria-hidden so they NEVER interfere
// with navigation, buttons, links, or any interactive element.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import React from "react";

/* ── Fairy Light String Data ───────────────────────────────────────────────── */
// Each bulb: { cx (0-100 %), delay (s), intensity (0-1), size (px) }
const LEFT_LIGHTS = [
  { cx: 0.5,  delay: 0.0,  intensity: 0.9, size: 3.5 },
  { cx: 2.2,  delay: 0.4,  intensity: 0.6, size: 2.5 },
  { cx: 4.8,  delay: 0.8,  intensity: 0.85,size: 3.0 },
  { cx: 7.5,  delay: 1.2,  intensity: 0.5, size: 2.0 },
  { cx: 10.2, delay: 0.6,  intensity: 0.8, size: 3.0 },
  { cx: 13.0, delay: 1.5,  intensity: 0.7, size: 2.5 },
  { cx: 15.5, delay: 0.2,  intensity: 0.95,size: 3.5 },
  { cx: 18.1, delay: 1.0,  intensity: 0.6, size: 2.0 },
  { cx: 20.8, delay: 0.7,  intensity: 0.8, size: 3.0 },
  { cx: 23.4, delay: 1.3,  intensity: 0.55,size: 2.5 },
  { cx: 26.0, delay: 0.3,  intensity: 0.9, size: 3.5 },
];

const RIGHT_LIGHTS = [
  { cx: 73.5, delay: 0.5,  intensity: 0.85,size: 3.0 },
  { cx: 76.2, delay: 1.1,  intensity: 0.6, size: 2.0 },
  { cx: 78.8, delay: 0.2,  intensity: 0.9, size: 3.5 },
  { cx: 81.5, delay: 0.9,  intensity: 0.7, size: 2.5 },
  { cx: 84.0, delay: 1.6,  intensity: 0.8, size: 3.0 },
  { cx: 86.8, delay: 0.4,  intensity: 0.55,size: 2.0 },
  { cx: 89.2, delay: 1.2,  intensity: 0.95,size: 3.5 },
  { cx: 91.8, delay: 0.7,  intensity: 0.75,size: 2.5 },
  { cx: 94.5, delay: 0.1,  intensity: 0.85,size: 3.0 },
  { cx: 97.0, delay: 1.4,  intensity: 0.6, size: 2.0 },
  { cx: 99.3, delay: 0.8,  intensity: 0.9, size: 3.5 },
];

/* ── SVG Diya (CSS-based, no external assets) ──────────────────────────────── */
function SvgDiya({ flip = false }) {
  return (
    <svg
      width="100"
      height="90"
      viewBox="0 0 100 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: flip ? "scaleX(-1)" : "none", transformOrigin: "center bottom", overflow: "visible" }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`body-grad-${flip ? "r" : "l"}`} cx="50%" cy="60%" r="55%">
          <stop offset="0%"  stopColor="#c8860a" />
          <stop offset="55%" stopColor="#9a6200" />
          <stop offset="100%" stopColor="#5c3a00" />
        </radialGradient>
        <radialGradient id={`rim-grad-${flip ? "r" : "l"}`} cx="50%" cy="30%" r="60%">
          <stop offset="0%"  stopColor="#e8a520" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9a6200" stopOpacity="0.5" />
        </radialGradient>
        <radialGradient id={`flame-outer-${flip ? "r" : "l"}`} cx="50%" cy="80%" r="50%">
          <stop offset="0%"  stopColor="#fff5a0" />
          <stop offset="40%" stopColor="#ffb830" />
          <stop offset="100%" stopColor="#ff6000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`flame-inner-${flip ? "r" : "l"}`} cx="50%" cy="90%" r="40%">
          <stop offset="0%"  stopColor="#ffffff" />
          <stop offset="60%" stopColor="#ffe080" />
          <stop offset="100%" stopColor="#ffb830" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`glow-${flip ? "r" : "l"}`} cx="50%" cy="100%" r="50%">
          <stop offset="0%"  stopColor="#ffb830" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ff8000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm ground reflection */}
      <ellipse cx="50" cy="84" rx="32" ry="5" fill={`url(#glow-${flip ? "r" : "l"})`} className="diwali-flame-glow" />

      {/* Diya body – main bowl */}
      <path
        d="M18 62 Q24 75 50 78 Q76 75 82 62 Q68 58 50 58 Q32 58 18 62 Z"
        fill={`url(#body-grad-${flip ? "r" : "l"})`}
      />

      {/* Diya rim highlight */}
      <path
        d="M18 62 Q32 56 50 55 Q68 56 82 62"
        stroke={`url(#rim-grad-${flip ? "r" : "l"})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Rim sheen */}
      <path
        d="M26 61 Q38 57 50 57"
        stroke="rgba(255,220,120,0.6)"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Oil surface reflection */}
      <ellipse cx="50" cy="63" rx="14" ry="3" fill="rgba(255,200,60,0.18)" />

      {/* Wick */}
      <line x1="50" y1="63" x2="50" y2="52" stroke="#8b5e00" strokeWidth="1.5" strokeLinecap="round" />

      {/* Flame outer (amber) */}
      <ellipse cx="50" cy="44" rx="8" ry="11" fill={`url(#flame-outer-${flip ? "r" : "l"})`} className="diwali-flame-outer" />

      {/* Flame inner (white core) */}
      <ellipse cx="50" cy="47" rx="3.5" ry="5" fill={`url(#flame-inner-${flip ? "r" : "l"})`} className="diwali-flame-inner" />

      {/* Diya spout */}
      <path d="M18 62 Q10 60 8 63 Q10 66 18 65 Z" fill="#7a4800" />
    </svg>
  );
}

/* ── Corner Ornament (geometric, rangoli-inspired line-art) ─────────────────── */
function CornerOrnament({ corner = "tl" }) {
  const isRight  = corner === "tr" || corner === "br";
  const isBottom = corner === "bl" || corner === "br";

  const positionStyle = {
    position: "absolute",
    width: 88,
    height: 88,
    ...(isRight  ? { right: 0 } : { left: 0 }),
    ...(isBottom ? { bottom: 0 } : { top: 0 }),
    pointerEvents: "none",
    transform: `${isRight ? "scaleX(-1)" : ""} ${isBottom ? "scaleY(-1)" : ""}`.trim(),
  };

  return (
    <svg
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={positionStyle}
      className="diwali-corner-ornament"
      aria-hidden="true"
    >
      {/* Outer L-bracket */}
      <path d="M4 4 L4 28 M4 4 L28 4" stroke="rgba(212,160,44,0.45)" strokeWidth="1" strokeLinecap="round" />
      {/* Second bracket */}
      <path d="M10 10 L10 22 M10 10 L22 10" stroke="rgba(212,160,44,0.3)" strokeWidth="0.8" strokeLinecap="round" />
      {/* Diagonal dashed ray */}
      <line x1="4" y1="4" x2="36" y2="36" stroke="rgba(212,160,44,0.18)" strokeWidth="0.7" strokeLinecap="round" strokeDasharray="3 4" />
      {/* Radial spokes */}
      {[0, 30, 60].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line key={i} x1="4" y1="4" x2={4 + Math.cos(rad) * 18} y2={4 + Math.sin(rad) * 18}
            stroke="rgba(212,160,44,0.25)" strokeWidth="0.6" strokeLinecap="round" />
        );
      })}
      {/* Corner dot */}
      <circle cx="4" cy="4" r="1.8" fill="rgba(212,160,44,0.6)" />
      <circle cx="4" cy="4" r="0.8" fill="rgba(255,220,100,0.9)" />
      {/* Rangoli petals */}
      <path d="M4 4 Q12 10 10 20 Q4 14 4 4 Z" fill="rgba(212,160,44,0.08)" stroke="rgba(212,160,44,0.2)" strokeWidth="0.6" />
      <path d="M4 4 Q10 12 20 10 Q14 4 4 4 Z" fill="rgba(212,160,44,0.08)" stroke="rgba(212,160,44,0.2)" strokeWidth="0.6" />
      {/* Outer arc */}
      <path d="M28 4 A24 24 0 0 1 4 28" stroke="rgba(212,160,44,0.2)" strokeWidth="0.7" strokeLinecap="round" fill="none" />
      {/* Inner arc */}
      <path d="M18 4 A14 14 0 0 1 4 18" stroke="rgba(212,160,44,0.15)" strokeWidth="0.6" strokeLinecap="round" fill="none" />
      {/* Accent dots */}
      <circle cx="16" cy="4"  r="0.9" fill="rgba(212,160,44,0.4)" />
      <circle cx="28" cy="4"  r="0.9" fill="rgba(212,160,44,0.4)" />
      <circle cx="4"  cy="16" r="0.9" fill="rgba(212,160,44,0.4)" />
      <circle cx="4"  cy="28" r="0.9" fill="rgba(212,160,44,0.4)" />
    </svg>
  );
}

/* ── Ambient Gold Particles ────────────────────────────────────────────────── */
const AMBIENT_PARTICLES = [
  { x:  2, y: 20, size: 1.5, delay: 0,   dur: 6  },
  { x:  5, y: 35, size: 1.0, delay: 1.5, dur: 8  },
  { x:  3, y: 55, size: 1.2, delay: 2.8, dur: 7  },
  { x:  7, y: 70, size: 0.8, delay: 0.7, dur: 9  },
  { x: 92, y: 22, size: 1.3, delay: 1.2, dur: 7  },
  { x: 95, y: 40, size: 1.0, delay: 0.3, dur: 6  },
  { x: 97, y: 60, size: 1.5, delay: 2.0, dur: 8  },
  { x: 93, y: 75, size: 0.9, delay: 1.7, dur: 9  },
  { x: 15, y:  4, size: 1.1, delay: 0.5, dur: 7  },
  { x: 30, y:  6, size: 0.9, delay: 2.2, dur: 6  },
  { x: 70, y:  5, size: 1.2, delay: 1.0, dur: 8  },
  { x: 82, y:  3, size: 0.8, delay: 3.0, dur: 7  },
  { x: 10, y: 45, size: 0.7, delay: 3.5, dur: 10 },
  { x: 88, y: 50, size: 0.7, delay: 2.5, dur: 10 },
];

/* ── Main DiwaliOverlay Component ────────────────────────────────────────────── */
export default function DiwaliOverlay() {
  return (
    <div
      aria-hidden="true"
      className="diwali-overlay absolute inset-0 z-[4] pointer-events-none overflow-hidden"
    >

      {/* ── 1. Fairy Light Wire + Bulbs ───────────────────────────────────────*/}
      <div className="diwali-lights-container absolute inset-x-0 top-0 pointer-events-none">
        <svg
          width="100%"
          height="72"
          viewBox="0 0 1000 72"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="diwali-wire-svg"
        >
          {/* Wire */}
          <path
            d="M0 22 Q100 32 200 24 Q300 16 400 26 Q500 36 600 26 Q700 16 800 24 Q900 32 1000 22"
            stroke="rgba(120,90,30,0.35)"
            strokeWidth="0.8"
            fill="none"
          />

          {/* Left cluster */}
          {LEFT_LIGHTS.map((b, i) => {
            const wireY = 22 + Math.sin((b.cx / 100) * Math.PI * 2) * 7 + 3;
            const bulbY = wireY + 10;
            return (
              <g key={`ll-${i}`} className="diwali-bulb-group">
                <line x1={b.cx * 10} y1={wireY} x2={b.cx * 10} y2={bulbY}
                  stroke="rgba(120,90,30,0.3)" strokeWidth="0.6" />
                <circle cx={b.cx * 10} cy={bulbY + b.size * 0.5}
                  r={b.size * 2.8} fill="rgba(255,180,50,0.12)"
                  style={{ animationDelay: `${b.delay}s` }}
                  className="diwali-light-halo" />
                <circle cx={b.cx * 10} cy={bulbY + b.size * 0.5}
                  r={b.size * 0.85} fill={`rgba(255,230,140,${b.intensity})`}
                  style={{ animationDelay: `${b.delay}s` }}
                  className="diwali-light-bulb" />
              </g>
            );
          })}

          {/* Right cluster */}
          {RIGHT_LIGHTS.map((b, i) => {
            const wireY = 22 + Math.sin((b.cx / 100) * Math.PI * 2) * 7 + 3;
            const bulbY = wireY + 10;
            return (
              <g key={`rl-${i}`} className="diwali-bulb-group">
                <line x1={b.cx * 10} y1={wireY} x2={b.cx * 10} y2={bulbY}
                  stroke="rgba(120,90,30,0.3)" strokeWidth="0.6" />
                <circle cx={b.cx * 10} cy={bulbY + b.size * 0.5}
                  r={b.size * 2.8} fill="rgba(255,180,50,0.12)"
                  style={{ animationDelay: `${b.delay}s` }}
                  className="diwali-light-halo" />
                <circle cx={b.cx * 10} cy={bulbY + b.size * 0.5}
                  r={b.size * 0.85} fill={`rgba(255,230,140,${b.intensity})`}
                  style={{ animationDelay: `${b.delay}s` }}
                  className="diwali-light-bulb" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* ── 2. Corner Ornaments ───────────────────────────────────────────────*/}
      <CornerOrnament corner="tl" />
      <CornerOrnament corner="tr" />
      <CornerOrnament corner="bl" />
      <CornerOrnament corner="br" />

      {/* ── 3. Diyas — bottom-left ────────────────────────────────────────────*/}
      <div
        className="diwali-diya-group diwali-diya-left absolute bottom-0 left-0 pointer-events-none flex items-end gap-1 pb-[72px] sm:pb-[80px] pl-2 sm:pl-4"
        style={{ zIndex: 5 }}
      >
        <div className="diwali-diya diwali-diya-secondary hidden sm:block"
          style={{ transform: "scale(0.62)", transformOrigin: "bottom center", marginBottom: "-6px", marginRight: "-8px" }}>
          <SvgDiya />
        </div>
        <div className="diwali-diya diwali-diya-primary"
          style={{ transform: "scale(0.78)", transformOrigin: "bottom center" }}>
          <SvgDiya />
        </div>
      </div>

      {/* ── 3b. Diyas — bottom-right ──────────────────────────────────────────*/}
      <div
        className="diwali-diya-group diwali-diya-right absolute bottom-0 right-0 pointer-events-none flex items-end gap-1 pb-[72px] sm:pb-[80px] pr-2 sm:pr-4"
        style={{ zIndex: 5 }}
      >
        <div className="diwali-diya diwali-diya-primary"
          style={{ transform: "scale(0.78)", transformOrigin: "bottom center" }}>
          <SvgDiya flip />
        </div>
        <div className="diwali-diya diwali-diya-secondary hidden sm:block"
          style={{ transform: "scale(0.62)", transformOrigin: "bottom center", marginBottom: "-6px", marginLeft: "-8px" }}>
          <SvgDiya flip />
        </div>
      </div>

      {/* ── 4. Ambient Gold Particles ─────────────────────────────────────────*/}
      <div className="diwali-particles absolute inset-0 pointer-events-none">
        {AMBIENT_PARTICLES.map((p, i) => (
          <span
            key={i}
            className="diwali-particle absolute rounded-full"
            style={{
              left:  `${p.x}%`,
              top:   `${p.y}%`,
              width:  `${p.size * 2}px`,
              height: `${p.size * 2}px`,
              animationDelay:    `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}
      </div>

      {/* ── 5. Warm edge ambient glows ────────────────────────────────────────*/}
      <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top left, rgba(200,130,20,0.055) 0%, transparent 70%)" }} />
      <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top right, rgba(200,130,20,0.055) 0%, transparent 70%)" }} />
      <div className="diwali-diya-ambient absolute bottom-0 left-0 w-56 h-44 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at bottom left, rgba(255,140,30,0.07) 0%, transparent 75%)" }} />
      <div className="diwali-diya-ambient absolute bottom-0 right-0 w-56 h-44 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at bottom right, rgba(255,140,30,0.07) 0%, transparent 75%)" }} />
    </div>
  );
}
