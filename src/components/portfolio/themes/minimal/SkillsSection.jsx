// src/components/portfolio/themes/minimal/SkillsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function MinimalSkillsSection({ portfolio, userProfile }) {
  const skills    = userProfile?.skills || [];
  const software  = portfolio?.softwareList || [];
  const specs     = portfolio?.specializations || [];

  if (!skills.length && !software.length || portfolio?.showSkills === false) return null;

  const LEVEL_MAP = { learning: 20, familiar: 45, proficient: 70, expert: 92 };
  const LEVEL_COLOR = {
    learning:  "from-white/10 to-white/20",
    familiar:  "from-indigo-500/40 to-indigo-400/60",
    proficient:"from-indigo-500/60 to-violet-500/70",
    expert:    "from-indigo-400 to-violet-400",
  };

  return (
    <section id="skills" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Specializations marquee */}
        {specs.length > 0 && (
          <div className="mb-24 overflow-hidden">
            <motion.div
              animate={{ x: [0, -600] }}
              transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
              className="flex gap-4 whitespace-nowrap"
            >
              {[...specs, ...specs, ...specs].map((spec, i) => (
                <span key={i}
                  className="inline-flex items-center gap-3 px-5 py-2.5 border border-white/[0.06] text-white/25 text-sm font-semibold rounded-full shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  {spec}
                </span>
              ))}
            </motion.div>
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_1fr] gap-20">
          {/* Software / Tools */}
          {software.length > 0 && portfolio?.showSoftware !== false && (
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-12"
              >
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">Capabilities</p>
                <h2 className="text-4xl font-black text-white">Software<br />& Tools</h2>
              </motion.div>
              <div className="space-y-5">
                {software.map((sw, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-white/80">{sw.name}</span>
                      <span className="text-xs font-bold text-white/30 capitalize">{sw.level}</span>
                    </div>
                    <div className="h-[3px] bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${LEVEL_MAP[sw.level] || 70}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.06 + 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full bg-gradient-to-r ${LEVEL_COLOR[sw.level] || LEVEL_COLOR.proficient} rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Skills tags */}
          {skills.length > 0 && (
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-12"
              >
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">Technical</p>
                <h2 className="text-4xl font-black text-white">Skills</h2>
              </motion.div>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill, i) => (
                  <motion.span key={i}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    whileHover={{ scale: 1.06, backgroundColor: "rgba(255,255,255,0.1)" }}
                    className="px-4 py-2 bg-white/[0.04] text-white/60 text-sm font-semibold rounded-xl border border-white/[0.08] hover:border-white/20 hover:text-white transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
