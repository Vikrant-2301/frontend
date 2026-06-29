// themes/dark-studio/ServicesSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function DarkStudioServicesSection({ portfolio }) {
  const services = portfolio?.services || [];
  if (!services.length || portfolio?.showServices === false) return null;

  return (
    <section id="services" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">What I Offer</span>
        </div>

        <h2 className="ds-serif font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight text-white/90 mb-16">
          Services
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.06)" }}>
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-8 hover:bg-white/[0.03] transition-colors group"
              style={{ background: "#080808" }}
            >
              <div className="text-3xl mb-5">{svc.icon || "🏛️"}</div>
              <h3 className="font-semibold text-white text-lg mb-3 group-hover:ds-accent transition-colors">{svc.title}</h3>
              {svc.description && (
                <p className="text-sm text-white/40 leading-relaxed">{svc.description}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
