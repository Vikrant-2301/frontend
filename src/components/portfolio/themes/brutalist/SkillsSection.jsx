// themes/brutalist/SkillsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

const LEVEL_PCTS = { beginner: "30%", intermediate: "60%", advanced: "85%", expert: "98%" };
const COLORS = ["#00D4FF","#FFD60A","#FF2D6B","#7C3AED","#059669"];

export default function BrutalistSkillsSection({ portfolio, userProfile }) {
  const skills = userProfile?.skills || [];
  if (!skills.length || portfolio?.showSkills === false) return null;

  return (
    <section id="skills" className="py-20 border-b-2 border-black/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">Core Skills</span>
          <div className="flex-1 h-px bg-black/10" />
        </div>
        <h2 className="font-black text-[clamp(2rem,5vw,4rem)] leading-tight mb-12 uppercase">Skills</h2>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, i) => {
            const name = typeof skill === "string" ? skill : skill.name;
            const level = typeof skill === "object" ? skill.level : null;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col gap-1.5"
              >
                <span
                  className="brut-mono text-sm font-bold uppercase tracking-wider px-4 py-2.5 border-2 border-black/20 shadow-[3px_3px_0_#0D0D0D] text-black"
                  style={{ background: COLORS[i % COLORS.length] + "33" }}
                >
                  {name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
