"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const COMPETITION_START = new Date("2026-09-07T14:00:00+05:30");
const SUBMISSION_DEADLINE = new Date("2026-11-20T23:59:59+05:30");
const WINNER_ANNOUNCEMENT = new Date("2027-01-31T23:59:59+05:30");

function getActiveStage() {
  const now = Date.now();
  if (now < COMPETITION_START.getTime()) {
    return {
      label: "Competition Starts",
      subLabel: "Until Competition Starts",
      date: COMPETITION_START,
      cta: "Register Now",
      note: "Competition officially launches on September 7, 2026 at 2:00 PM IST. Brief released & registrations open.",
    };
  }
  if (now < SUBMISSION_DEADLINE.getTime()) {
    return {
      label: "Submission Deadline",
      subLabel: "Until Submission Deadline",
      date: SUBMISSION_DEADLINE,
      cta: "Submit Now",
      note: "Deadline strictly observed at 11:59 PM IST. No extensions.",
    };
  }
  return {
    label: "Winner Announcement",
    subLabel: "Until Winner Announcement",
    date: WINNER_ANNOUNCEMENT,
    cta: "View Timeline",
    note: "Submissions closed. Results will be announced on January 31, 2027.",
  };
}

function Digit({ value, label }) {
  return (
    <div className="flex flex-col items-center min-w-0">
      {/* Flip-style number block */}
      <div className="relative overflow-hidden">
        <motion.div
          key={value}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="text-[clamp(2.1rem,8.5vw,7.5rem)] font-black leading-none tracking-[-0.04em] text-white tabular-nums"
        >
          {String(value).padStart(2, "0")}
        </motion.div>
      </div>
      <span className="text-[9px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.25em] text-stone-500 mt-1.5 sm:mt-2 text-center">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const [stage, setStage] = useState(() => getActiveStage());
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const tick = () => {
      const current = getActiveStage();
      setStage(current);
      const diff = Math.max(0, current.date.getTime() - Date.now());
      const totalSeconds = Math.floor(diff / 1000);
      const d = Math.floor(totalSeconds / 86400);
      const h = Math.floor((totalSeconds % 86400) / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;
      setTimeLeft({ d, h, m, s });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="countdown"
      className="relative bg-[#061a12] overflow-hidden"
    >
      {/* Subtle architectural grid — static */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial green glow at center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(6,78,59,0.35) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-10 md:px-16 lg:px-24 py-14 sm:py-28">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 sm:gap-3 mb-8 sm:mb-14 pb-4 sm:pb-6 border-b border-white/10"
        >
          <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] text-emerald-400/70">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Countdown
          </span>
          <span className="text-[10px] sm:text-[11px] font-mono text-stone-500 tracking-wider sm:tracking-widest">
            — {stage.label}
          </span>
        </motion.div>

        {/* Digits */}
        {timeLeft ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-start justify-center gap-1.5 xs:gap-3 sm:gap-8 md:gap-12 lg:gap-16 mb-10 sm:mb-14 w-full max-w-full"
          >
            <Digit value={timeLeft.d} label="Days" />

            <div className="text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-stone-700 leading-none pt-1 sm:pt-2 select-none">
              :
            </div>

            <Digit value={timeLeft.h} label="Hours" />

            <div className="text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-stone-700 leading-none pt-1 sm:pt-2 select-none">
              :
            </div>

            <Digit value={timeLeft.m} label="Minutes" />

            <div className="text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-stone-700 leading-none pt-1 sm:pt-2 select-none">
              :
            </div>

            <Digit value={timeLeft.s} label="Seconds" />
          </motion.div>
        ) : (
          <div className="flex items-center justify-center py-16">
            <div className="text-stone-600 font-mono text-sm uppercase tracking-widest">Loading…</div>
          </div>
        )}

        {/* Bottom — deadline label + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 border-t border-white/10"
        >
          <div className="text-center sm:text-left">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400 mb-1">
              {stage.subLabel}
            </p>
            <p className="text-sm text-stone-400 font-light">
              {stage.note}
            </p>
          </div>

          <a
            href="/register?competition=socialhub-2"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#064e3b] text-white text-sm font-semibold rounded-full hover:bg-[#043d2e] transition-all duration-300 flex-shrink-0 cursor-pointer"
          >
            <span>{stage.cta}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
