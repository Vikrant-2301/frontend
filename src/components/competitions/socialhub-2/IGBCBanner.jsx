"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const pillars = [
  { num: "01", title: "Low Carbon Footprint", body: "Prioritize designs that minimize energy consumption, utilize renewable resources, and employ sustainable construction techniques to achieve a negligible carbon footprint." },
  { num: "02", title: "Sustainability & Resilience", body: "Integrate eco-friendly materials, energy-efficient systems, and climate-responsive strategies like rainwater harvesting, passive cooling, and renewable energy." },
  { num: "03", title: "Community-Centric Approach", body: "Design spaces that encourage interaction, collaboration, and cultural exchange, fostering a strong sense of belonging and community ownership." },
  { num: "04", title: "Adaptability & Flexibility", body: "Create versatile, resilient spaces that evolve with changing civic needs, incorporating modular and scalable elements for future growth." },
  { num: "05", title: "Innovation & Technology", body: "Explore forward-thinking solutions such as smart building technologies, interactive spatial installations, and climate-adaptive facades." },
  { num: "06", title: "Material Selection", body: "Champion locally sourced, recyclable, and low-maintenance materials that reduce waste and lifecycle energy use during construction and operation." },
];

export default function IGBCBanner() {
  return (
    <section
      id="sustainability"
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
          className="flex items-center justify-between flex-wrap gap-4 mb-16 pb-6 border-b border-white/10"
        >
          <div className="flex items-center gap-3">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-emerald-400/80">
              Sustainable Design &amp; Chapter Framework
            </span>
          </div>
          <span className="text-[11px] font-mono text-stone-400 uppercase tracking-widest">
            Kapurthala-Hoshiarpur &amp; Chandigarh Chapters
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
              Sustainable Design{" "}
              <span className="text-emerald-400">is not an afterthought.</span>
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
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light mb-4">
              All participants will also receive exclusive access to an interactive{" "}
              <span className="text-white font-medium">Live Sustainable Design Webinar</span> led by renowned industry experts, delving into environmentally responsible architecture, innovative materials, and cutting-edge green building strategies.
            </p>
          </motion.div>
        </div>

        {/* 6 Considerations — horizontal table rows */}
        <div className="divide-y divide-white/10 border-t border-white/10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group grid grid-cols-12 gap-6 py-6 sm:py-7 hover:bg-white/[0.02] transition-colors cursor-default"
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
