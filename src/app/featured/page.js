"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Trophy,
  Sparkles,
  Award,
  Layers,
  Users,
  CheckCircle2,
  Clock,
  BookOpen,
} from "lucide-react";

/* ─── Animation Primitives ─── */
function SlideWords({ text, className, delay = 0 }) {
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: delay } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Spotlight Hero Data (The ONLY upcoming competition) ─── */
const upcomingSpotlight = {
  title: "The Social Hub 2.0",
  href: "/competitions/socialhub-2",
  tag: "LIVE BRIEF • REIMAGINING COMMUNITY SPACES",
  category: "Community Spaces",
  statusBadge: "Live",
  description:
    "From museums to memorials, craft a place that unites and inspires! Select a site rich in heritage, history, or compelling storytelling, and design resilient socio-cultural gathering spaces establishing a dialogue between past, present, and future.",
  imageUrl: "/assets/ui/socialhub.png",
  prizePool: "₹20,000 Prize Pool",
  prizeBreakdown: "1st: ₹10,000 • 2nd: ₹6,000 • 3rd: ₹4,000",
  callToAction: "Explore Brief & Register",
  metrics: [
    { label: "Total Prize Pool", val: "₹20,000" },
    { label: "1st Prize Award", val: "₹10,000" },
    { label: "Global Jury Panel", val: "6 Renowned Jurors" },
  ],
};

/* ─── All Completed & Awarded Competition Works ─── */
const featuredWorks = [
  {
    title: "Student Project Awards 2025",
    href: "/featured/student-project-awards-2025",
    category: "Awards",
    tag: "WINNERS AWARDED",
    statusBadge: "Completed",
    statusColor: "emerald",
    prize: "₹55,000 Prize Pool",
    description: "Annual academic showcase. 1st Prize awarded to Marwa Ahmed Khalaf (Univ of Baghdad) with 15 Honorable Mentions.",
    imageUrl: "/assets/competitions/student-project-awards/Student-project.svg",
    winnerHighlight: "1st: Univ of Baghdad • 2nd: MNIT Jaipur • 3rd: UAHC",
  },
  {
    title: "The Social Hub (Edition 1.0)",
    href: "/featured/socialhub",
    category: "Community",
    tag: "BOOK PUBLISHED",
    statusBadge: "Completed",
    statusColor: "emerald",
    prize: "Awarded & Published",
    description: "Reimagining public pavilions and community infrastructures. Official hardcopy book featuring top winning student sheets.",
    imageUrl: "/assets/competitions/socialhub/winner/w1.png",
    winnerHighlight: "1st: Rachna Sansad • 2nd: SPA Delhi • 3rd: SPA Delhi",
  },
  {
    title: "Architopia 2.0",
    href: "/featured/architopia-2",
    category: "Residential",
    tag: "WINNERS ARCHIVE",
    statusBadge: "Completed",
    statusColor: "emerald",
    prize: "Awarded Entries",
    description: "A manifesto challenge designing the architect's unconstrained dream home, pushing residential spatial definitions.",
    imageUrl: "/assets/competitions/architopia2/Architopia 2.0.svg",
    winnerHighlight: "International Residential Design Manifesto",
  },
  {
    title: "ArchiVeda: Beyond Books",
    href: "/featured/archiveda",
    category: "Educational",
    tag: "WINNERS AWARDED",
    statusBadge: "Completed",
    statusColor: "emerald",
    prize: "Awarded Entries",
    description: "Reinventing the library of the future by harmonizing physical book stacks with immersive digital spatial learning.",
    imageUrl: "/assets/competitions/archiveda/winner/w1.png",
    winnerHighlight: "1st: BRICK School • 2nd: LPU • 3rd: SPA New Delhi",
  },
  {
    title: "Architopia 1.0",
    href: "/featured/architopia",
    category: "Residential",
    tag: "WINNERS AWARDED",
    statusBadge: "Completed",
    statusColor: "emerald",
    prize: "Awarded Entries",
    description: "Envisioning sustainable utopian dwellings that balance natural microclimates, passive tech, and human well-being.",
    imageUrl: "/assets/competitions/architopia/winner/w1.png",
    winnerHighlight: "Top 10 Global Architectural Finalists",
  },
  {
    title: "The Social Hub 2.0",
    href: "/competitions/socialhub-2",
    category: "Community",
    tag: "LIVE BRIEF",
    statusBadge: "Live",
    statusColor: "emerald",
    prize: "₹20,000 Prize Pool",
    description: "From museums to memorials, craft a place that unites and inspires! Design socio-cultural spaces with international jury evaluation.",
    imageUrl: "/assets/ui/socialhub.png",
    winnerHighlight: "1st: ₹10,000 | 2nd: ₹6,000 | 3rd: ₹4,000",
  },
];

const filters = ["All Works", "Completed Works", "Community", "Residential", "Educational", "Awards"];

