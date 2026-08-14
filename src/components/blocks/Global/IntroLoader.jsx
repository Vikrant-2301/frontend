"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const WORDS = [
  { text: "स्वतंत्रता दिवस", lang: "Hindi" },
  { text: "Vande Mataram", lang: "Sanskrit" },
  { text: "நிலையுரிமை தினம்", lang: "Tamil" },
  { text: "స్వాతంత్ర్య దినోత్సవం", lang: "Telugu" },
  { text: "ಚಾತಂತ್ರ್ಯ ದಿನ", lang: "Kannada" },
  { text: "സ്വാതന്ത്ര്യദിനം", lang: "Malayalam" },
  { text: "স্বাধীনতা দিবস", lang: "Bengali" },
  { text: "ਸੁਤੰਤਰਤਾ ਦਿਵਸ", lang: "Punjabi" },
  { text: "Independence Day", lang: "English" },
];

/* ── Ashoka Chakra (SVG) ── */
function AshokaChakra({ size = 110 }) {
  const cx = size / 2, cy = size / 2;
  const outerR = size * 0.44, innerR = size * 0.14, hubR = size * 0.06;
  const color = "#06038D";
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={outerR} fill="none" stroke={color} strokeWidth={size * 0.038} />
      <circle cx={cx} cy={cy} r={innerR} fill="none" stroke={color} strokeWidth={size * 0.024} />
      <circle cx={cx} cy={cy} r={hubR} fill={color} />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i * 15) * (Math.PI / 180);
        return (
          <line key={i}
            x1={cx + innerR * Math.cos(a)} y1={cy + innerR * Math.sin(a)}
            x2={cx + outerR * Math.cos(a)} y2={cy + outerR * Math.sin(a)}
            stroke={color} strokeWidth={size * 0.017} strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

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
  color: i % 3 === 0 ? "#FF9933" : i % 3 === 1 ? "rgba(255,255,255,0.6)" : "#138808",
  size: 3 + Math.random() * 5,
  delay: Math.random() * 3,
  duration: 2 + Math.random() * 2,
}));

