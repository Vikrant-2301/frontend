"use client";

import { motion } from "framer-motion";
import { coreTeam, collegeReps } from "@/data/teamData";
import ProfileCard from "@/components/ProfileCard";


function CoreStrip() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 w-full">
      {coreTeam.map((m, i) => (
        <motion.div
          key={m.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center w-full"
        >
          <ProfileCard
            name={m.name}
            avatarUrl={m.image}
            showUserInfo={false}
            enableTilt={true}
            enableMobileTilt={true}
            {...(m.socialLink ? {
              onContactClick: () => window.open(m.socialLink, '_blank', 'noopener,noreferrer')
            } : {})}
            behindGlowColor="rgba(125, 190, 255, 0.67)"
            behindGlowEnabled={true}
            className="w-full"
          />
        </motion.div>
      ))}
    </div>
  );
}

function RepCard({ m, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="flex justify-center w-full"
    >
      <ProfileCard
        name={m.name}
        avatarUrl={m.image}
        showUserInfo={false}
        enableTilt={true}
        enableMobileTilt={true}
        {...(m.socialLink ? {
          onContactClick: () => window.open(m.socialLink, '_blank', 'noopener,noreferrer')
        } : {})}
        behindGlowColor="rgba(125, 190, 255, 0.67)"
        behindGlowEnabled={true}
        className="w-full"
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
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-500">The Collective</span>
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
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-500">Campus Network</span>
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
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {collegeReps.map((m, i) => (
              <RepCard key={m.name} m={m} i={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
