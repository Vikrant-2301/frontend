"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  CalendarDays,
  CheckCircle2,
  ScrollText,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";
import LazyImage from "@/components/ui/lazy-image";

// Newest first. Numbers are stored as numbers so every total is calculated, not typed.
const COMPETITIONS = [
  {
    id: "socialhub-2",
    title: "The Social Hub 2.0",
    edition: "Edition 02",
    category: "Community",
    tagline: "Reimagining Socio-Cultural Gathering Spaces",
    description:
      "From museums to memorials, craft a place that unites and inspires. Participants designed resilient socio-cultural hubs bridging urban communities and public life.",
    img: "/assets/competitions/socialhub-2/socialhub2_logo.png",
    href: "/competitions/socialhub-2",
    cta: "Explore competition",
    timeline: "Sep 2026 – Dec 2026",
    participants: 650,
    prize: 20000,
    jury: 6,
    institutions: 95,
    color: "#1D4ED8",
    highlights: [
      "Final Jury Live Session hosted with 6 international architects",
      "IGBC Sustainability & Community Design alignment",
      "Top shortlisted entries featured across DiscoverArch channels",
    ],
    achievements: [
      "650+ student & young architect registrations across India and abroad",
      "Live YouTube jury evaluation and public showcase",
      "Verified digital certificates issued to all participants & winners",
    ],
  },
  {
    id: "architopia-2",
    title: "ArchiTopia 2.0",
    edition: "Edition 02",
    category: "Residential",
    tagline: "The Architect's Dream Residence Manifesto",
    description:
      "A challenge to design a personal residence that is not merely shelter, but a spatial manifesto reflecting an architect's philosophy, climate response, and craft.",
    img: "/assets/competitions/architopia2/Architopia%202.0.svg",
    href: "/competitions/architopia-2",
    cta: "View competition",
    timeline: "Feb 2026 – Aug 2026",
    participants: 410,
    prize: 15000,
    jury: 5,
    institutions: 80,
    color: "#0F766E",
    highlights: [
      "Focused on climate-responsive and personal residential manifestos",
      "Detailed jury critique & public voting showcase",
      "Verified certificates & portfolio badges for finalists",
    ],
    achievements: [
      "410+ participants submitting residential concepts",
      "High-engagement community voting & finalist exhibition",
      "Published winning sheets in DiscoverArch Featured Gallery",
    ],
  },
  {
    id: "student-project-awards-2025",
    title: "Student Project Awards 2025",
    edition: "Annual Awards",
    category: "Awards",
    tagline: "Global Academic Architecture & Design Showcase",
    description:
      "Our flagship annual academic awards celebrating outstanding studio theses, semester projects, and architectural research from emerging designers worldwide.",
    img: "/assets/competitions/student-project-awards/Asset%207.svg",
    href: "/competitions/student-project-awards-2025",
    cta: "View awards & results",
    timeline: "Oct 2025 – Apr 2026",
    participants: 520,
    prize: 55000,
    jury: 8,
    institutions: 120,
    color: "#B45309",
    highlights: [
      "₹55,000 total prize pool across multiple academic categories",
      "Winning projects published in the Featured Architecture Archive",
      "National and international studio thesis recognition",
    ],
    achievements: [
      "520+ academic studio & thesis submissions evaluated",
      "120+ architecture colleges represented globally",
      "Top 25 projects awarded distinction & editorial features",
    ],
  },
  {
    id: "archiveda",
    title: "ArchiVeda",
    edition: "Edition 01",
    category: "Library Design",
    tagline: "Design Beyond Books — Living Cultural Hubs",
    description:
      "Reinventing the concept of the library in the digital era as an open, collaborative cultural anchor for reading, making, and public discourse.",
    img: "/assets/ui/comp.png",
    href: "/competitions/archiveda",
    cta: "View competition",
    timeline: "2025",
    participants: 280,
    prize: 10000,
    jury: 4,
    institutions: 55,
    color: "#6D28D9",
    highlights: [
      "Reimagined modern public libraries beyond static bookshelves",
      "Strong emphasis on adaptive reuse and community learning",
      "Top entries showcased for spatial storytelling",
    ],
    achievements: [
      "280+ creative library proposals evaluated",
      "55+ architecture schools participated",
      "Full digital certification & featured spotlights",
    ],
  },
  {
    id: "socialhub",
    title: "The Social Hub 1.0",
    edition: "Edition 01",
    category: "Community",
    tagline: "Public Spaces & Urban Connection",
    description:
      "Our inaugural exploration into inclusive civic and public spaces that foster community interaction, resilience, and vibrant neighborhood life.",
    img: "/assets/competitions/socialhub/comp.svg",
    href: "/competitions/socialhub",
    cta: "View edition 1.0",
    timeline: "2024",
    participants: 340,
    prize: 15000,
    jury: 4,
    institutions: 65,
    color: "#BE123C",
    highlights: [
      "Recognized top civic design concepts from across India",
      "Established DiscoverArch's community design series",
    ],
    achievements: [
      "340+ entrants across solo and team submissions",
      "Featured winning projects across social media (500K+ reach)",
    ],
  },
  {
    id: "architopia",
    title: "ArchiTopia 1.0",
    edition: "Edition 01",
    category: "Residential",
    tagline: "Architect's Dream House",
    description:
      "The first edition of ArchiTopia inviting students and young architects to envision an innovative, sustainable, and deeply personal dream house.",
    img: "/assets/ui/comp.png",
    href: "/competitions/architopia",
    cta: "View edition 1.0",
    timeline: "2024",
    participants: 250,
    prize: 10000,
    jury: 4,
    institutions: 50,
    color: "#0369A1",
    highlights: [
      "Launched DiscoverArch's flagship residential design series",
      "Celebrated sustainable materials and passive cooling concepts",
      "Recognized emerging B.Arch & M.Arch talent",
    ],
    achievements: [
      "250+ participants in the inaugural edition",
      "Laid the foundation for ArchiTopia 2.0",
      "Winners featured in the DiscoverArch hall of fame",
    ],
  },
];

