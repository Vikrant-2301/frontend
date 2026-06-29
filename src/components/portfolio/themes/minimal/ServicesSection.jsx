// src/components/portfolio/themes/minimal/ServicesSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function MinimalServicesSection({ portfolio }) {
  const services = portfolio?.services || [];
  if (!services.length || portfolio?.showServices === false) return null;

  return (
    <section id="services" className="py-32 bg-[#111] relative overflow-hidden">
      {/* Top divider glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-20 gap-8 flex-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">What I Offer</p>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight">Services</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block flex-1 max-w-xs h-px bg-gradient-to-r from-white/10 to-transparent origin-left"
          />
        </div>

        {/* Grid */}
        <div className={`grid gap-px ${
          services.length === 1 ? "grid-cols-1 max-w-xl" :
          services.length === 2 ? "sm:grid-cols-2" :
          "sm:grid-cols-2 lg:grid-cols-3"
        } bg-white/[0.04] border border-white/[0.04] rounded-3xl overflow-hidden`}>
          {services.map((svc, i) => (
            <motion.div key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              className="group relative p-8 lg:p-10 bg-[#111] transition-colors duration-300 cursor-default"
            >
              {/* Index number */}
              <span className="absolute top-8 right-8 text-[11px] font-black text-white/10 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl mb-8 group-hover:bg-white/10 transition-colors duration-300">
                {svc.icon || "✦"}
              </div>

              <h3 className="font-black text-white text-lg mb-3 leading-snug">{svc.title}</h3>
              {svc.description && (
                <p className="text-sm text-white/40 leading-relaxed">{svc.description}</p>
              )}

              {/* Hover arrow */}
              <div className="mt-8 flex items-center gap-2 text-xs font-bold text-white/20 group-hover:text-white/50 transition-colors">
                <span className="w-8 h-px bg-current transition-all group-hover:w-14" />
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
