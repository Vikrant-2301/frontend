// themes/dark-studio/SkillsSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function DarkStudioSkillsSection({ portfolio, userProfile }) {
  const skills = userProfile?.skills || [];
  if (!skills.length || portfolio?.showSkills === false) return null;

  return (
    <section id="skills" className="py-24 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Core Skills</span>
        </div>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, i) => {
            const name = typeof skill === "string" ? skill : skill.name;
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="px-4 py-2 text-sm font-medium ds-card text-white/60 hover:text-white hover:border-white/20 transition-colors cursor-default"
              >
                {name}
              </motion.span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
