"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Space_Grotesk, Playfair_Display } from "next/font/google";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import confetti from "canvas-confetti";
import { X, Sparkles, PartyPopper } from "lucide-react";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["italic", "normal"],
});

const FIREWORK_PALETTES = [
  ["#FDE68A", "#F59E0B", "#FFFFFF", "#FBBF24"], // Champagne Gold
  ["#7DD3FC", "#38BDF8", "#FFFFFF", "#60A5FA"], // Electric Sapphire
  ["#FDA4AF", "#FB7185", "#FDE68A", "#FFFFFF"], // Rose Gold
  ["#C4B5FD", "#A78BFA", "#FDE68A", "#FFFFFF"], // Cosmic Violet
  ["#FCD34D", "#FEF3C7", "#FFFFFF", "#FB923C"], // Warm Amber Spark
];

const STARS = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  x: (i * 37.3) % 100,
  y: (i * 61.7) % 100,
  size: (i % 3) + 1,
  delay: (i * 0.27) % 4,
  duration: 2.2 + (i % 4) * 0.9,
}));

const FLOATING_SPARKS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: 6 + ((i * 53.7) % 88),
  size: 2 + (i % 3) * 1.5,
  delay: (i * 0.45) % 6,
  duration: 5.5 + (i % 4) * 1.6,
  drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 6),
}));

/* ── Fullscreen Interactive Fireworks Canvas ────────────────────────────────── */
function FireworksCanvas({ launchRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const rockets = [];
    const particles = [];
    const shockwaves = [];

    const createBurst = (x, y, forcedPalette) => {
      const palette =
        forcedPalette ||
        FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const style = Math.floor(Math.random() * 4);
      const count = style === 1 ? 75 : style === 2 ? 95 : 64;

      // Subtle glowing shockwave ring
      shockwaves.push({
        x,
        y,
        r: 4,
        maxR: 55 + Math.random() * 45,
        alpha: 0.65,
        color: palette[0],
      });

      for (let i = 0; i < count; i++) {
        const angle =
          style === 0
            ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08
            : Math.random() * Math.PI * 2;
        const speedBase =
          style === 0
            ? 3.8 + Math.random() * 0.6
            : style === 2 && i % 2 === 0
            ? 2.2 + Math.random() * 1.1
            : 1.4 + Math.random() * 4.6;
        const color = palette[Math.floor(Math.random() * palette.length)];

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speedBase,
          vy: Math.sin(angle) * speedBase,
          alpha: 1,
          decay: style === 1 ? 0.008 + Math.random() * 0.009 : 0.013 + Math.random() * 0.014,
          gravity: style === 1 ? 0.068 : 0.045,
          drag: style === 1 ? 0.965 : 0.955,
          size: style === 3 ? 2.6 + Math.random() * 1.5 : 1.5 + Math.random() * 1.9,
          color,
          twinkle: Math.random() > 0.45,
          trail: [],
        });
      }

      // Inner bright core flash
      for (let i = 0; i < 16; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.04 + Math.random() * 0.03,
          gravity: 0.01,
          drag: 0.92,
          size: 2.2,
          color: "#FFFFFF",
          twinkle: false,
          trail: [],
        });
      }
    };

    const launchRocket = (targetX, targetY) => {
      const startX =
        targetX !== undefined
          ? targetX + (Math.random() - 0.5) * 90
          : width * (0.12 + Math.random() * 0.76);
      const startY = height + 10;
      const destX =
        targetX !== undefined ? targetX : startX + (Math.random() - 0.5) * 140;
      const destY =
        targetY !== undefined ? targetY : height * (0.12 + Math.random() * 0.42);
      const flightFrames = 32 + Math.random() * 16;
      const palette =
        FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];

      rockets.push({
        x: startX,
        y: startY,
        vx: (destX - startX) / flightFrames,
        vy: (destY - startY) / flightFrames,
        destY,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    // Expose manual launch / barrage API to parent component
    launchRef.current = {
      burstAt: (x, y) => createBurst(x, y),
      barrage: () => {
        for (let i = 0; i < 6; i++) {
          setTimeout(() => {
            const x = width * (0.12 + (i / 5) * 0.76) + (Math.random() - 0.5) * 60;
            const y = height * (0.14 + Math.random() * 0.36);
            createBurst(x, y);
          }, i * 160);
        }
      },
    };

    // Initial grand opening bursts
    launchRocket(width * 0.22, height * 0.24);
    launchRocket(width * 0.78, height * 0.26);
    setTimeout(() => createBurst(width * 0.5, height * 0.2, FIREWORK_PALETTES[0]), 260);
    setTimeout(() => launchRocket(width * 0.16, height * 0.42), 550);
    setTimeout(() => launchRocket(width * 0.84, height * 0.4), 720);

    // Ambient continuous fireworks
    const interval = setInterval(() => {
      if (rockets.length < 4 && particles.length < 460) {
        launchRocket();
      }
    }, 950);

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      // Soft translucent clear creates comet tails
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      // Update shockwave rings
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const s = shockwaves[i];
        s.r += (s.maxR - s.r) * 0.14;
        s.alpha -= 0.032;
        if (s.alpha <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = s.alpha * 0.55;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Update rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;

        // Draw rocket trail
        for (let t = 0; t < r.trail.length; t++) {
          const p = r.trail[t];
          ctx.beginPath();
          ctx.arc(p.x, p.y, (t / r.trail.length) * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = r.color;
          ctx.globalAlpha = (t / r.trail.length) * 0.7;
          ctx.fill();
        }

        // Rocket head
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.globalAlpha = 1;
        ctx.fill();

        if (r.y <= r.destY) {
          createBurst(r.x, r.y, r.palette);
          rockets.splice(i, 1);
        }
      }

      // Update sparks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.55 + Math.random() * 0.45 : 1;

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.48 * flicker;
          ctx.lineWidth = p.size * 0.85;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * flicker;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, [launchRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}

/* ── Animated Architectural Sunburst & Arches SVG ──────────────────────────── */
function GoldenBlueprintBackdrop() {
  return (
    <svg
      viewBox="0 0 600 420"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
    >
      <defs>
        <linearGradient id="ny-gold-line" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0" />
          <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Concentric architectural arches drawing in */}
      {[120, 175, 230].map((r, i) => (
        <motion.circle
          key={r}
          cx="300"
          cy="210"
          r={r}
          stroke="url(#ny-gold-line)"
          strokeWidth={i === 0 ? 1.2 : 0.75}
          strokeDasharray={i === 1 ? "4 8" : undefined}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1, rotate: i === 1 ? 360 : -360 }}
          transition={{
            pathLength: { duration: 1.6, delay: 0.2 + i * 0.15, ease: "easeInOut" },
            opacity: { duration: 0.8, delay: 0.2 + i * 0.15 },
            rotate: { duration: 55 + i * 20, repeat: Infinity, ease: "linear" },
          }}
          style={{ transformOrigin: "300px 210px" }}
        />
      ))}

      {/* Precision crosshairs */}
      <motion.line
        x1="300"
        y1="10"
        x2="300"
        y2="410"
        stroke="rgba(253, 230, 138, 0.16)"
        strokeWidth="0.7"
        strokeDasharray="3 7"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: "easeOut" }}
        style={{ transformOrigin: "300px 210px" }}
      />
      <motion.line
        x1="20"
        y1="210"
        x2="580"
        y2="210"
        stroke="rgba(253, 230, 138, 0.16)"
        strokeWidth="0.7"
        strokeDasharray="3 7"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: "easeOut" }}
        style={{ transformOrigin: "300px 210px" }}
      />
    </svg>
  );
}