/* ─── Hero Spotlight Component (Social Hub 2.0) ─── */
function SpotlightHero({ current }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#030712] text-white">
      {/* Subtle blueprint grid & atmospheric glows */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div
        className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(37, 99, 235, 0.18) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div
        className="absolute bottom-0 left-10 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Typography & Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Top Badge */}
            <FadeLine className="mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/25 bg-blue-950/40 backdrop-blur-xl shadow-[0_0_16px_rgba(59,130,246,0.15)]">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-blue-200 font-mono">
                  {current.tag}
                </span>
              </div>
            </FadeLine>

            {/* Title */}
            <SlideWords
              text={current.title}
              className="text-[clamp(2.3rem,4.8vw,4.2rem)] font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-5"
            />

            {/* Description */}
            <FadeLine delay={0.15}>
              <p className="text-slate-300/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mb-8 font-normal border-l-2 border-blue-500/30 pl-4">
                {current.description}
              </p>
            </FadeLine>

            {/* Verified Prize Pool Metrics */}
            <FadeLine delay={0.25}>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {current.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md text-center"
                  >
                    <p className="text-base sm:text-lg font-bold text-white tracking-tight">{m.val}</p>
                    <p className="text-[9.5px] sm:text-[10.5px] font-medium text-slate-400 uppercase tracking-wider mt-0.5 font-mono">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeLine>

            {/* CTAs */}
            <FadeLine delay={0.35}>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={current.href}
                  className="btn-apple-glow inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white"
                >
                  <Trophy className="w-4 h-4 text-blue-200" />
                  <span>{current.callToAction}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/competitions"
                  className="btn-apple-glass inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-medium"
                >
                  <span>All Past Competitions</span>
                  <ArrowUpRight className="w-4 h-4 text-white/60" />
                </Link>
              </div>
            </FadeLine>
          </div>

          {/* Right Column: Architectural Graphic Card */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/3] sm:aspect-[16/11] max-w-lg"
            >
              <div className="w-full h-full relative z-10 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] bg-gradient-to-b from-slate-900/90 to-slate-950/90 backdrop-blur-2xl p-6 sm:p-8 flex items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-indigo-600/10 opacity-60" />

                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={current.imageUrl}
                    alt={current.title}
                    fill
                    className="object-contain transition-transform duration-700 group-hover:scale-105 drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
                    priority
                  />
                </div>

                {/* Status Bar */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-3 rounded-xl bg-slate-900/85 border border-white/10 backdrop-blur-md flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                    <span className="text-[11px] font-semibold text-white tracking-wide">
                      {current.prizePool}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase text-blue-300 bg-blue-500/15 px-2 py-0.5 rounded border border-blue-500/20">
                    Official Brief
                  </span>
                </div>
              </div>

              {/* Ambient Glow */}
              <div className="absolute -bottom-6 left-8 right-8 h-16 bg-blue-500/25 blur-3xl rounded-full pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ─── Grid Section Component (Completed Winner Galleries) ─── */
function FeaturedGridSection({ filters, activeFilter, setActiveFilter, filteredWorks }) {
  return (
    <section className="relative py-20 sm:py-28 bg-[#020617] text-white overflow-hidden border-t border-white/[0.06]">
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">

        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <FadeLine className="mb-2">
              <span className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-blue-400 font-mono">
                ✦ OFFICIAL COMPETITION ARCHIVES
              </span>
            </FadeLine>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Completed Competitions & Winners
            </h2>
          </div>

          {/* Refined Filter Bar */}
          <FadeLine delay={0.15} className="flex flex-wrap gap-2 md:justify-end">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-[0_2px_12px_rgba(37,99,235,0.4)]"
                      : "bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </FadeLine>
        </div>

        {/* Bento Grid of Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 18 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                key={work.title}
                className="group"
              >
                <Link
                  href={work.href}
                  className="flex flex-col h-full rounded-2xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/[0.08] hover:border-blue-500/35 backdrop-blur-md overflow-hidden transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)]"
                >
                  {/* Card Graphic */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-950/80 p-6 flex items-center justify-center border-b border-white/[0.06]">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative w-full h-full">
                      <Image
                        src={work.imageUrl}
                        alt={work.title}
                        fill
                        className="object-contain transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/90 border border-white/10 text-[10px] font-mono uppercase text-slate-300 backdrop-blur-md">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          work.statusBadge === "Completed"
                            ? "bg-emerald-400"
                            : "bg-blue-400 animate-pulse"
                        }`}
                      />
                      <span>{work.statusBadge}</span>
                    </div>

                    <div className="absolute top-3 right-3 text-[10px] font-mono text-white/40 uppercase">
                      {work.category}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-semibold">
                          {work.tag}
                        </span>
                        <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                          {work.prize}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-2 flex items-center justify-between">
                        <span>{work.title}</span>
                        <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400 flex-shrink-0" />
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300/70 font-normal leading-relaxed line-clamp-2">
                        {work.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
                      <span className="text-[10.5px] font-medium text-slate-400 truncate max-w-[190px]">
                        {work.winnerHighlight}
                      </span>
                      <span className="text-white/50 group-hover:text-white transition-colors font-medium flex items-center gap-1 flex-shrink-0">
                        View Project
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredWorks.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-slate-400 font-normal text-sm">No featured works found for this category.</p>
          </div>
        )}

      </div>
    </section>
  );
}

export default function FeaturedPage() {
  const [activeFilter, setActiveFilter] = useState("All Works");

  const filteredWorks =
    activeFilter === "All Works"
      ? featuredWorks
      : activeFilter === "Completed Works"
      ? featuredWorks.filter((w) => w.statusBadge === "Completed")
      : featuredWorks.filter((w) => w.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans selection:bg-blue-600/30 selection:text-white">
      <main className="w-full">
        <SpotlightHero current={upcomingSpotlight} />
        <FeaturedGridSection
          filters={filters}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          filteredWorks={filteredWorks}
        />
      </main>
    </div>
  );
}
