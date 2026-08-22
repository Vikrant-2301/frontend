"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const WORDS = [
  { text: "Welcome", lang: "English" },
  { text: "स्वागत है", lang: "Hindi" },
  { text: "স্বাগতম", lang: "Bengali" },
  { text: "வரவேற்பு", lang: "Tamil" },
  { text: "స్వాగతం", lang: "Telugu" },
  { text: "ಸ್ವಾಗತ", lang: "Kannada" },
  { text: "സ്വാഗതം", lang: "Malayalam" },
  { text: "ਸਵਾਗਤ ਹੈ", lang: "Punjabi" },
  { text: "સ્વાગત છે", lang: "Gujarati" },
  { text: "Welcome", lang: "English" },
];

/* ── Floating particle ── */
function Particle({ x, y, color, size, delay, duration }) {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        pointerEvents: "none",
        opacity: 0,
      }}
      animate={{
        y: [0, -60, -120],
        opacity: [0, 0.7, 0],
        scale: [0.5, 1, 0.3],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );
}

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  x: Math.random() * 100,
  y: 60 + Math.random() * 40,
  color: i % 3 === 0 ? "#3b82f6" : i % 3 === 1 ? "rgba(255,255,255,0.6)" : "#8b5cf6",
  size: 3 + Math.random() * 5,
  delay: Math.random() * 3,
  duration: 2 + Math.random() * 2,
}));

export default function IntroLoader() {
  const [visible, setVisible] = useState(false);
  const [index,   setIndex]   = useState(0);
  const [phase,   setPhase]   = useState("words");
  const timerRef = useRef(null);

  const cleanupIntroState = () => {
    try {
      document.documentElement.classList.remove("da-intro-active");
      document.body.style.overflow = "";
    } catch (e) {}
  };

  useEffect(() => {
    try {
      const played = sessionStorage.getItem("introPlayed_v7");
      if (!played) {
        sessionStorage.setItem("introPlayed_v7", "true");
        setVisible(true);
        document.body.style.overflow = "hidden";
      } else {
        cleanupIntroState();
      }
    } catch (e) {
      cleanupIntroState();
    }
    return () => cleanupIntroState();
  }, []);

  useEffect(() => {
    if (!visible || phase !== "words") return;
    const isLast = index === WORDS.length - 1;
    const delay = isLast ? 600 : index === 0 ? 500 : 260;
    timerRef.current = setTimeout(() => {
      isLast ? setPhase("finale") : setIndex(i => i + 1);
    }, delay);
    return () => clearTimeout(timerRef.current);
  }, [index, visible, phase]);

  useEffect(() => {
    if (phase !== "finale") return;
    timerRef.current = setTimeout(() => {
      setPhase("exit");
      cleanupIntroState();
    }, 2000);
    return () => clearTimeout(timerRef.current);
  }, [phase]);

  const onExitComplete = () => {
    if (phase === "exit") {
      cleanupIntroState();
      setVisible(false);
    }
  };

  if (!visible) return null;

  const progress = phase === "finale" ? 100 : Math.round((index / (WORDS.length - 1)) * 90);

  return (
    <>
      <style>{`
        @keyframes da-spin   { to { transform: rotate(360deg); } }
        @keyframes da-shift {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes da-word-bg {
          0%,100% { opacity: 0.03; }
          50%      { opacity: 0.07; }
        }
        .da-spin    { animation: da-spin 3s linear infinite; }
        .da-gradient-text {
          background: linear-gradient(90deg, #3b82f6, #8b5cf6, #3b82f6);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: da-shift 2s linear infinite;
        }
      `}</style>

      <AnimatePresence onExitComplete={onExitComplete}>
        {phase !== "exit" && (
          <motion.div
            key="loader"
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "fixed", inset: 0, zIndex: 99999,
              background: "#070a12",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* ── PARTICLES ── */}
            {PARTICLES.map((p, i) => (
              <Particle key={i} {...p} />
            ))}

            {/* ── Progress bar ── */}
            <div style={{ position: "absolute", top: 5, left: 0, right: 0, height: 2, background: "rgba(255,255,255,0.06)", zIndex: 3 }}>
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.38, ease: "linear" }}
                style={{ height: "100%", background: "linear-gradient(90deg,#3b82f6,#8b5cf6)" }}
              />
            </div>

            {/* ── Ambient beam top ── */}
            <div style={{
              position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
              width: "100%", height: 200, pointerEvents: "none",
              background: "radial-gradient(ellipse at top, rgba(59,130,246,0.15) 0%, transparent 70%)",
            }} />

            {/* ── Ambient beam bottom ── */}
            <div style={{
              position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
              width: "100%", height: 200, pointerEvents: "none",
              background: "radial-gradient(ellipse at bottom, rgba(139,92,246,0.15) 0%, transparent 70%)",
            }} />

            {/* ── Subtle grid texture ── */}
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              backgroundImage: "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }} />

            {/* ── WORDS PHASE ── */}
            {phase === "words" && (
              <div style={{ position: "relative", height: 160, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5 }}>
                {/* Big ghost letter background */}
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 28, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -28, scale: 1.04 }}
                    transition={{ duration: 0.28, ease: [0.33, 1, 0.68, 1] }}
                    style={{
                      position: "absolute",
                      display: "flex", flexDirection: "column",
                      alignItems: "center", gap: 12,
                      width: "100%", padding: "0 32px",
                    }}
                  >
                    <span style={{
                      color: "#ffffff",
                      fontWeight: 800,
                      fontSize: "clamp(2rem, 6vw, 4.2rem)",
                      lineHeight: 1.2,
                      textAlign: "center",
                      letterSpacing: "-0.01em",
                      textShadow: "0 0 60px rgba(255,255,255,0.08)",
                    }}>
                      {WORDS[index].text}
                    </span>

                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* ── FINALE PHASE ── */}
            {phase === "finale" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.34, 1.4, 0.64, 1] }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, zIndex: 5 }}
              >
                {/* Logo image + wordmark */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.48 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
                >
                  {/* Actual DA logo */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.18, duration: 0.44, ease: [0.34, 1.3, 0.64, 1] }}
                    style={{
                      filter: "drop-shadow(0 0 18px rgba(59,130,246,0.35)) drop-shadow(0 0 40px rgba(139,92,246,0.2))",
                      marginBottom: 4,
                    }}
                  >
                    <img
                      src="/assets/ui/full_logo.png"
                      alt="DiscoverArch"
                      style={{
                        height: 44,
                        width: "auto",
                        maxWidth: "280px",
                        objectFit: "contain",
                        filter: "invert(1) brightness(2)",
                      }}
                    />
                  </motion.div>

                  {/* Gradient wordmark */}
                  <span className="da-gradient-text" style={{ fontWeight: 800, fontSize: "clamp(2.2rem, 6.5vw, 3.8rem)", letterSpacing: "-0.02em" }}>
                    DiscoverArch
                  </span>

                  {/* Tagline */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.44, duration: 0.38 }}
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <div style={{ height: 1, width: 36, background: "linear-gradient(to right, transparent, rgba(59,130,246,0.5))" }} />
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.65rem", letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 600 }}>
                      Empowering Architects
                    </span>
                    <div style={{ height: 1, width: 36, background: "linear-gradient(to left, transparent, rgba(139,92,246,0.5))" }} />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}

            {/* ── Bottom DA label during words ── */}
            {phase === "words" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                style={{
                  position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
                  display: "flex", alignItems: "center", gap: 8, zIndex: 5,
                }}
              >
                
                <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 600 }}>
                  DiscoverArch
                </span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