/* ── Main New Year 2027 Wish Popup ─────────────────────────────────────────── */
export default function NewYearPopup({ onClose }) {
  const [flipped, setFlipped] = useState(false);
  const [burstPulse, setBurstPulse] = useState(0);
  const launchRef = useRef(null);
  const cardRef = useRef(null);

  // 3D tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["10%", "90%"]);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(380px circle at ${gx} ${gy}, rgba(253,230,138,0.16), transparent 65%)`
  );

  const fireConfettiVolley = useCallback(() => {
    const colors = ["#FDE68A", "#F59E0B", "#FFFFFF", "#7DD3FC", "#FB7185"];
    try {
      confetti({
        particleCount: 65,
        angle: 60,
        spread: 68,
        origin: { x: 0.04, y: 0.72 },
        colors,
        zIndex: 200,
      });
      confetti({
        particleCount: 65,
        angle: 120,
        spread: 68,
        origin: { x: 0.96, y: 0.72 },
        colors,
        zIndex: 200,
      });
      setTimeout(() => {
        confetti({
          particleCount: 55,
          spread: 110,
          origin: { x: 0.5, y: 0.35 },
          startVelocity: 38,
          colors,
          zIndex: 200,
        });
      }, 220);
    } catch {}
  }, []);

  const handleCelebrateAgain = useCallback(() => {
    setBurstPulse((n) => n + 1);
    fireConfettiVolley();
    launchRef.current?.barrage?.();
  }, [fireConfettiVolley]);

  // Lock scroll & Escape to close
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);

    // Trigger dramatic 2026 -> 2027 flip + confetti volley
    const flipTimer = setTimeout(() => {
      setFlipped(true);
      setBurstPulse(1);
      fireConfettiVolley();
    }, 620);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(flipTimer);
    };
  }, [onClose, fireConfettiVolley]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      launchRef.current?.burstAt?.(e.clientX, e.clientY);
    }
  };

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const titleWords = ["Happy", "New", "Year"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden p-4 sm:p-6 cursor-crosshair"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% 25%, rgba(16, 28, 66, 0.96) 0%, rgba(4, 9, 24, 0.97) 55%, rgba(2, 4, 12, 0.99) 100%)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-year-wish-title"
    >
      {/* Inline keyframes for conic-border beam, shimmer text, and ambient float */}
      <style>{`
        @keyframes nySpinBorder {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes nyGoldShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes nyTwinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.35); }
        }
        @keyframes nyFloatUp {
          0% { transform: translateY(105vh) translateX(0px); opacity: 0; }
          15% { opacity: 0.9; }
          85% { opacity: 0.6; }
          100% { transform: translateY(-10vh) translateX(var(--ny-drift, 20px)); opacity: 0; }
        }
        .ny-shimmer-gold {
          background: linear-gradient(
            115deg,
            #fef3c7 0%,
            #f59e0b 24%,
            #ffffff 48%,
            #fbbf24 72%,
            #7dd3fc 100%
          );
          background-size: 260% 260%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: nyGoldShimmer 4.5s ease-in-out infinite;
        }
      `}</style>

      {/* Ambient deep cosmic aurora glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 22%, rgba(245,158,11,0.18) 0%, transparent 42%), radial-gradient(circle at 82% 76%, rgba(56,189,248,0.16) 0%, transparent 42%), radial-gradient(circle at 50% 88%, rgba(168,85,247,0.12) 0%, transparent 45%), radial-gradient(circle at 50% 50%, rgba(251,191,36,0.08) 0%, transparent 58%)",
        }}
      />

      {/* Subtle architectural night-sky horizon grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(253,230,138,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(253,230,138,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 80%)",
        }}
      />

      {/* Twinkling starfield */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        {STARS.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              boxShadow: "0 0 8px rgba(253,230,138,0.8)",
              animation: `nyTwinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Rising golden embers */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {FLOATING_SPARKS.map((p) => (
          <span
            key={p.id}
            className="absolute bottom-0 rounded-full bg-gradient-to-t from-amber-500 to-yellow-100"
            style={{
              left: `${p.x}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              boxShadow: "0 0 12px rgba(251,191,36,0.9)",
              "--ny-drift": `${p.drift}px`,
              animation: `nyFloatUp ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Live interactive fireworks canvas */}
      <FireworksCanvas launchRef={launchRef} />

      {/* 3D Perspective Stage */}
      <div
        className="relative z-10 w-full max-w-[600px] cursor-default"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.72, y: 40, rotateX: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 24 }}
          transition={{ type: "spring", stiffness: 150, damping: 18 }}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className={`${spaceGrotesk.className} relative rounded-[32px] p-[2px] shadow-[0_40px_120px_-10px_rgba(0,0,0,0.9),0_0_60px_-15px_rgba(245,158,11,0.38),0_0_50px_-20px_rgba(56,189,248,0.3)]`}
        >
          {/* Orbiting Neon / Molten Gold Border Beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]"
          >
            <div
              className="absolute -inset-[65%]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(251,191,36,0.95) 55deg, #ffffff 80deg, transparent 130deg, rgba(56,189,248,0.85) 225deg, #fde68a 265deg, transparent 320deg)",
                animation: "nySpinBorder 5.5s linear infinite",
              }}
            />
          </div>

          {/* Inner Glass Card (opaque obsidian backdrop so border beam only shines on the 2px edge) */}
          <div
            className="relative z-[2] overflow-hidden rounded-[30px] px-6 pb-8 pt-10 text-center text-white sm:px-12 sm:pb-10 sm:pt-12"
            style={{
              background:
                "radial-gradient(ellipse 85% 60% at 50% 0%, rgba(245,158,11,0.14) 0%, transparent 60%), radial-gradient(ellipse 75% 55% at 50% 100%, rgba(56,189,248,0.12) 0%, transparent 60%), linear-gradient(160deg, #071026 0%, #030714 55%, #060b1d 100%)",
            }}
          >
            {/* Dynamic cursor spotlight glare */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{ background: glareBg }}
            />

            {/* Subtle architectural blueprint circles */}
            <GoldenBlueprintBackdrop />

            {/* Subtle grid texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Top Close Button */}
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close New Year wish"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.92 }}
              className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-300 backdrop-blur-md transition-colors hover:border-amber-300/60 hover:bg-amber-400/20 hover:text-amber-100"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </motion.button>

            {/* Foreground Content */}
            <div className="relative z-10 flex flex-col items-center">
              {/* Top Pill Badge */}
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-500/10 px-4 py-1.5 backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-amber-200">
                  DiscoverArch Wishes You
                </span>
                <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
              </motion.div>

              {/* Kinetic Headline */}
              <h2
                id="new-year-wish-title"
                className={`${playfair.className} mt-5 flex flex-wrap items-center justify-center gap-x-3 text-4xl font-semibold italic leading-tight tracking-tight text-white sm:text-5xl`}
              >
                {titleWords.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.65,
                      delay: 0.22 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </h2>

              {/* Hero 2026 -> 2027 Mechanical Flip + Shockwave */}
              <div className="relative mt-4 flex items-center justify-center py-2 select-none">
                {/* Pulsing shockwave ring on flip & celebrate clicks */}
                <AnimatePresence>
                  {burstPulse > 0 && (
                    <motion.span
                      key={burstPulse}
                      aria-hidden="true"
                      initial={{ scale: 0.35, opacity: 0.9 }}
                      animate={{ scale: 2.35, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.05, ease: "easeOut" }}
                      className="pointer-events-none absolute h-32 w-32 rounded-full border-2 border-amber-300/70"
                      style={{
                        boxShadow: "0 0 40px rgba(251,191,36,0.55)",
                      }}
                    />
                  )}
                </AnimatePresence>

                <div className="relative flex items-center text-[72px] font-bold leading-none tracking-[-0.04em] sm:text-[108px]">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, delay: 0.3 }}
                    className="ny-shimmer-gold drop-shadow-[0_0_28px_rgba(251,191,36,0.45)]"
                  >
                    202
                  </motion.span>

                  {/* Animated last digit flipping from 6 to 7 */}
                  <div
                    className="relative inline-flex h-[1em] w-[0.62em] items-center justify-center overflow-hidden"
                    style={{ perspective: "400px" }}
                  >
                    <AnimatePresence mode="wait">
                      {!flipped ? (
                        <motion.span
                          key="digit-6"
                          initial={{ y: 0, opacity: 1 }}
                          exit={{
                            y: -90,
                            rotateX: 75,
                            opacity: 0,
                            filter: "blur(6px)",
                          }}
                          transition={{ duration: 0.42, ease: "easeIn" }}
                          className="absolute text-slate-400/70"
                        >
                          6
                        </motion.span>
                      ) : (
                        <motion.span
                          key="digit-7"
                          initial={{
                            y: 90,
                            rotateX: -75,
                            opacity: 0,
                            scale: 1.25,
                            filter: "blur(6px)",
                          }}
                          animate={{
                            y: 0,
                            rotateX: 0,
                            opacity: 1,
                            scale: 1,
                            filter: "blur(0px)",
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 220,
                            damping: 14,
                          }}
                          className="ny-shimmer-gold absolute drop-shadow-[0_0_36px_rgba(253,230,138,0.85)]"
                        >
                          7
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Short Heartfelt Wish */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.78, duration: 0.6 }}
                className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-[15.5px]"
              >
                May this year bring bold ideas, fearless creativity, timeless
                spaces, and breakthroughs that turn your wildest visions into
                reality.
              </motion.p>

              {/* Golden Divider Line */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.92, duration: 0.7 }}
                className="my-6 h-px w-40 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent"
              />

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.55 }}
                className="flex flex-wrap items-center justify-center gap-3"
              >
                <motion.button
                  type="button"
                  onClick={handleCelebrateAgain}
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 px-6 text-sm font-bold text-[#0b1020] shadow-[0_0_32px_rgba(245,158,11,0.45)] transition-shadow hover:shadow-[0_0_44px_rgba(251,191,36,0.75)]"
                >
                  <PartyPopper className="h-4 w-4" strokeWidth={2.2} />
                  <span>Fireworks!</span>
                </motion.button>

              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex h-11 items-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-amber-200/50 hover:bg-white/20"
              >
                Enter 2027
              </motion.button>
              </motion.div>

              {/* Subtle Interactive Hint */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.35, duration: 0.6 }}
                className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400/80"
              >
                Tap anywhere in the sky to launch fireworks
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