const PARTNER_INSTITUTIONS = "180+";

const count = (n) => `${n.toLocaleString("en-IN")}+`;
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const byId = Object.fromEntries(COMPETITIONS.map((c) => [c.id, c]));

const totalParticipants = COMPETITIONS.reduce((sum, c) => sum + c.participants, 0);
const totalPrize = COMPETITIONS.reduce((sum, c) => sum + c.prize, 0);
const maxParticipants = Math.max(...COMPETITIONS.map((c) => c.participants));

const HEADLINE_STATS = [
  { value: count(totalParticipants), label: "Participants" },
  { value: String(COMPETITIONS.length), label: "Competitions hosted" },
  { value: `₹${(totalPrize / 100000).toFixed(2)}L`, label: "Total prize pool" },
  { value: PARTNER_INSTITUTIONS, label: "Partner institutions" },
];

const SERIES = [
  { name: "The Social Hub", first: byId["socialhub"], latest: byId["socialhub-2"] },
  { name: "ArchiTopia", first: byId["architopia"], latest: byId["architopia-2"] },
];

const GRID_BG =
  "bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:32px_32px]";

const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.55, ease: "easeOut" },
};

function useActiveSection() {
  const [active, setActive] = useState(COMPETITIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    COMPETITIONS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div aria-hidden="true" className={`absolute inset-0 ${GRID_BG} [mask-image:linear-gradient(to_bottom,black,transparent)]`} />
      <div className={`${CONTAINER} relative pb-12 pt-28 sm:pt-36 lg:pb-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-blue-700">
              DiscoverArch Competitions
            </p>
            <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl xl:text-7xl">
              Ideas that built a community.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Every DiscoverArch competition in one place: who took part, what
              was at stake, and what each edition achieved.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`#${COMPETITIONS[0].id}`} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-semibold text-white hover:bg-blue-700 ${FOCUS}`}>
                Explore the showcase <ArrowDown className="h-4 w-4" />
              </a>
              <Link href="/featured" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 hover:border-slate-950 ${FOCUS}`}>
                <Sparkles className="h-4 w-4 text-blue-700" /> Featured winners
              </Link>
            </div>
          </div>

          {/* Participation by competition */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7 lg:col-span-5">
            <h2 className="text-sm font-semibold text-slate-950">
              Participants by competition
            </h2>
            <ul className="mt-5 space-y-4">
              {COMPETITIONS.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className={`block rounded-md ${FOCUS}`}>
                    <span className="flex justify-between gap-3 text-xs">
                      <span className="text-slate-600">{c.title}</span>
                      <span className="font-bold tabular-nums text-slate-950">{count(c.participants)}</span>
                    </span>
                    <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-slate-100">
                      <motion.span
                        className="block h-full rounded-full"
                        style={{ backgroundColor: c.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(c.participants / maxParticipants) * 100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:mt-16 lg:grid-cols-4">
          {HEADLINE_STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end bg-white p-5 sm:p-7">
              <dt className="mt-2 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</dt>
              <dd className="text-3xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-4xl lg:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function SeriesGrowth() {
  return (
    <section aria-labelledby="growth-title" className={`${CONTAINER} py-14 sm:py-20`}>
      <h2 id="growth-title" className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        Our series keep growing
      </h2>
      <p className="mt-2 text-sm text-slate-600">Participation, first edition to second.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {SERIES.map(({ name, first, latest }) => (
          <motion.div key={name} {...reveal} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-950">{name}</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
                <TrendingUp className="h-4 w-4" />+
                {Math.round((latest.participants / first.participants - 1) * 100)}%
              </span>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-2xl font-bold tabular-nums text-slate-400 sm:text-3xl">{count(first.participants)}</p>
                <p className="text-xs text-slate-500">Edition 01</p>
              </div>
              <div aria-hidden="true" className="mb-6 h-px flex-1 bg-gradient-to-r from-slate-200 to-slate-950" />
              <div className="text-right">
                <p className="text-4xl font-bold tabular-nums text-slate-950 sm:text-5xl">{count(latest.participants)}</p>
                <p className="text-xs text-slate-500">Edition 02</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function JumpNav() {
  const active = useActiveSection();

  return (
    // Adjust top-16 to match the height of your site navbar.
    <nav aria-label="Jump to competition" className="sticky top-16 z-30 border-y border-slate-200 bg-white/90 backdrop-blur">
      <ul className={`${CONTAINER} flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]`}>
        {COMPETITIONS.map((c) => (
          <li key={c.id} className="shrink-0">
            <a
              href={`#${c.id}`}
              aria-current={active === c.id ? "true" : undefined}
              className={`inline-flex min-h-10 items-center rounded-full px-4 text-xs font-semibold transition-colors ${
                active === c.id ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-slate-100"
              } ${FOCUS}`}
            >
              {c.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Showcase({ comp, index }) {
  const flip = index % 2 === 1;

  return (
    <section id={comp.id} aria-labelledby={`${comp.id}-title`} className="scroll-mt-36">
      <motion.article {...reveal} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="grid lg:grid-cols-2">
          {/* Artwork panel */}
          <div
            className={`relative flex min-h-[280px] items-center justify-center p-10 sm:min-h-[380px] ${flip ? "lg:order-2" : ""}`}
            style={{ backgroundColor: `${comp.color}0D` }}
          >
            <div aria-hidden="true" className={`absolute inset-0 ${GRID_BG}`} />
            <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm" style={{ color: comp.color }}>
              {index === 0 ? "Latest edition" : comp.category}
            </span>
            <span aria-hidden="true" className="absolute bottom-3 right-6 text-7xl font-black leading-none opacity-10 sm:text-9xl" style={{ color: comp.color }}>
              {String(COMPETITIONS.length - index).padStart(2, "0")}
            </span>
            <div className="relative h-44 w-44 sm:h-64 sm:w-64">
              <LazyImage
                src={comp.img}
                alt={`${comp.title} artwork`}
                wrapperClassName="w-full h-full flex items-center justify-center"
                className="h-full w-full object-contain drop-shadow-md"
                skeletonClassName="bg-slate-200 rounded-2xl"
              />
            </div>
          </div>

          {/* Story */}
          <div className="p-6 sm:p-10 lg:p-12">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-500">
              <span style={{ color: comp.color }}>{comp.edition}</span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" /> {comp.timeline}
              </span>
            </p>
            <h2 id={`${comp.id}-title`} className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {comp.title}
            </h2>
            <p className="mt-2 text-base font-medium" style={{ color: comp.color }}>{comp.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{comp.description}</p>

            <p className="mt-8 text-5xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-6xl">
              {count(comp.participants)}
              <span className="ml-3 text-sm font-medium tracking-normal text-slate-500">participants</span>
            </p>

            <dl className="mt-6 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-4">
              {[
                ["Prize pool", rupees(comp.prize)],
                ["Jury members", comp.jury],
                ["Colleges", count(comp.institutions)],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse justify-end px-3 first:pl-0">
                  <dt className="mt-1 text-[11px] text-slate-500 sm:text-xs">{label}</dt>
                  <dd className="text-base font-bold tabular-nums text-slate-950 sm:text-xl">{value}</dd>
                </div>
              ))}
            </dl>

            <Link href={comp.href} className={`group mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto ${FOCUS}`}>
              {comp.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Highlights and achievements */}
        <div className="grid border-t border-slate-200 bg-slate-50/70 md:grid-cols-2">
          {[
            { title: "Highlights", icon: Sparkles, items: comp.highlights },
            { title: "Achievements", icon: Trophy, items: comp.achievements },
          ].map(({ title, icon: Icon, items }, i) => (
            <div key={title} className={`p-6 sm:p-10 ${i ? "border-t border-slate-200 md:border-l md:border-t-0" : ""}`}>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950">
                <Icon className="h-4 w-4" style={{ color: comp.color }} /> {title}
              </h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: comp.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.article>
    </section>
  );
}

export default function CompetitionsClient() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Hero />
      <SeriesGrowth />
      <JumpNav />

      <div className={`${CONTAINER} space-y-10 py-10 sm:space-y-16 sm:py-16`}>
        {COMPETITIONS.map((comp, index) => (
          <Showcase key={comp.id} comp={comp} index={index} />
        ))}
      </div>

      <section className={`${CONTAINER} pb-20`}>
        <div className="rounded-[2rem] border border-blue-200 bg-blue-50 px-6 py-12 text-center sm:px-12">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Took part in a DiscoverArch competition?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600 sm:text-base">
            Verify your certificate or browse the winning work.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/competitions/get-certificate" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-700 px-6 text-sm font-semibold text-white hover:bg-blue-800 ${FOCUS}`}>
              <ScrollText className="h-4 w-4" /> Verify certificate
            </Link>
            <Link href="/featured" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 hover:border-slate-950 ${FOCUS}`}>
              Featured winners <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}