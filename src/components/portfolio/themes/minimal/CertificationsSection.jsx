// src/components/portfolio/themes/minimal/CertificationsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";

export default function MinimalCertificationsSection({ portfolio }) {
  const certs = portfolio?.certifications || [];
  if (!certs.length || portfolio?.showCertifications === false) return null;

  return (
    <section id="certifications" className="py-32 bg-[#111] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">Credentials</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">Licenses & Certifications</h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((cert, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative"
            >
              {cert.url ? (
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="block h-full outline-none">
                  <CertCard cert={cert} interactive />
                </a>
              ) : (
                <CertCard cert={cert} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertCard({ cert, interactive }) {
  return (
    <div className={`h-full bg-[#0a0a0a] border border-white/[0.04] rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
      interactive ? "hover:border-white/20 hover:bg-white/[0.02]" : ""
    }`}>
      <div>
        <div className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-6 text-white/40 group-hover:text-white group-hover:bg-white/10 transition-colors">
          <Award className="w-5 h-5" />
        </div>
        <h3 className="font-bold text-white text-lg mb-2 leading-snug pr-8">{cert.title}</h3>
        <p className="text-sm text-white/40">{cert.issuer}</p>
      </div>
      
      <div className="mt-8 flex items-center justify-between">
        <span className="text-xs font-bold text-white/20">{cert.year}</span>
        {interactive && (
          <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        )}
      </div>
    </div>
  );
}
