// themes/brutalist/CertificationsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function BrutalistCertificationsSection({ portfolio }) {
  const certs = portfolio?.certifications || [];
  if (!certs.length || portfolio?.showCertifications === false) return null;

  return (
    <section id="certifications" className="py-20 border-b-2 border-black/10 bg-[#F5F5F0]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">Credentials</span>
          <div className="flex-1 h-px bg-black/15" />
        </div>

        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-12 uppercase">
          Licenses &amp; Certifications
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-white border-2 border-black/15 p-5 shadow-[4px_4px_0_#0D0D0D] hover:shadow-[2px_2px_0_#0D0D0D] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className="brut-mono text-[10px] font-bold uppercase tracking-wider text-black/30">
                  {cert.year || "—"}
                </span>
                {cert.url && (
                  <a href={cert.url} target="_blank" rel="noopener noreferrer"
                    className="w-7 h-7 flex items-center justify-center bg-[#00D4FF] border border-black/20 hover:bg-[#FFD60A] transition-colors flex-shrink-0">
                    <ExternalLink className="w-3.5 h-3.5 text-black" />
                  </a>
                )}
              </div>
              <h3 className="font-black text-base mb-1.5 leading-snug">{cert.title}</h3>
              {cert.issuer && (
                <p className="brut-mono text-xs font-bold text-black/50 uppercase tracking-wide">{cert.issuer}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
