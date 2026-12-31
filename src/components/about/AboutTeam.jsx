"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { coreTeam, collegeReps } from "@/data/teamData";

function Eyebrow({ text, light = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 backdrop-blur-md ${
        light
          ? "border-slate-200 bg-slate-50"
          : "border-white/15 bg-white/[0.04]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          light ? "bg-blue-600" : "bg-blue-400"
        }`}
      />
      <span
        className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
          light ? "text-blue-700" : "text-blue-400"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

function TeamMemberCard({ member, index, compact = false, light = false }) {
  const Wrapper = member.socialLink ? "a" : "div";
  const wrapperProps = member.socialLink
    ? {
        href: member.socialLink,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: (index % (compact ? 5 : 4)) * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Wrapper
        {...wrapperProps}
        className={`group relative block overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
          light
            ? "border-slate-200/90 bg-white shadow-[0_8px_24px_-14px_rgba(2,9,26,0.12)] hover:border-blue-300 hover:shadow-[0_18px_36px_-16px_rgba(37,99,235,0.22)]"
            : "border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-blue-400/40 hover:bg-white/[0.05]"
        } ${member.socialLink ? "cursor-pointer" : ""}`}
      >
        {/* Portrait Frame */}
        <div
          className={`relative aspect-[4/5] w-full overflow-hidden ${
            light ? "bg-slate-100" : "bg-slate-900"
          }`}
        >
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes={
              compact
                ? "(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                : "(max-width: 1024px) 50vw, 25vw"
            }
            className="object-cover object-top transition-all duration-700 ease-out grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105"
          />
          {!light && (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(2,9,26,0) 40%, rgba(2,9,26,0.72) 78%, rgba(2,9,26,0.96) 100%)",
              }}
            />
          )}

          {/* External link indicator */}
          {member.socialLink && (
            <div
              className={`absolute top-3 right-3 w-8 h-8 rounded-full border flex items-center justify-center backdrop-blur-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ${
                light
                  ? "border-white/70 bg-white/90 text-slate-900 group-hover:bg-[#02091a] group-hover:border-[#02091a] group-hover:text-white"
                  : "border-white/20 bg-[#02091a]/60 text-white/80 group-hover:bg-white group-hover:text-[#02091a]"
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          )}

          {/* Dark-mode overlaid name only (no Co-Founder / Core Team tags) */}
          {!light && (
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <h3
                className={`font-semibold text-white tracking-tight leading-snug ${
                  compact ? "text-sm" : "text-base sm:text-lg"
                }`}
              >
                {member.name}
              </h3>
            </div>
          )}
        </div>

        {/* Light-mode clean caption below portrait */}
        {light && (
          <div className="px-3.5 py-3 bg-white border-t border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 tracking-tight truncate">
              {member.name}
            </h3>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500 truncate">
              {member.role || "College Representative"}
            </p>
          </div>
        )}
      </Wrapper>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════ */
export default function AboutTeam({ showDirectoryLink = true }) {
  return (
    <>
      {/* ── Core Team (DARK #02091a matching Footer) ── */}
      <section className="relative py-20 sm:py-24 md:py-28 bg-[#02091a] text-slate-300 overflow-hidden border-t border-white/10">
        {/* Subtle diagonal cobalt light beam matching Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/2 left-[-10%] w-[120%] h-[200%]"
          style={{
            background:
              "linear-gradient(90deg, transparent 22%, rgba(59,130,246,0.08) 48%, rgba(147,197,253,0.12) 52%, transparent 78%)",
            transform: "rotate(-22deg)",
            filter: "blur(42px)",
          }}
        />

        {/* Fine 72px architectural grid matching Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-white/10">
            <div className="space-y-4">
              <Eyebrow text="The Collective" />
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.1] text-white"
              >
                Meet the architects{" "}
                <span className="text-slate-400 font-normal">of our vision.</span>
              </motion.h2>
            </div>

            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <p className="text-slate-400 text-sm max-w-xs sm:text-right leading-relaxed">
                A lean, passionate collective of architects, designers, and community
                builders redefining design exposure.
              </p>
              {showDirectoryLink && (
                <Link
                  href="/team"
                  className="inline-flex items-center gap-1.5 self-start sm:self-end rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-4 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  Full team directory <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* 2-Column Mobile / 4-Column Desktop Core Team Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {coreTeam.map((m, i) => (
              <TeamMemberCard key={m.name} member={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── College Representatives (Crisp LIGHT for visual balance) ── */}
      <section className="relative py-20 sm:py-24 md:py-28 bg-slate-50 text-slate-900 overflow-hidden border-y border-slate-200/80">
        {/* Subtle light architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-slate-200/80">
            <div className="space-y-4">
              <Eyebrow text="Campus Network" light />
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="text-[clamp(1.75rem,3.2vw,2.65rem)] font-semibold tracking-tight leading-[1.12] text-slate-900"
              >
                College{" "}
                <span className="text-slate-400 font-normal">Representatives</span>
              </motion.h2>
            </div>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
              Ambassadors building the DiscoverArch spirit across campuses—connecting
              local talent to the global design community.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {collegeReps.map((m, i) => (
              <TeamMemberCard key={m.name} member={m} index={i} compact light />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
