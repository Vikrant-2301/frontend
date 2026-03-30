"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { coreTeam, collegeReps } from "@/data/teamData";

/* ═══════════════════════════════════════════════════════════
   CORE TEAM — Horizontal scroll strip
   Each member card: fixed width portrait with name/role at
   bottom. On hover → card lifts, image colour-corrects,
   and a blue underline accent slides in.
   ═══════════════════════════════════════════════════════════ */
function CoreStrip() {
  const [hov, setHov] = useState(null);

  return (
    <div
      className="relative grid grid-cols-4 md:grid-cols-8 gap-2"
      style={{ gridAutoRows: "1fr" }}
    >
      {coreTeam.map((m, i) => (
        <motion.div
          key={m.name}
          className="relative rounded-xl overflow-hidden cursor-pointer group"
          style={{ aspectRatio: "2/3" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setHov(i)}
          onMouseLeave={() => setHov(null)}
        >
          {/* Photo */}
          <Image
            src={m.image}
            alt={m.name}
            fill
            className="object-cover object-top transition-all duration-700"
            style={{
              filter: hov === i ? "grayscale(0%) brightness(1)" : "grayscale(50%) brightness(0.75)",
              transform: hov === i ? "scale(1.06)" : "scale(1)",
            }}
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background: "linear-gradient(to top, rgba(2,9,26,0.95) 0%, rgba(2,9,26,0.15) 65%, transparent 100%)",
            }}
          />

          {/* Hover blue tint overlay */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: "linear-gradient(to top, rgba(29,78,216,0.25) 0%, transparent 60%)" }}
          />

          {/* Blue bottom accent */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[2px]"
            style={{ background: "linear-gradient(90deg, #1d4ed8, #3b82f6)" }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: hov === i ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Name + role */}
          <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
            <AnimatePresence>
              {hov === i && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.25 }}
                  className="text-[8px] font-bold tracking-[0.2em] uppercase text-blue-400 mb-0.5"
                >
                  {"Team Member"}
                </motion.p>
              )}
            </AnimatePresence>
            <p className="text-[11px] font-semibold text-white leading-tight truncate">
              {m.name}
            </p>
          </div>

          {/* Border on hover */}
          <div
            className="absolute inset-0 rounded-xl border opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ borderColor: "rgba(29,78,216,0.5)" }}
          />
        </motion.div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   COLLEGE REPS — Magazine-style stacked grid
   Larger cards with portrait photo + name badge at bottom.
   Hover → full-colour reveal + LinkedIn button.
   ═══════════════════════════════════════════════════════════ */
function RepCard({ m, i }) {
  const [hov, setHov] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-2xl overflow-hidden cursor-pointer group"
      style={{ aspectRatio: "3/4" }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Photo */}
      <Image
        src={m.image}
        alt={m.name}
        fill
        className="object-cover object-top transition-all duration-600"
        style={{
          filter: hov ? "grayscale(0%) brightness(1)" : "grayscale(30%) brightness(0.8)",
          transform: hov ? "scale(1.06)" : "scale(1)",
        }}
      />

      {/* Bottom gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: hov
            ? "linear-gradient(to top, rgba(2,9,26,0.97) 0%, rgba(2,9,26,0.35) 50%, transparent 100%)"
            : "linear-gradient(to top, rgba(2,9,26,0.88) 0%, rgba(2,9,26,0.1) 55%, transparent 100%)",
        }}
      />

      {/* Blue corner on hover */}
      {hov && (
        <div
          className="absolute top-0 right-0 w-16 h-16 pointer-events-none"
          style={{ background: "radial-gradient(circle at 100% 0%, rgba(29,78,216,0.4) 0%, transparent 70%)" }}
        />
      )}

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <p className="text-[12px] font-bold text-white leading-tight">{m.name}</p>

        <AnimatePresence>
          {hov && m.socialLink && (
            <motion.a
              href={m.socialLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold tracking-[0.1em] uppercase"
              style={{
                background: "rgba(29,78,216,0.3)",
                color: "#93c5fd",
                border: "1px solid rgba(29,78,216,0.35)",
                backdropFilter: "blur(8px)",
              }}
            >
              <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
              LinkedIn
            </motion.a>
          )}
          {hov && !m.socialLink && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-1 text-[9px] tracking-[0.14em] uppercase"
              style={{ color: "rgba(255,255,255,0.22)" }}
            >
              DCR
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Hover border */}
      <div
        className="absolute inset-0 rounded-2xl border pointer-events-none transition-opacity duration-500"
        style={{ borderColor: "rgba(29,78,216,0.45)", opacity: hov ? 1 : 0 }}
      />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════ */
export default function AboutTeam() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#02091a" }}>
      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.018]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* ── Core Team header ── */}
        <div
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-5 border-b pb-10"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-5 h-px bg-blue-600" />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-500">The Collective</span>
              <div className="w-5 h-px bg-blue-600" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.07 }}
              className="text-2xl md:text-3xl font-bold tracking-tight text-white"
            >
              Meet the architects of our vision.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0"
          >
            A lean, passionate collective of architects, designers, and community builders redefining design exposure.
          </motion.p>
        </div>
        <CoreStrip />

        {/* ── College Reps ── */}
        <div
          className="mt-20 md:mt-28 border-t pt-16 md:pt-20"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 mb-4"
              >
                <div className="w-5 h-px bg-blue-600" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-500">Campus Network</span>
                <div className="w-5 h-px bg-blue-600" />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.07 }}
                className="text-2xl md:text-3xl font-bold tracking-tight text-white"
              >
                College Representatives
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0"
            >
              Ambassadors building the DiscoverArch spirit across campuses - connecting local talent to the global design community.
            </motion.p>
          </div>

          {/* Rep portrait grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {collegeReps.map((m, i) => (
              <RepCard key={m.name} m={m} i={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
