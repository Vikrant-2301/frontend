// themes/brutalist/AboutSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function BrutalistAboutSection({ portfolio, userProfile }) {
  const story = portfolio?.story || "";
  const headline = portfolio?.headline || "";
  if ((!story && !headline) || portfolio?.showBio === false) return null;

  return (
    <section id="about" className="py-24 bg-[#0D0D0D] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <div className="flex items-center gap-4 mb-10">
            <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
              what's up
            </span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Giant headline */}
          {headline && (
            <h2
              className="font-black leading-[1.05] mb-12"
              style={{ fontSize: "clamp(2.2rem, 6vw, 5rem)" }}
            >
              I'm{" "}
              <span className="text-[#00D4FF]">
                {[userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ")}
              </span>
              {", "}{headline}
              <span className="text-[#FFD60A]"> ✦</span>
            </h2>
          )}

          {/* Specializations as colorful pills */}
          {portfolio?.specializations?.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-12">
              {portfolio.specializations.map((spec, i) => {
                const tags = ["brut-tag-cyan","brut-tag-yellow","brut-tag-magenta","brut-tag-white"];
                return (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className={`brut-mono text-xs font-bold uppercase tracking-wider px-4 py-2 ${tags[i % tags.length]}`}
                  >
                    {spec}
                  </motion.span>
                );
              })}
            </div>
          )}

          {/* Story text */}
          {story && (
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="text-white/70 leading-[1.85] text-[15px]"
              >
                {story.slice(0, Math.ceil(story.length / 2))}
              </motion.p>
              {story.length > 200 && (
                <motion.p
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="text-white/70 leading-[1.85] text-[15px]"
                >
                  {story.slice(Math.ceil(story.length / 2))}
                </motion.p>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
