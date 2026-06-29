// themes/brutalist/ResearchSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function BrutalistResearchSection({ portfolio }) {
  const research = portfolio?.researchList || [];
  if (!research.length || portfolio?.showResearch === false) return null;

  return (
    <section id="research" className="py-20 border-b-2 border-black/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">Academic Work</span>
          <div className="flex-1 h-px bg-black/10" />
        </div>
        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-12 uppercase">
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
              className="flex items-start gap-6 py-7 border-b-2 border-black/10 group"
            >
              <span className="brut-mono text-[#FFD60A] font-black text-2xl w-10 flex-shrink-0 leading-none mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-black text-lg leading-snug">{item.title}</h3>
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer"
                      className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-[#FFD60A] border-2 border-black/20 hover:bg-[#00D4FF] transition-colors shadow-[2px_2px_0_#0D0D0D]">
                      <ExternalLink className="w-4 h-4 text-black" />
                    </a>
                  )}
                </div>
                <p className="brut-mono text-xs font-bold text-black/40 uppercase tracking-wide mt-1">
                  {[item.publication, item.year].filter(Boolean).join(" · ")}
                </p>
                {item.description && (
                  <p className="text-sm text-black/60 leading-relaxed mt-2">{item.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
