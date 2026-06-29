// themes/dark-studio/ResearchSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function DarkStudioResearchSection({ portfolio }) {
  const research = portfolio?.researchList || [];
  if (!research.length || portfolio?.showResearch === false) return null;

  return (
    <section id="research" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Academic</span>
        </div>

        <h2 className="ds-serif font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight text-white/90 mb-16">
          Research &amp; Publications
        </h2>

        <div className="space-y-0">
          {research.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-6 py-8 ds-border border-x-0 border-t-0"
            >
              <span className="ds-serif text-[#C9A84C]/40 font-bold text-3xl w-8 flex-shrink-0 mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="ds-serif font-semibold text-xl italic text-white/80 leading-snug">{item.title}</h3>
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer"
                      className="flex-shrink-0 w-8 h-8 flex items-center justify-center ds-border hover:border-[#C9A84C]/50 hover:bg-[#C9A84C]/10 transition-colors">
                      <ExternalLink className="w-3.5 h-3.5 text-white/40" />
                    </a>
                  )}
                </div>
                <p className="text-xs font-medium text-white/30 uppercase tracking-wider mt-1.5">
                  {[item.publication, item.year].filter(Boolean).join(" · ")}
                </p>
                {item.description && (
                  <p className="text-sm text-white/40 leading-relaxed mt-2">{item.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
