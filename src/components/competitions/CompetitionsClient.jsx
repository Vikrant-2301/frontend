"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import BookCarousel3D from "@/components/ui/cue-3d-book-carousel-reading-mode";

/**
 * Uses the site's own font (inherited) and its navy / blue palette.
 * Covers are deep matte cloth tones; the tricolour appears only as a tiny
 * mark on each cover and as the live indicator.
 */
const cloth = (light, base, dark) => `linear-gradient(150deg, ${light} 0%, ${base} 58%, ${dark} 100%)`;
const spine = (light, base, dark) => `linear-gradient(90deg, ${light} 0%, ${base} 50%, ${dark} 100%)`;

const COMPETITION_BOOKS = [
  {
    title: "The Social Hub 2.0",
    href: "/competitions/socialhub-2",
    status: "Live Now",
    badge: "Edition 02",
    category: "Community",
    tagline: "Reimagining Socio-Cultural Spaces · ₹20,000",
    description:
      "From museums to memorials, craft a place that unites and inspires. Design resilient socio-cultural gathering spaces.",
    img: "/assets/competitions/socialhub-2/socialhub2_logo.png",
    color: "#0f2a6b",
    coverBg: cloth("#1d44a0", "#0f2a6b", "#091b4a"),
    spineBg: spine("#1d44a0", "#0f2a6b", "#0a1d50"),
    ink: "#f8fafc",
    accent: "#93c5fd",
    spineW: 52,
    h: 365,
    isMain: true,
    live: true,
    cta: "Explore brief & register",
  },
  {
    title: "ArchiTopia 2.0",
    href: "/competitions/architopia-2",
    status: "Archive",
    badge: "2025",
    category: "Residential",
    tagline: "Architect's Dream Residence Manifesto",
    description:
      "A challenge to design a residence that is not just a shelter, but a manifesto reflecting an architect's lifestyle.",
    img: "/assets/competitions/architopia2/Architopia%202.0.svg",
    color: "#1c1b4b",
    coverBg: cloth("#2f2e78", "#1c1b4b", "#111039"),
    spineBg: spine("#2f2e78", "#1c1b4b", "#14133d"),
    ink: "#f8fafc",
    accent: "#c7d2fe",
    spineW: 44,
    h: 345,
    cta: "View competition",
  },
  {
    title: "Student Project Awards",
    href: "/competitions/student-project-awards-2025",
    status: "Awards",
    badge: "2025",
    category: "Annual Showcase",
    tagline: "Global Academic Excellence · ₹55,000",
    description:
      "Showcase your best architectural and design projects. A global platform for emerging talents to gain recognition.",
    img: "/assets/competitions/student-project-awards/Asset%207.svg",
    color: "#0b3a4a",
    coverBg: cloth("#14607a", "#0b3a4a", "#072631"),
    spineBg: spine("#14607a", "#0b3a4a", "#082b37"),
    ink: "#f8fafc",
    accent: "#a5e6e0",
    spineW: 48,
    h: 355,
    cta: "View awards",
  },
  {
    title: "The Social Hub",
    href: "/competitions/socialhub",
    status: "Edition 1.0",
    badge: "Vol. 01",
    category: "Community",
    tagline: "Public Spaces & Urban Connection",
    description:
      "An exploration into modern public spaces that foster community connection, inclusivity, and vibrant urban life.",
    img: "/assets/competitions/socialhub/comp.svg",
    color: "#1e293b",
    coverBg: cloth("#3a4a63", "#1e293b", "#0f172a"),
    spineBg: spine("#3a4a63", "#1e293b", "#131c2e"),
    ink: "#f8fafc",
    accent: "#cbd5e1",
    spineW: 38,
    h: 335,
    rotZ: -2,
    cta: "View edition 1.0",
  },
  {
    title: "ArchiVeda",
    href: "/competitions/archiveda",
    status: "Archive",
    badge: "2025",
    category: "Library Design",
    tagline: "Design Beyond Books",
    description:
      "Design Beyond Books: reinventing the concept of the library as a living cultural hub in the digital age.",
    monogram: "AV",
    color: "#0b1220",
    coverBg: cloth("#1a263d", "#0b1220", "#060b15"),
    spineBg: spine("#1a263d", "#0b1220", "#080e1a"),
    ink: "#f8fafc",
    accent: "#ff9933",
    spineW: 46,
    h: 350,
    cta: "View competition",
  },
  {
    // the light volume: echoes the white navbar and gives the shelf some rhythm
    title: "ArchiTopia",
    href: "/competitions/architopia",
    status: "Edition 1.0",
    badge: "2024",
    category: "Residential",
    tagline: "Architect's Dream House",
    description:
      "Architect's Dream House: a challenge to design a personal, innovative, and sustainable living space.",
    monogram: "AT",
    color: "#dfe6f3",
    coverBg: cloth("#ffffff", "#eef2fa", "#d6deee"),
    spineBg: spine("#ffffff", "#eef2fa", "#cfd8ea"),
    ink: "#0b1b4a",
    accent: "#2563eb",
    spineW: 40,
    h: 330,
    rotZ: -3,
    cta: "View edition 1.0",
  },
];

