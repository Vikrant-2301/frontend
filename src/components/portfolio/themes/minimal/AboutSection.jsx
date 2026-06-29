// src/components/portfolio/themes/minimal/AboutSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function MinimalAboutSection({ portfolio, userProfile }) {
  const story   = portfolio?.story || "";
  const headline = portfolio?.headline || "";
  if ((!story && !headline) || portfolio?.showBio === false) return null;

  return (
    <section id="about" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Subtle side glow */}
      <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-20 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-32"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">About</p>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-6">
              Biography<br />& Story
            </h2>
            <div className="w-10 h-[2px] bg-white/20 rounded-full" />
          </motion.div>

          {/* Right */}
          <div className="space-y-8">
            {headline && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-8 border-l border-white/10"
              >
                <Quote className="absolute -top-1 -left-3 w-5 h-5 text-white/20" />
                <p className="text-xl sm:text-2xl font-semibold text-white/80 leading-relaxed italic">
                  {headline}
                </p>
              </motion.div>
            )}
            {story && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-[15px] text-white/50 leading-[2] whitespace-pre-wrap"
              >
                {story}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