export default function IntroLoader() {
  const [visible, setVisible] = useState(false);
  const [index,   setIndex]   = useState(0);
  const [phase,   setPhase]   = useState("words");
  const timerRef = useRef(null);

  useEffect(() => {
    const played = sessionStorage.getItem("introPlayed_v6");
    if (!played) {
      sessionStorage.setItem("introPlayed_v6", "true");
      setVisible(true);
      document.body.style.overflow = "hidden";
    }
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    if (!visible || phase !== "words") return;
    const isLast = index === WORDS.length - 1;
    const delay = isLast ? 750 : index === 0 ? 650 : 320;
    timerRef.current = setTimeout(() => {
      isLast ? setPhase("finale") : setIndex(i => i + 1);
    }, delay);
    return () => clearTimeout(timerRef.current);
  }, [index, visible, phase]);

  useEffect(() => {
    if (phase !== "finale") return;
    timerRef.current = setTimeout(() => {
      setPhase("exit");
      document.body.style.overflow = "";
    }, 2800);
    return () => clearTimeout(timerRef.current);
  }, [phase]);

  const onExitComplete = () => { if (phase === "exit") setVisible(false); };

  if (!visible) return null;

  const progress = phase === "finale" ? 100 : Math.round((index / (WORDS.length - 1)) * 90);

  return (
    <>
      <style>{`
        @keyframes da-spin   { to { transform: rotate(360deg); } }
        @keyframes da-chakra-glow {
          0%, 100% { filter: drop-shadow(0 0 12px rgba(6,3,141,0.7)) drop-shadow(0 0 30px rgba(6,3,141,0.35)); }
          50%       { filter: drop-shadow(0 0 22px rgba(6,3,141,0.95)) drop-shadow(0 0 55px rgba(6,3,141,0.5)); }
        }
        @keyframes da-shift {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes da-beam-saffron {
          0%, 100% { opacity: 0.07; transform: translateX(-50%) scaleY(1); }
          50%       { opacity: 0.18; transform: translateX(-50%) scaleY(1.15); }
        }
        @keyframes da-beam-green {
          0%, 100% { opacity: 0.07; transform: translateX(-50%) scaleY(1); }
          50%       { opacity: 0.18; transform: translateX(-50%) scaleY(1.15); }
        }
        @keyframes da-word-bg {
          0%,100% { opacity: 0.03; }
          50%      { opacity: 0.07; }
        }
        .da-spin    { animation: da-spin 3s linear infinite; }
        .da-chakra  { animation: da-chakra-glow 2s ease-in-out infinite; }
        .da-tri {
          background: linear-gradient(90deg,
            #FF9933 0%, #FF9933 28%,
            #ffffff 40%, #ffffff 60%,
            #138808 72%, #138808 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: da-shift 2s linear infinite;
        }
        .da-beam-saffron {
          animation: da-beam-saffron 3s ease-in-out infinite;
        }
        .da-beam-green {
          animation: da-beam-green 3s ease-in-out 1.5s infinite;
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

            {/* ── Tricolor top stripe ── */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, display: "flex", zIndex: 2 }}>
              <div style={{ flex: 1, background: "#FF9933" }} />
              <div style={{ flex: 1, background: "#ffffff" }} />
              <div style={{ flex: 1, background: "#138808" }} />
            </div>

            {/* ── Tricolor bottom stripe ── */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 5, display: "flex", zIndex: 2 }}>
              <div style={{ flex: 1, background: "#FF9933" }} />
              <div style={{ flex: 1, background: "#ffffff" }} />
              <div style={{ flex: 1, background: "#138808" }} />
            </div>

            {/* ── Progress bar ── */}
            <div style={{ position: "absolute", top: 5, left: 0, right: 0, height: 2, background: "rgba(255,255,255,0.06)", zIndex: 3 }}>
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.38, ease: "linear" }}
                style={{ height: "100%", background: "linear-gradient(90deg,#FF9933,#ffffff 50%,#138808)" }}
              />
            </div>

            {/* ── Saffron beam top ── */}
            <div className="da-beam-saffron" style={{
              position: "absolute", top: 0, left: "50%",
              width: 700, height: 260, pointerEvents: "none",
              background: "radial-gradient(ellipse at top, rgba(255,153,51,0.18) 0%, transparent 65%)",
              filter: "blur(32px)",
            }} />

            {/* ── Green beam bottom ── */}
            <div className="da-beam-green" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: 700, height: 260, pointerEvents: "none",
              background: "radial-gradient(ellipse at bottom, rgba(19,136,8,0.18) 0%, transparent 65%)",
              filter: "blur(32px)",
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
                    {WORDS[index].lang && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.22 }}
                        style={{
                          color: "rgba(255,255,255,0.28)",
                          fontSize: "0.6rem",
                          letterSpacing: "0.5em",
                          textTransform: "uppercase",
                          fontWeight: 500,
                          borderTop: "1px solid rgba(255,255,255,0.1)",
                          paddingTop: 8,
                          paddingLeft: "0.5em",
                        }}
                      >
                        {WORDS[index].lang}
                      </motion.span>
                    )}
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
                {/* Chakra */}
                <motion.div
                  initial={{ scale: 0.3, opacity: 0, rotate: -180 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ duration: 0.65, ease: [0.34, 1.5, 0.64, 1] }}
                  className="da-spin da-chakra"
                >
                  <AshokaChakra size={100} />
                </motion.div>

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
                      filter: "drop-shadow(0 0 18px rgba(255,153,51,0.35)) drop-shadow(0 0 40px rgba(19,136,8,0.2))",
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

                  {/* Tricolor wordmark */}
                  <span className="da-tri" style={{ fontWeight: 800, fontSize: "clamp(2.2rem, 6.5vw, 3.8rem)", letterSpacing: "-0.02em" }}>
                    DiscoverArch
                  </span>

                  {/* Proudly Indian tagline */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.44, duration: 0.38 }}
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <div style={{ height: 1, width: 36, background: "linear-gradient(to right, transparent, rgba(255,153,51,0.5))" }} />
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.65rem", letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 600 }}>
                      Proudly Indian
                    </span>
                    <div style={{ height: 1, width: 36, background: "linear-gradient(to left, transparent, rgba(19,136,8,0.5))" }} />
                  </motion.div>
                </motion.div>

                {/* 78th badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.65, duration: 0.38, ease: [0.34, 1.3, 0.64, 1] }}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "6px 20px", borderRadius: 99,
                    border: "1px solid rgba(255,255,255,0.13)",
                    background: "rgba(255,255,255,0.05)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <span style={{ fontSize: 16 }}>🇮🇳</span>
                  <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>
                    79th Independence Day
                  </span>
                </motion.div>

                {/* Jai Hind */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.85, duration: 0.5 }}
                  style={{
                    color: "rgba(255,153,51,0.55)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.5em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    marginTop: -8,
                  }}
                >
                  Jai Hind
                </motion.p>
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
