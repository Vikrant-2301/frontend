// themes/dark-studio/CertificationsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function DarkStudioCertificationsSection({ portfolio }) {
  const certs = portfolio?.certifications || [];
  if (!certs.length || portfolio?.showCertifications === false) return null;

  return (
    <section id="certifications" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Credentials</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="ds-card p-6 hover:bg-white/[0.06] transition-colors group"
            >
              <div className="flex items-start justify-between gap-2 mb-4">
                <span className="text-[10px] uppercase tracking-wider text-white/25">{cert.year}</span>
                {cert.url && (
                  <a href={cert.url} target="_blank" rel="noopener noreferrer"
                    className="w-7 h-7 flex items-center justify-center ds-border rounded-sm hover:bg-[#C9A84C]/20 hover:border-[#C9A84C]/50 transition-colors flex-shrink-0">
                    <ExternalLink className="w-3 h-3 ds-accent" />
                  </a>
                )}
              </div>
              <h3 className="font-semibold text-white/80 text-sm leading-snug mb-2">{cert.title}</h3>
              {cert.issuer && (
                <p className="text-xs ds-accent opacity-70">{cert.issuer}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
