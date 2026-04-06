"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaHome, FaRedo, FaGamepad, FaLayerGroup } from "react-icons/fa";
import { MoveRight, RefreshCcw, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SnakeGame from "@/components/blocks/Home/snake-game";
import TowerGame from "@/components/blocks/Home/tower-game";

/* ── tiny helpers ───────────────────────────────────────── */
function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Label({ text, dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-[10px] font-bold tracking-[0.26em] uppercase ${dark ? "text-blue-400" : "text-blue-700"
          }`}
      >
        {text}
      </span>
    </div>
  );
}

/* ── main page ─────────────────────────────────────────── */
const ErrorPage = () => {
  const [activeGame, setActiveGame] = useState("snake");

  useEffect(() => {
    document.body.style.overscrollBehavior = "auto";
    document.documentElement.style.overscrollBehavior = "auto";
  }, []);

  return (
    <>
      {/* ══════════════ TOP — WHITE panel ══════════════ */}
      <section className="relative bg-white overflow-hidden border-t border-slate-100">
        {/* Soft blue radial */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(219,234,254,0.55) 0%, transparent 70%)",
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(100,116,139,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20 md:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* LEFT — messaging */}
            <div className="flex flex-col items-start text-left order-2 lg:order-1">
              <FadeLine className="mb-7">
                <Label text="Error 404" />
              </FadeLine>

              <FadeLine delay={0.1} className="mb-5">
                <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-bold tracking-tight text-slate-900 leading-[1.12]">
                  Page Not Found.
                </h1>
              </FadeLine>

              <FadeLine delay={0.2}>
                <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-md mb-2">
                  The blueprint for this page seems to be missing. While we
                  investigate, take a moment to decompress with a quick game on
                  the right.
                </p>
              </FadeLine>

              {/* Divider */}
              <FadeLine delay={0.25} className="w-full mt-8 mb-8">
                <div className="h-px bg-slate-100 w-full" />
              </FadeLine>

              {/* Buttons */}
              <FadeLine delay={0.3} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Link
                  href="/"
                  className="group flex items-center justify-center gap-2.5 px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                >
                  <FaHome className="w-3.5 h-3.5 shrink-0" />
                  Return Home
                  <MoveRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <button
                  onClick={() => window.location.reload()}
                  className="flex items-center justify-center gap-2.5 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all duration-300"
                >
                  <RefreshCcw className="w-3.5 h-3.5 text-slate-400" />
                  Reload Page
                </button>
              </FadeLine>

              {/* Stat strip */}
              <FadeLine delay={0.4} className="mt-10 flex gap-6">
                {[
                  { n: "5K+", l: "Active Students" },
                  { n: "250+", l: "Partner Colleges" },
                  { n: "25+", l: "Countries" },
                ].map((s) => (
                  <div key={s.n} className="flex flex-col">
                    <span className="text-lg font-bold text-slate-900">{s.n}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{s.l}</span>
                  </div>
                ))}
              </FadeLine>
            </div>

            {/* RIGHT — game panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 lg:order-2 flex flex-col items-center w-full"
            >
              <GamePanel activeGame={activeGame} setActiveGame={setActiveGame} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════ BOTTOM — DARK nav bar ══════════════ */}
      <section
        className="relative py-10 overflow-hidden"
        style={{ background: "#02091a" }}
      >
        {/* Top edge accent */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg,transparent,rgba(29,78,216,0.4),transparent)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <Label text="Quick Navigation" dark />
              <p className="text-slate-500 text-sm mt-3 max-w-sm leading-relaxed">
                Here are some pages you might be looking for while we sort out this detour.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { href: "/competitions", label: "Competitions" },
                { href: "/about", label: "About Us" },
                { href: "/featured", label: "Featured Work" },
                { href: "/resources", label: "Resources" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold text-slate-400 hover:text-white hover:border-blue-500/40 transition-all duration-300"
                  style={{
                    borderColor: "rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <ArrowLeft className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

/* ══════════════ Game Panel Component ══════════════ */
function GamePanel({ activeGame, setActiveGame }) {
  return (
    <div className="w-full max-w-[420px] mx-auto flex flex-col">
      {/* Tab bar */}
      <div className="flex p-1 bg-slate-100 border border-slate-200 rounded-2xl mb-3 gap-1">
        {[
          { id: "snake", icon: FaGamepad, label: "Snake" },
          { id: "tower", icon: FaLayerGroup, label: "Tower" },
        ].map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveGame(id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold rounded-xl transition-all duration-300 ${activeGame === id
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800"
              }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {label}
          </button>
        ))}
      </div>

      {/* Game container */}
      <div
        className="w-full rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white"
        style={{ minHeight: "460px" }}
      >
        {/* Game header strip */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full bg-green-400" />
          </div>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">
            {activeGame === "snake" ? "Snake Game" : "Tower Stacker"}
          </span>
          <div className="w-12" />
        </div>

        {/* Animated game */}
        <div className="relative w-full" style={{ height: "420px" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 flex items-center justify-center p-4"
            >
              {activeGame === "snake" ? <SnakeGame /> : <TowerGame />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Hint */}
      <p className="mt-3 text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.22em]">
        {activeGame === "snake"
          ? "↑ ↓ ← → Arrow keys or swipe to move"
          : "Click / Tap / Space to stack"}
      </p>
    </div>
  );
}

export default ErrorPage;