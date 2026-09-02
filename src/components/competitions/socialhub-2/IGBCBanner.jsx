"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const pillars = [
  { num: "01", title: "Passive Solar & Climate", body: "Orientation, courtyard micro-climates, thermal mass, and deep overhangs to eliminate mechanical dependency." },
  { num: "02", title: "Low-Embodied Carbon", body: "Regional stone, rammed earth, bamboo, and recycled brick — materials that carry the memory of place." },
  { num: "03", title: "Rainwater Stewardship", body: "Permeable landscapes, bioswales, and rainwater harvesting as architectural gestures, not afterthoughts." },
  { num: "04", title: "Natural Ventilation", body: "Stack-effect atria, cross-ventilated corridors, and wind-catchers drawn from vernacular typologies." },
];

export default function IGBCBanner() {
  return (
    <section
      id="igbc"
      className="relative bg-[#061a12] text-white overflow-hidden"
    >
      {/* Very subtle vertical lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "25% 100%",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Top label row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-16 pb-6 border-b border-white/10"
        >
          <Leaf className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-emerald-400/80">
            IGBC Green Building Council — Collaboration Framework
          </span>
        </motion.div>

        {/* Statement text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <h2 className="text-[clamp(2rem,4.5vw,4.5rem)] font-black leading-[1.05] tracking-[-0.035em] text-white">
              Green Architecture{" "}
              <span className="text-emerald-400">is not a feature.</span>
              <br />
              It is the foundation.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-end"
          >
            <p className="text-stone-400 text-sm sm:text-base leading-relaxed font-light">
              The Social Hub 2.0 is co-developed with the{" "}
              <span className="text-white font-medium">Indian Green Building Council (IGBC)</span> — India's
              foremost rating authority for sustainable built environments. Every design
              must demonstrate a credible commitment to these four pillars.
            </p>
          </motion.div>
        </div>

        {/* Four pillars — horizontal table rows, not cards */}
        <div className="divide-y divide-white/10 border-t border-white/10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group grid grid-cols-12 gap-6 py-7 sm:py-8 hover:bg-white/[0.02] transition-colors cursor-default"
            >
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[11px] font-mono text-emerald-500/60 tracking-widest">{p.num}</span>
              </div>
              <div className="col-span-10 sm:col-span-4 lg:col-span-3">
                <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
                  {p.title}
                </h3>
              </div>
              <div className="col-span-12 sm:col-span-7 lg:col-span-8 pl-0 sm:pl-4">
                <p className="text-stone-400 text-sm leading-relaxed font-light">
                  {p.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
