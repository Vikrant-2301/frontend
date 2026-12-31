"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/blocks/Global/PageHero";
import { juryData } from "@/data/juryData";

const JURY_FORM_URL = "https://forms.gle/YTodqCGaFeLVv5dB7";

const getInitials = (name) => {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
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

export default function JuryPanelPage() {
  const sortedJuryData = [...juryData].sort((a, b) => {
    const order = { "architopia-2": 1, "spa-2025": 2 };
    return (order[a.slug] || 99) - (order[b.slug] || 99);
  });

  const totalJurors = sortedJuryData.reduce(
    (sum, comp) => sum + (comp.members?.length || 0),
    0
  );

  return (
    <main className="bg-[#02091a] font-sans overflow-x-hidden">
      {/* DARK — Footer-matched Architectural Hero */}
      <PageHero
        eyebrow="Distinguished Jury Panel"
        title="The Global"
        highlight="Jury Panel."
        subtitle="A distinguished collection of architects, scholars, and visionaries dedicated to advancing architectural excellence through rigorous evaluation."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={JURY_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all"
          >
            Apply for the Panel
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            href="/competitions"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors"
          >
            View Competitions
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mt-12 pt-8 border-t border-white/10">
          {[
            { value: `${sortedJuryData.length}`, label: "Competition Panels" },
            { value: `${totalJurors}+`, label: "Global Jurors" },
            { value: "25+", label: "Countries Represented" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-center backdrop-blur-md"
            >
              <span className="block text-xl font-semibold text-white tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Alternating Light ↔ Dark Jury Collection Sections */}
      {sortedJuryData.map((competition, idx) => {
        const isLight = idx % 2 === 0;
        const isCurrent =
          competition.slug === "architopia-2" ||
          competition.slug === "spa-2025";

        return (
          <section
            key={competition.slug || idx}
            className={`relative py-20 sm:py-24 md:py-28 overflow-hidden border-b ${
              isLight
                ? "bg-white text-slate-900 border-slate-200/80"
                : "bg-[#02091a] text-slate-300 border-white/10"
            }`}
          >
            {/* Subtle beam for dark bands */}
            {!isLight && (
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
            )}

            {/* Architectural Grid */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 ${
                isLight ? "opacity-[0.035]" : "opacity-[0.03]"
              }`}
              style={{
                backgroundImage: isLight
                  ? "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)"
                  : "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                backgroundSize: isLight ? "64px 64px" : "72px 72px",
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
              {/* Competition Panel Header */}
              <div
                className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b ${
                  isLight ? "border-slate-200/80" : "border-white/10"
                }`}
              >
                <div className="space-y-4 max-w-2xl">
                  <Eyebrow text="Competition Panel" light={isLight} />
                  <h2
                    className={`text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.1] ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {competition.competition}
                  </h2>
                </div>

                <div
                  className={`self-start md:self-end px-4 py-2 rounded-full border text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    isLight
                      ? isCurrent
                        ? "border-blue-200 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-slate-50 text-slate-500"
                      : isCurrent
                      ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
                      : "border-white/15 bg-white/[0.04] text-slate-400"
                  }`}
                >
                  {isCurrent ? "Current Session" : "Past Collection"}
                </div>
              </div>

              {/* Jurors 3-Column Editorial Portrait Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
                {competition.members.map((member, mIdx) => (
                  <motion.div
                    key={member.name || mIdx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: (mIdx % 3) * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                      isLight
                        ? "border-slate-200/90 bg-white shadow-[0_10px_28px_-16px_rgba(2,9,26,0.12)] hover:border-blue-300 hover:shadow-[0_22px_44px_-18px_rgba(37,99,235,0.20)]"
                        : "border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-blue-400/35 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div
                      className={`relative w-full aspect-[4/5] overflow-hidden ${
                        isLight ? "bg-slate-100" : "bg-slate-900"
                      }`}
                    >
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top transition-all duration-700 ease-out grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className={`flex items-center justify-center w-full h-full font-semibold text-3xl ${
                            isLight
                              ? "bg-slate-100 text-slate-300"
                              : "bg-slate-900 text-slate-600"
                          }`}
                        >
                          {getInitials(member.name)}
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <h3
                        className={`text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                          isLight
                            ? "text-slate-900 group-hover:text-blue-700"
                            : "text-white group-hover:text-blue-300"
                        }`}
                      >
                        {member.name}
                      </h3>
                      <div
                        className={`w-8 h-px my-3.5 transition-all duration-300 group-hover:w-12 ${
                          isLight
                            ? "bg-slate-200 group-hover:bg-blue-600"
                            : "bg-white/15 group-hover:bg-blue-400"
                        }`}
                      />
                      <p
                        className={`text-sm leading-relaxed whitespace-pre-line ${
                          isLight ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        {member.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* LIGHT — Balanced Closing CTA right above dark Footer */}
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
                  Jury Nominations
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12] text-slate-900">
                Interested in joining our jury?{" "}
                <span className="text-slate-400 font-normal">
                  Help evaluate the next generation of architects.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={JURY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all"
              >
                Apply for the Panel
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/team"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-[#02091a] hover:border-[#02091a] hover:text-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors"
              >
                Meet Our Team
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
