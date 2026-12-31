"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Trophy, BookOpen } from "lucide-react";
import PageHero from "@/components/blocks/Global/PageHero";

const FEATURED_WORKS = [
  {
    title: "Student Project Awards 2025",
    href: "/featured/student-project-awards-2025",
    category: "Awards",
    tag: "Winners Awarded",
    status: "Completed",
    description:
      "Annual academic showcase celebrating standout student theses and studio work across the globe, with 15 Honorable Mentions.",
    imageUrl: "/assets/competitions/student-project-awards/Student-project.svg",
    highlight: "Univ of Baghdad · MNIT Jaipur · UAHC",
    isSvg: true,
  },
  {
    title: "The Social Hub 1.0",
    href: "/featured/socialhub",
    category: "Community",
    tag: "Book Published",
    status: "Completed",
    description:
      "Reimagining public pavilions and socio-cultural infrastructure. Published in an official hardcopy edition featuring top winning sheets.",
    imageUrl: "/assets/competitions/socialhub/winner/w1.png",
    highlight: "Rachna Sansad · SPA Delhi",
    isSvg: false,
  },
  {
    title: "Architopia 2.0",
    href: "/featured/architopia-2",
    category: "Residential",
    tag: "Winners Archive",
    status: "Completed",
    description:
      "A manifesto challenge designing the architect's unconstrained dream dwelling, pushing residential spatial definitions.",
    imageUrl: "/assets/competitions/architopia2/Architopia 2.0.svg",
    highlight: "International Residential Manifesto",
    isSvg: true,
  },
  {
    title: "ArchiVeda: Beyond Books",
    href: "/featured/archiveda",
    category: "Educational",
    tag: "Winners Awarded",
    status: "Completed",
    description:
      "Reinventing the library of the future by harmonizing physical book stacks with immersive digital learning environments.",
    imageUrl: "/assets/competitions/archiveda/winner/w1.png",
    highlight: "BRICK School · LPU · SPA New Delhi",
    isSvg: false,
  },
  {
    title: "Architopia 1.0",
    href: "/featured/architopia",
    category: "Residential",
    tag: "Winners Awarded",
    status: "Completed",
    description:
      "Envisioning sustainable utopian dwellings balancing natural microclimates, passive design, and human well-being.",
    imageUrl: "/assets/competitions/architopia/winner/w1.png",
    highlight: "Top 10 Global Finalists",
    isSvg: false,
  },
];

const FILTERS = ["All", "Community", "Residential", "Educational", "Awards"];

export default function FeaturedPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredWorks =
    activeFilter === "All"
      ? FEATURED_WORKS
      : FEATURED_WORKS.filter((w) => w.category === activeFilter);

  return (
    <main className="bg-[#02091a] font-sans overflow-x-hidden">
      {/* 1. DARK — Footer-matched Architectural Hero */}
      <PageHero
        eyebrow="Featured Projects Archive"
        title="Shortlisted &"
        highlight="winning works."
        subtitle="Explore standout student architecture and award-winning entries from DiscoverArch competitions across residential, civic, learning, and community design."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/competitions/socialhub-2"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all"
          >
            <Trophy className="w-4 h-4" />
            The Social Hub 2.0
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/competitions"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors"
          >
            All Competitions
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mt-12 pt-8 border-t border-white/10">
          {[
            { value: `${FEATURED_WORKS.length}`, label: "Published Editions" },
            { value: "18+", label: "Global Media Partners" },
            { value: "25+", label: "Countries Featured" },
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

      {/* 2. LIGHT — Eye-Soothing Featured Editions Archive Grid */}
      <section className="relative bg-slate-50 text-slate-900 py-20 sm:py-24 md:py-28 overflow-hidden border-b border-slate-200/80">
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
          {/* Header + Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-slate-200/80">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                  Competition Archives
                </span>
              </div>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.1] text-slate-900">
                Winning{" "}
                <span className="text-slate-400 font-normal">Editions</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      active
                        ? "bg-[#02091a] border-[#02091a] text-white shadow-[0_6px_18px_rgba(2,9,26,0.18)]"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Editorial Cards */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work) => (
                <motion.div
                  layout
                  key={work.href}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={work.href}
                    className="group flex flex-col h-full rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_10px_28px_-18px_rgba(2,9,26,0.12)] hover:border-blue-300 hover:shadow-[0_22px_46px_-18px_rgba(37,99,235,0.20)] hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Image Frame */}
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 ${
                        work.isSvg ? "bg-[#02091a] p-6" : "bg-slate-100"
                      }`}
                    >
                      <Image
                        src={work.imageUrl}
                        alt={work.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={`transition-transform duration-700 ease-out group-hover:scale-105 ${
                          work.isSvg ? "object-contain p-5" : "object-cover"
                        }`}
                      />

                      <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-slate-200/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {work.category}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-700">
                          {work.tag}
                        </span>
                        <h3 className="mt-1.5 text-lg sm:text-xl font-semibold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors flex items-start justify-between gap-2">
                          <span>{work.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 flex-shrink-0 mt-1 transition-colors" />
                        </h3>
                        <p className="mt-2 text-sm text-slate-500 leading-relaxed line-clamp-2">
                          {work.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                        <span className="text-slate-400 truncate font-medium">
                          {work.highlight}
                        </span>
                        <span className="font-semibold text-slate-900 group-hover:text-blue-700 inline-flex items-center gap-1 flex-shrink-0 transition-colors">
                          View <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. DARK — Current Live Edition Spotlight */}
      <section className="relative bg-[#02091a] text-slate-300 py-20 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/2 left-[-10%] w-[120%] h-[200%]"
          style={{
            background:
              "linear-gradient(90deg, transparent 22%, rgba(59,130,246,0.10) 48%, rgba(147,197,253,0.14) 52%, transparent 78%)",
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
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200">
                  Featured Edition · Live
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                The Social Hub 2.0
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                From museums to memorials, craft a socio-cultural gathering space rich in
                heritage, history, and storytelling — establishing a dialogue between past,
                present, and future.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/competitions/socialhub-2"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all"
                >
                  Explore Brief <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/jury-panel"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  Meet the Jury <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#050d24] p-6">
              <Image
                src="/assets/ui/socialhub.png"
                alt="The Social Hub 2.0"
                fill
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIGHT — Balanced Closing CTA right above dark Footer */}
      <section className="relative bg-white text-slate-900 py-20 overflow-hidden border-t border-slate-200/80">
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
          <div className="rounded-3xl border border-slate-200/90 bg-slate-50/80 px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                Explore Further
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Want to read design stories or watch jury talks?{" "}
                <span className="text-slate-400 font-normal">
                  Visit our Journal and YouTube Video Archives.
                </span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#02091a] hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                <BookOpen className="w-4 h-4" /> Read Journal
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:border-slate-900 px-6 py-3 text-sm font-semibold text-slate-800 transition-colors"
              >
                Video Archives <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