const FILTERS = ["All", "Live Now", "Community", "Residential", "Library Design", "Awards"];
const matches = (b, f) => f === "All" || b.category === f || b.status === f;
const pad = (n) => String(n).padStart(2, "0");

export default function CompetitionsClient() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const shelfRef = useRef(null);

  const filteredBooks = useMemo(
    () => COMPETITION_BOOKS.filter((b) => matches(b, selectedFilter)),
    [selectedFilter]
  );

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f, COMPETITION_BOOKS.filter((b) => matches(b, f)).length])),
    []
  );

  const handleActive = useCallback((i) => setActiveIndex(i), []);
  const active = filteredBooks[Math.min(activeIndex, filteredBooks.length - 1)];

  return (
    <div className="min-h-[100svh] bg-[#02091a] text-white flex flex-col selection:bg-blue-500/40">
      {/* Header */}
      <header className="relative shrink-0 pt-28 sm:pt-32 pb-5 px-5 sm:px-8 border-b border-white/[0.07]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,rgba(37,99,235,0.14),transparent_75%)]" />
        <div className="relative max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-blue-400 mb-2.5">
              Competitions
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
              Design briefs, <span className="text-slate-500">on the shelf.</span>
            </h1>
          </div>

          <nav
            aria-label="Filter competitions"
            className="-mx-5 px-5 sm:mx-0 sm:px-0 flex items-center gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
          >
            {FILTERS.map((filter) => {
              const on = selectedFilter === filter;
              const empty = counts[filter] === 0;
              return (
                <button
                  key={filter}
                  type="button"
                  disabled={empty}
                  aria-pressed={on}
                  onClick={() => {
                    setSelectedFilter(filter);
                    setActiveIndex(0);
                  }}
                  className="relative shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  {on && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      on ? "text-[#02091a]" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {filter}
                  </span>
                  {!on && (
                    <span className="absolute inset-0 rounded-full border border-white/10 hover:border-white/25 transition-colors" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Shelf */}
      <section className="relative flex-1 min-h-[460px] sm:min-h-[500px]">
        <BookCarousel3D
          ref={shelfRef}
          books={filteredBooks}
          initialIndex={0}
          onActiveChange={handleActive}
        />
      </section>

      {/* Caption for the centred book */}
      <section className="shrink-0 border-t border-white/[0.07] bg-[#010612] px-5 sm:px-8 py-6">
        <div className="max-w-6xl mx-auto min-h-[128px] sm:min-h-[96px]">
          <AnimatePresence mode="wait" initial={false}>
            {active && (
              <motion.div
                key={active.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-[150px_1fr_auto] gap-x-10 gap-y-4 items-start md:items-center"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs tabular-nums font-medium text-slate-400">
                      {pad(Math.min(activeIndex, filteredBooks.length - 1) + 1)}
                      <span className="text-slate-600"> / {pad(filteredBooks.length)}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-blue-400">
                      {active.live && (
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-[#ff9933] opacity-70 animate-ping" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff9933]" />
                        </span>
                      )}
                      {active.status}
                    </span>
                  </div>
                  {filteredBooks.length > 1 && (
                    <div className="mt-3 flex items-center gap-1.5">
                      {filteredBooks.map((b, i) => (
                        <button
                          key={b.title}
                          type="button"
                          aria-label={`Go to ${b.title}`}
                          onClick={() => shelfRef.current?.goTo(i)}
                          className={`h-[3px] rounded-full transition-all duration-300 ${
                            i === activeIndex ? "w-7 bg-blue-500" : "w-3.5 bg-white/20 hover:bg-white/45"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-tight">
                    {active.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">{active.tagline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 hidden lg:block">
                    {active.description}
                  </p>
                </div>

                <Link
                  href={active.href}
                  className="group inline-flex items-center gap-2 self-start md:self-center rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.7)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  {active.cta || "View competition"}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Archive link */}
      <footer className="shrink-0 border-t border-white/[0.07] bg-[#010612] px-5 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5">
          <p className="text-[13px] text-slate-500">Looking for past winners and jury selections?</p>
          <Link
            href="/featured"
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-slate-200 hover:text-white transition-colors"
          >
            Browse the featured archive
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </footer>
    </div>
  );
}