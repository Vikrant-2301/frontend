"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const TARGET_EVENTS = [
  { label: "Submission Deadline",   date: new Date("2026-11-07T23:59:59+05:30"), cta: "Submit Now" },
  { label: "Late Registration",     date: new Date("2026-11-05T23:59:59+05:30"), cta: "Register Late" },
  { label: "Standard Reg. Closes",  date: new Date("2026-10-30T23:59:59+05:30"), cta: "Register Now" },
  { label: "Early Bird Deadline",   date: new Date("2026-09-25T23:59:59+05:30"), cta: "Register Early" },
];

function getNextEvent() {
  const now = Date.now();
  for (const ev of TARGET_EVENTS) {
    if (ev.date.getTime() > now) return ev;
  }
  return null; // competition over
}

function useCountdown(target) {
  const [remaining, setRemaining] = useState(() => {
    if (!target) return null;
    return Math.max(0, target.getTime() - Date.now());
  });

  useEffect(() => {
    if (!target) return;
    const id = setInterval(() => {
      const diff = Math.max(0, target.getTime() - Date.now());
      setRemaining(diff);
      if (diff === 0) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!remaining && remaining !== 0) return null;

  const totalSeconds = Math.floor(remaining / 1000);
  const d = Math.floor(totalSeconds / 86400);
  const h = Math.floor((totalSeconds % 86400) / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  return { d, h, m, s };
}

function Digit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      {/* Flip-style number block */}
      <div className="relative overflow-hidden">
        <motion.div
          key={value}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="text-[clamp(3.5rem,10vw,8rem)] font-black leading-none tracking-[-0.05em] text-white tabular-nums"
        >
          {String(value).padStart(2, "0")}
        </motion.div>
      </div>
      <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-stone-500 mt-2">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const nextEvent = getNextEvent();
  const time = useCountdown(nextEvent?.date ?? null);

  if (!nextEvent) return null; // Don't show after competition ends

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

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-14 pb-6 border-b border-white/10"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-emerald-400/70">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Countdown
          </span>
          <span className="text-[11px] font-mono text-stone-700 tracking-widest">
            — {nextEvent.label}
          </span>
        </motion.div>

        {/* Digits */}
        {time ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-start justify-center gap-6 sm:gap-10 lg:gap-16 mb-14"
          >
            <Digit value={time.d} label="Days" />

            <div className="text-[clamp(2rem,6vw,5rem)] font-black text-stone-700 leading-none pt-1 select-none">
              :
            </div>

            <Digit value={time.h} label="Hours" />

            <div className="text-[clamp(2rem,6vw,5rem)] font-black text-stone-700 leading-none pt-1 select-none">
              :
            </div>

            <Digit value={time.m} label="Minutes" />

            <div className="text-[clamp(2rem,6vw,5rem)] font-black text-stone-700 leading-none pt-1 select-none">
              :
            </div>

            <Digit value={time.s} label="Seconds" />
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
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-stone-600 mb-1">
              Until {nextEvent.label}
            </p>
            <p className="text-sm text-stone-400 font-light">
              Deadline strictly observed at <span className="text-white font-medium">11:59 PM IST</span>. No extensions.
            </p>
          </div>

          <a
            href="/register"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#064e3b] text-white text-sm font-semibold rounded-full hover:bg-[#043d2e] transition-all duration-300 flex-shrink-0"
          >
            <span>{nextEvent.cta}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
