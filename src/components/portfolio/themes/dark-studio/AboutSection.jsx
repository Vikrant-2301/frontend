// themes/dark-studio/AboutSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function DarkStudioAboutSection({ portfolio, userProfile }) {
  const story = portfolio?.story || "";
  const headline = portfolio?.headline || "";
  if ((!story && !headline) || portfolio?.showBio === false) return null;

  const fullName = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ");

  return (
    <section id="about" className="py-28 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <span className="ds-divider" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">About</span>
          </div>

          <div className="grid lg:grid-cols-[1fr_380px] gap-20 items-start">
            <div>
              {headline && (
                <blockquote className="ds-serif text-[clamp(1.8rem,4vw,3rem)] font-semibold italic leading-tight text-white/90 mb-10"
                  style={{ borderLeft: "2px solid #C9A84C", paddingLeft: "1.5rem" }}>
                  "{headline}"
                </blockquote>
              )}
              {story && (
                <p className="text-white/50 leading-[1.9] text-[15px] font-light">{story}</p>
              )}
            </div>

            {/* Right sidebar - stats */}
            <div className="space-y-6">
              {userProfile?.nameOfOrganisation && (
                <div className="ds-card p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1.5">Current Role</p>
                  <p className="font-semibold text-white">{userProfile.nameOfOrganisation}</p>
                </div>
              )}
              {userProfile?.currentLocation && (
                <div className="ds-card p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1.5">Location</p>
                  <p className="font-semibold text-white">{userProfile.currentLocation}</p>
                </div>
              )}
              {portfolio?.specializations?.length > 0 && (
                <div className="ds-card p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-3">Expertise</p>
                  <div className="flex flex-wrap gap-2">
                    {portfolio.specializations.map((spec, i) => (
                      <span key={i} className="ds-tag">{spec}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
