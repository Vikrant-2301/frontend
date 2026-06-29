// themes/brutalist/ServicesSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

const BG_ACCENTS = ["#00D4FF", "#FFD60A", "#FF2D6B", "#7C3AED", "#059669", "#EA580C"];

export default function BrutalistServicesSection({ portfolio }) {
  const services = portfolio?.services || [];
  if (!services.length || portfolio?.showServices === false) return null;

  return (
    <section id="services" className="py-20 border-b-2 border-black/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">
            What I Do
          </span>
          <div className="flex-1 h-px bg-black/10" />
        </div>

        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-12 uppercase">
          Services
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t-2 border-l-2 border-black/15">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border-b-2 border-r-2 border-black/15 p-8 group hover:bg-black/5 transition-colors"
            >
              <div
                className="w-10 h-10 flex items-center justify-center text-xl mb-5 border-2 border-black/20"
                style={{ background: BG_ACCENTS[i % BG_ACCENTS.length] }}
              >
                {svc.icon || "🏛️"}
              </div>
              <h3 className="font-black text-lg mb-3 uppercase tracking-tight">{svc.title}</h3>
              {svc.description && (
                <p className="text-sm text-black/60 leading-relaxed">{svc.description}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
