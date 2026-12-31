"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Globe2, Award, Layers, Users } from "lucide-react";
import LazyImage from "@/components/ui/lazy-image";

const METRICS = [
  { value: "5,000+", label: "Students globally" },
  { value: "250+", label: "Partner colleges" },
  { value: "25+", label: "Countries reached" },
];

const HIGHLIGHTS = [
  {
    icon: Globe2,
    title: "Open Global Stage",
    desc: "Borderless briefs open to every architecture student.",
  },
  {
    icon: Award,
    title: "Distinguished Juries",
    desc: "Evaluated by leading practitioners & scholars worldwide.",
  },
  {
    icon: Layers,
    title: "Lifetime Portfolios",
    desc: "Free verified boards and public /u/ showcase links.",
  },
  {
    icon: Users,
    title: "Real Studio Culture",
    desc: "Critiques, mentorship & collaborations across campuses.",
  },
];

export default function AboutManifesto() {
  return (
    <section className="relative bg-white text-slate-900 py-20 sm:py-24 md:py-32 overflow-hidden border-b border-slate-200/80">
      {/* Subtle architectural light grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Soft cobalt wash top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)",
          filter: "blur(56px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Two-Column Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end pb-12 border-b border-slate-200/80">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                Who We Are
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2rem,4vw,3.35rem)] font-semibold tracking-tight leading-[1.08] text-slate-900"
            >
              Born in India.{" "}
              <span className="text-slate-400 font-normal">
                Built for architects everywhere.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed"
          >
            The architecture world overflows with extraordinary young talent, yet the
            platforms capable of amplifying those voices globally were almost entirely
            absent. We built DiscoverArch to change that permanently.
          </motion.p>
        </div>

        {/* Editorial Bento Grid (no tabs — clean, architectural, scannable) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-10">
          {/* Left: Tall Dark Visual Frame with Manifesto Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200 bg-[#02091a] min-h-[380px] lg:min-h-[440px]"
          >
            <LazyImage
              src="/assets/ui/about.png"
              alt="DiscoverArch studio community"
              wrapperClassName="absolute inset-0 w-full h-full"
              className="w-full h-full object-cover opacity-50 saturate-0 contrast-110"
              skeletonClassName="bg-slate-900"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(2,9,26,0.18) 0%, rgba(2,9,26,0.45) 50%, rgba(2,9,26,0.94) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col justify-between h-full p-7 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {["Community-Driven", "Open Access", "Est. 2022"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] border border-white/20 bg-[#02091a]/55 text-white/90 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-medium text-white leading-snug tracking-tight">
                  &ldquo;Your portfolio speaks louder than your postcode.&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-2.5">
                  <span className="w-6 h-px bg-blue-400" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-300">
                    DiscoverArch Manifesto
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Impact Card + Metrics Row + 2x2 Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Editorial Summary & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7 sm:p-9"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700 mb-3">
                Since 2022
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                In under four years, DiscoverArch has grown from a single student
                competition into a full-spectrum ecosystem—powering international
                design challenges, verified portfolios, editorial discourse, and a
                thriving global community.
              </p>

              {/* Inline 3-Column Metrics */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-200/80">
                {METRICS.map((m) => (
                  <div key={m.label}>
                    <span className="block text-2xl sm:text-3xl font-semibold tracking-tight text-[#02091a] tabular-nums">
                      {m.value}
                    </span>
                    <span className="mt-1 block text-[11px] font-medium text-slate-500">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#02091a] hover:bg-blue-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                >
                  Read our story <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/competitions"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white hover:border-slate-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors"
                >
                  Competitions <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* 2x2 Architectural Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.06 * i }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 hover:border-blue-300 hover:shadow-[0_12px_30px_-14px_rgba(37,99,235,0.16)] transition-all duration-300 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
