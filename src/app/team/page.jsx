"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Users } from "lucide-react";
import PageHero from "@/components/blocks/Global/PageHero";
import { coreTeam, collegeReps } from "@/data/teamData";

const generateStructuredData = (teamMembers) => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DiscoverArch",
    url: siteUrl,
    logo: `${siteUrl}/assets/ui/logo.png`,
    member: teamMembers.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      image: `${siteUrl}${member.image}`,
      sameAs: member.socialLink || undefined,
    })),
  };
};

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

function MemberCard({ member, index, light = false, showRole = false, compact = false }) {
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
            ? "border-slate-200/90 bg-white shadow-[0_8px_24px_-14px_rgba(2,9,26,0.12)] hover:border-blue-300 hover:shadow-[0_18px_36px_-16px_rgba(37,99,235,0.20)]"
            : "border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-blue-400/40 hover:bg-white/[0.05]"
        } ${member.socialLink ? "cursor-pointer" : ""}`}
      >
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
                  "linear-gradient(180deg, rgba(2,9,26,0) 42%, rgba(2,9,26,0.72) 78%, rgba(2,9,26,0.96) 100%)",
              }}
            />
          )}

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

          {/* Dark-mode overlay caption */}
          {!light && (
            <div className="absolute inset-x-0 bottom-0 p-4">
              <h3 className="text-sm font-semibold text-white tracking-tight truncate">
                {member.name}
              </h3>
              {showRole && member.role && (
                <p className="mt-0.5 text-[11px] font-medium text-slate-400 truncate">
                  {member.role}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Light-mode clean caption (name only for Core Team — no Co-Founder / Core Team tags) */}
        {light && (
          <div className="px-4 py-3.5 bg-white border-t border-slate-100">
            <h3 className="text-base font-semibold text-slate-900 tracking-tight truncate">
              {member.name}
            </h3>
            {showRole && member.role && (
              <p className="mt-0.5 text-xs font-medium text-slate-500 truncate">
                {member.role}
              </p>
            )}
          </div>
        )}
      </Wrapper>
    </motion.div>
  );
}

export default function TeamPage() {
  const allTeamMembers = [...coreTeam, ...collegeReps];

  return (
    <>
      <main className="bg-[#02091a] font-sans">
        {/* DARK — Footer-matched Architectural Hero */}
        <PageHero
          eyebrow="Our People"
          title="The minds behind"
          highlight="the mission."
          subtitle="A fusion of creativity, strategy, and passion dedicated to building a global stage for emerging architectural talent."
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/career"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all"
            >
              Join Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors"
            >
              About DiscoverArch
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </PageHero>

        {/* LIGHT — Core Team (clean name only, breaks dark hero immediately) */}
        <section className="relative py-20 sm:py-24 md:py-28 bg-white text-slate-900 overflow-hidden border-b border-slate-200/80">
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
                <Eyebrow text="The Collective" light />
                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                  className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.1] text-slate-900"
                >
                  Meet the architects{" "}
                  <span className="text-slate-400 font-normal">of our vision.</span>
                </motion.h2>
              </div>
              <p className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
                A lean, passionate collective of architects, designers, and community
                builders redefining design exposure.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {coreTeam.map((m, i) => (
                <MemberCard key={m.name} member={m} index={i} light showRole={false} />
              ))}
            </div>
          </div>
        </section>

        {/* DARK — College Representatives (Footer-matched obsidian canvas) */}
        <section className="relative py-20 sm:py-24 md:py-28 bg-[#02091a] text-slate-300 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1/2 left-[-10%] w-[120%] h-[200%]"
            style={{
              background:
                "linear-gradient(90deg, transparent 22%, rgba(59,130,246,0.09) 48%, rgba(147,197,253,0.13) 52%, transparent 78%)",
              transform: "rotate(-22deg)",
              filter: "blur(42px)",
            }}
          />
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
                <Eyebrow text="Campus Network" />
                <motion.h2
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                  className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-tight leading-[1.12] text-white"
                >
                  College{" "}
                  <span className="text-slate-400 font-normal">Representatives</span>
                </motion.h2>
              </div>
              <p className="text-slate-400 text-sm max-w-xs leading-relaxed shrink-0">
                Ambassadors building the DiscoverArch spirit across campuses—connecting
                local talent to the global design community.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {collegeReps.map((m, i) => (
                <MemberCard key={m.name} member={m} index={i} compact showRole />
              ))}
            </div>
          </div>
        </section>

        {/* LIGHT — Join Our Team CTA linking directly to /career */}
        <section className="relative bg-slate-50 text-slate-900 py-20 sm:py-24 overflow-hidden border-t border-slate-200/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[280px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 70%)",
              filter: "blur(56px)",
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_70px_-24px_rgba(2,9,26,0.12)] px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
            >
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 mb-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                    Open Opportunities
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12] text-slate-900">
                  Want to join our team?{" "}
                  <span className="text-slate-400 font-normal">
                    Lead DiscoverArch on your campus or collaborate with us.
                  </span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl">
                  Represent the community, get published, build global connections,
                  and earn performance rewards of up to ₹15,000.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/career"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all"
                >
                  <Users className="w-4 h-4" />
                  Join the Team
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/career#application"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-[#02091a] hover:border-[#02091a] hover:text-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors"
                >
                  Apply Now
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateStructuredData(allTeamMembers)),
        }}
      />
    </>
  );
}
