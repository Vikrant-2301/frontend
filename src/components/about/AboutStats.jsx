"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  { end: 5000, suffix: "+", label: "Students", sub: "Across all programmes" },
  { end: 250, suffix: "+", label: "Colleges", sub: "Institutions worldwide" },
  { end: 25, suffix: "+", label: "Countries", sub: "Global representation" },
  {
    end: 40,
    suffix: "+",
    label: "Projects Featured",
    sub: "On the world stage",
  },
];

export default function AboutStats() {
  return (
    <section
      className="relative py-16 md:py-20 overflow-hidden"
      style={{ background: "#02091a" }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(29,78,216,0.6), transparent)",
        }}
      />
      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)",
        }}
      />
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[180px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(29,78,216,0.1) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden border"
          style={{
            borderColor: "rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          {stats.map(({ end, suffix, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col items-center text-center px-4 sm:px-6 py-8 sm:py-10 md:py-14 hover:bg-white/[0.025] transition-colors duration-500"
              style={
                i < stats.length - 1
                  ? { borderRight: "1px solid rgba(255,255,255,0.05)" }
                  : {}
              }
            >
              {/* Accent top line */}
              <div
                className="w-5 h-[2px] rounded-full mb-5 sm:mb-7 group-hover:w-10 transition-all duration-500"
                style={{
                  background: "linear-gradient(90deg, #1d4ed8, #3b82f6)",
                }}
              />
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-none tabular-nums">
                <CountUp
                  end={end}
                  duration={2}
                  separator=","
                  enableScrollSpy
                  scrollSpyDelay={60}
                />
                <span style={{ color: "#3b82f6" }}>{suffix}</span>
              </div>
              <p className="mt-2 sm:mt-3 text-[10px] sm:text-xs font-semibold text-white/65 tracking-wide uppercase">
                {label}
              </p>
              <p className="mt-1 text-[9px] sm:text-[10px] text-slate-700 tracking-wide">
                {sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
