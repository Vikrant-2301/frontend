"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { mediaPartners } from "@/data/mediaPartners";
import LazyImage from "@/components/ui/lazy-image";

const AboutStats = dynamic(() => import("./AboutStats"), { ssr: true });
const AboutTeam = dynamic(() => import("./AboutTeam"), { ssr: false });
const AboutTestimonials = dynamic(() => import("./AboutTestimonials"), { ssr: false });

/* ─── Animation helpers (GPU-composited, zero layout thrash) ── */
function SlideWords({ text, className, delay = 0 }) {
  return (
    <motion.h2
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {text}
    </motion.h2>
  );
}

function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >{children}</motion.div>
  );
}

function Label({ text, dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`text-[10px] font-bold tracking-[0.26em] uppercase ${dark ? "text-blue-400" : "text-blue-700"}`}>{text}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION A — WHO WE ARE  (WHITE background)
   Large editorial layout — manifesto + bento stats
   ═══════════════════════════════════════════════════════════════ */
function WhoWeAre() {
  return (
    <section className="relative py-16 sm:py-20 md:py-28 bg-white overflow-hidden">
      {/* Soft blue tint top-right */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.5) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10">
        {/* Top label */}
        <FadeLine className="mb-6 sm:mb-8"><Label text="About DiscoverArch" /></FadeLine>

        {/* Two-col header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-start pb-10 sm:pb-14 border-b border-slate-100">
          <SlideWords
            text="The ecosystem where architecture's next generation finds its voice."
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <div className="space-y-5">
            <FadeLine delay={0.15} className="text-slate-500 text-sm md:text-base leading-relaxed">
              Founded in 2022, DiscoverArch was built to solve a problem hiding in plain sight: the architecture world overflows
              with extraordinary young talent, yet the platforms capable of amplifying those voices globally were almost entirely absent.
            </FadeLine>
            <FadeLine delay={0.25} className="text-slate-400 text-sm leading-relaxed">
              In under three years we have grown from a single competition into a full-spectrum platform serving 5,000+ students,
              250+ institutions, and 25 countries - the definitive reference point for architecture education and community
              in the Indian subcontinent and beyond.
            </FadeLine>
          </div>
        </div>

        {/* Bento row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-5 sm:mt-6">
          {/* Image cell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 relative rounded-2xl overflow-hidden bg-slate-100"
            style={{ height: "260px" }}
          >
            <LazyImage
              src="/assets/ui/about.png"
              alt="About DiscoverArch"
              wrapperClassName="absolute inset-0 w-full h-full"
              className="w-full h-full object-cover opacity-60 saturate-0 contrast-110"
              skeletonClassName="bg-slate-200"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, transparent 60%)" }} />
            <div className="absolute bottom-5 left-5 flex flex-wrap gap-1.5">
              {["Community-Driven", "Open Access", "Industry-Backed"].map(t => (
                <span key={t} className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-[0.12em] uppercase"
                  style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)", color: "#1d4ed8", border: "1px solid rgba(29,78,216,0.15)" }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Manifesto quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-4 flex flex-col justify-center p-7 rounded-2xl"
            style={{ background: "#02091a" }}
          >
            <div className="text-5xl font-serif opacity-20 text-blue-400 leading-none mb-3 select-none">&ldquo;</div>
            <p className="text-sm text-white/75 leading-relaxed font-light">
              Your portfolio speaks louder than your postcode. Great design has no zip code, and neither does ambition.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <div className="w-4 h-px bg-blue-600" />
              <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-blue-500">DiscoverArch</span>
            </div>
          </motion.div>

          {/* Stat cells */}
          <div className="md:col-span-3 grid grid-rows-3 gap-3">
            {[
              { n: "5K+", l: "Students globally" },
              { n: "18+", l: "Global media partners" },
              { n: "500K+", l: "Social media reach" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.08 * i }}
                className="flex items-center justify-between px-5 rounded-xl border border-slate-100 bg-white"
              >
                <span className="text-xl font-bold text-slate-900">{s.n}</span>
                <span className="text-[10px] text-slate-400 text-right max-w-[90px] leading-tight">{s.l}</span>
              </motion.div>
            ))}
          </div>

          {/* Values strip */}
          <div className="md:col-span-12 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mt-1">
            {[
              { v: "Accessibility", d: "Open to every student, everywhere." },
              { v: "Excellence", d: "World-class standards in every edition." },
              { v: "Innovation", d: "Pushing the frontier of spatial thinking." },
              { v: "Inclusion", d: "Celebrating every voice, every context." },
            ].map((item, i) => (
              <motion.div
                key={item.v}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 * i }}
                className="p-4 sm:p-5 rounded-xl border border-slate-100 bg-slate-50 flex flex-col gap-2 hover:border-blue-100 hover:bg-blue-50/30 transition-colors duration-300"
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#1d4ed8" }} />
                <p className="text-sm font-semibold text-slate-800">{item.v}</p>
                <p className="text-[11px] text-slate-400 leading-relaxed">{item.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION B — WHAT WE DO  (DARK navy)
   Three large horizontal feature blocks — icon left, text right
   alternating on odd rows, each with its own rich content
   ═══════════════════════════════════════════════════════════════ */
const services = [
  {
    idx: "01",
    title: "Global Architecture Competitions",
    sub: "From brief to recognition — on the world stage.",
    body: "DiscoverArch hosts India's one of the most prestigious student architecture competitions, including the landmark Social Hub, Student Project Awards 2025 judged by award-winning practitioners and researchers across the globe. Our open briefs challenge students to design for the real world sustainable housing, adaptive reuse, climate resilience, and community infrastructure then amplify the best work to international audiences.",
    points: ["Open International Brief", "World-Class Jury Panels", "Featured on 18+ Global Platforms", "Cash Prizes & Certificates"],
    href: "/competitions",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="1.4">
        <rect x="8" y="28" width="10" height="28" rx="2" strokeLinecap="round"/>
        <rect x="27" y="16" width="10" height="40" rx="2" strokeLinecap="round"/>
        <rect x="46" y="8" width="10" height="48" rx="2" strokeLinecap="round"/>
        <path d="M8 20 L27 10 L46 4" strokeLinecap="round" strokeDasharray="3 3"/>
      </svg>
    ),
  },
  {
    idx: "02",
    title: "A Thriving Design Community",
    sub: "5,000+ students. One shared obsession.",
    body: "With more than 5,000 architecture students across 250+ colleges in 25 countries, DiscoverArch has built one of the world's most active peer communities for spatial design. Through our SocialHub, members exchange design critiques, collaborate on live briefs, discover internships, and build lasting professional relationships replicating real studio culture.",
    points: ["5K+ Active Members", "250+ Partner Colleges", "Live Portfolio Reviews", "Studio-Culture Peer Critiques"],
    href: "/products",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="1.4">
        <circle cx="32" cy="22" r="10" strokeLinecap="round"/>
        <circle cx="14" cy="36" r="7" strokeLinecap="round"/>
        <circle cx="50" cy="36" r="7" strokeLinecap="round"/>
        <path d="M22 30 Q18 38 14 43" strokeLinecap="round"/>
        <path d="M42 30 Q46 38 50 43" strokeLinecap="round"/>
        <path d="M23 44 Q32 50 41 44" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    idx: "03",
    title: "Curated Learning & Careers",
    sub: "From studio desk to design profession.",
    body: "To help you cross the wide gap between university and the professional world, DiscoverArch delivers the practical training you need. Through live webinars with practicing architects, intensive skill-building workshops, and our curated Toolbox of resources.",
    points: ["Live Architect Webinars", "Skill-Building Workshops", "Curated Resource Toolbox"],
    href: "/career",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="1.4">
        <rect x="10" y="10" width="44" height="44" rx="4" strokeLinecap="round"/>
        <path d="M10 22 L54 22" strokeLinecap="round"/>
        <path d="M22 10 L22 22" strokeLinecap="round"/>
        <path d="M20 34 L30 34" strokeLinecap="round"/>
        <path d="M20 42 L44 42" strokeLinecap="round"/>
        <circle cx="40" cy="34" r="5"/>
        <path d="M44 38 L50 44" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function WhatWeDo() {
  return (
    <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden" style={{ background: "#02091a" }}>
      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
      }} />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)" }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-6 mb-10 md:mb-14 pb-10 md:pb-12 border-b"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div>
            <FadeLine className="mb-4 sm:mb-5"><Label text="What We Do" dark /></FadeLine>
            <SlideWords
              text="Our Ecosystem"
              className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-white leading-[1.15]"
            />
          </div>
          <FadeLine delay={0.2} className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
            Our initiatives at DiscoverArch aim to bridge the gap between emerging designers and the international architecture community.
          </FadeLine>
        </div>

        {/* Feature blocks */}
        <div className="space-y-3">
          {services.map((s, i) => (
            <motion.div
              key={s.idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={s.href}
                className="group flex flex-col md:flex-row items-stretch gap-0 rounded-2xl border overflow-hidden transition-all duration-500 hover:border-blue-500/30"
                style={{
                  borderColor: "rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.025)",
                  backdropFilter: "blur(20px)",
                }}
              >
                {/* Icon panel */}
                <div
                  className="flex-shrink-0 flex items-center justify-center w-full md:w-44 h-36 sm:h-40 md:h-auto transition-colors duration-500 group-hover:bg-blue-900/20"
                  style={{
                    background: i % 2 === 0 ? "rgba(29,78,216,0.06)" : "rgba(255,255,255,0.02)",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div className="w-14 sm:w-16 h-14 sm:h-16 text-blue-500/60 group-hover:text-blue-400 transition-colors duration-500">
                    {s.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 sm:p-7 md:p-8 flex flex-col md:flex-row gap-5 md:gap-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-blue-500">{s.idx}</span>
                      <div className="w-4 h-px bg-blue-800" />
                    </div>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1 group-hover:text-blue-50 transition-colors duration-300">{s.title}</h3>
                    <p className="text-xs text-slate-600 mb-3 font-medium">{s.sub}</p>
                    <p className="text-slate-400 text-sm leading-relaxed font-light">{s.body}</p>
                  </div>

                  {/* Points */}
                  <div className="flex-shrink-0 md:w-48 flex flex-col justify-center gap-2.5 mt-2 md:mt-0">
                    {s.points.map(p => (
                      <div key={p} className="flex items-center gap-2.5">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "#2563eb" }} />
                        <span className="text-[11px] text-slate-500">{p}</span>
                      </div>
                    ))}
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-500 group-hover:gap-2.5 transition-all duration-300">
                      Explore
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION C — MISSION & VALUES  (WHITE)
   Full-width, two-panel: large pull-quote left, text + cards right
   ═══════════════════════════════════════════════════════════════ */
function MissionValues() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section className="relative py-16 sm:py-20 md:py-28 bg-white overflow-hidden">
      {/* Subtle radial on right */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.4) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10">
        <FadeLine className="mb-8 sm:mb-10"><Label text="Mission & Values" /></FadeLine>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-10 items-center">
          {/* Left — image + overlay quote */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative rounded-2xl overflow-hidden"
            style={{ height: "360px", minHeight: "280px" }}
          >
            <motion.div style={{ y: imgY }} className="absolute inset-0 w-full h-[115%] -top-[7.5%]">
              <LazyImage
                src="/assets/ui/vision.png"
                alt="DiscoverArch Vision"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover saturate-0 opacity-70"
                skeletonClassName="bg-slate-200"
              />
            </motion.div>
            {/* Light overlay */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(248,250,252,0.97) 0%, rgba(248,250,252,0.3) 55%, transparent 100%)" }} />

            {/* Big number */}
            <div className="absolute top-6 left-7">
              <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-blue-600">Est.</p>
              <div className="text-6xl font-black text-slate-900 opacity-10 leading-none mt-0.5">2022</div>
            </div>

            {/* Glass quote box at bottom */}
            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl border border-slate-200"
              style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(16px)" }}>
              <p className="text-slate-700 text-sm italic leading-relaxed">
                "Open the doors. Elevate the talent. Repeat."
              </p>
              <div className="mt-2 flex items-center gap-2">
                <div className="w-4 h-px" style={{ background: "#1d4ed8" }} />
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-blue-700">Core Philosophy</span>
              </div>
            </div>
          </motion.div>

          {/* Right — headline + body + value pillars */}
          <div className="lg:col-span-7 space-y-8">
            <SlideWords
              text="We believe great design has no zip code."
              className="text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold tracking-tight text-slate-900 leading-[1.18]"
            />

            <FadeLine delay={0.15} className="space-y-4 text-slate-500 text-sm leading-relaxed">
              <p>Architecture is one of the most consequential disciplines on earth, it shapes how people live, work, gather, and heal. Yet the systems that recognise and cultivate architectural talent remain stubbornly concentrated in elite institutions.</p>
              <p>DiscoverArch exists to dismantle that concentration. We build open platforms where the quality of an idea, not the prestige of its origin, determines its visibility. We mentor students who wouldn&apos;t otherwise get mentored. We publish work that wouldn&apos;t otherwise get published.</p>
            </FadeLine>

            {/* 2×2 value pillars */}
            <FadeLine delay={0.25}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { icon: "◈", title: "Radical Openness", body: "No gatekeeping. No paywalls. No 1-month trials. 100% free portfolios and publications for every student and professional, for a lifetime." },
                  { icon: "◉", title: "Design Excellence", body: "Open briefs and world-class jury panels in every edition." },
                  { icon: "◎", title: "Unfiltered Architectural Vision", body: "Present your most daring work to an elite global jury that is looking for the future of design not just another building." },
                  { icon: "◐", title: "Lasting Community", body: "Relationships that outlast any single competition, a career-long network." },
                ].map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.07 * i }}
                    className="p-4 sm:p-5 rounded-xl border border-slate-100 bg-slate-50 space-y-2 hover:border-blue-100 hover:bg-blue-50/20 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-blue-600 text-base">{p.icon}</span>
                      <p className="text-sm font-semibold text-slate-800">{p.title}</p>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{p.body}</p>
                  </motion.div>
                ))}
              </div>
            </FadeLine>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Main export ─────────────────────────────────────────── */
export default function AboutSectionOne() {
  return (
    <>
      <WhoWeAre />       {/* WHITE  */}
      <WhatWeDo />       {/* DARK   */}
      <MissionValues />  {/* WHITE  */}
      <AboutStats />     {/* DARK   */}

      {/* Media partners — WHITE */}
      <section className="py-12 sm:py-14 border-t border-slate-100 overflow-hidden bg-white">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="flex items-center justify-center gap-2 mb-8 sm:mb-10">
          <p className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.38em]">
            Recognised By Industry Leaders
          </p>
        </motion.div>
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes scrollMarquee {
            0% { transform: translate3d(0%, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
          .marquee-container {
            animation: scrollMarquee 40s linear infinite;
            will-change: transform;
          }
          .marquee-parent:hover .marquee-container {
            animation-play-state: paused;
          }
        ` }} />
        <div className="relative flex overflow-hidden marquee-parent"
          style={{
            maskImage: "linear-gradient(90deg,transparent,black 6%,black 94%,transparent)",
            WebkitMaskImage: "linear-gradient(90deg,transparent,black 6%,black 94%,transparent)",
          }}>
          <div
            className="flex items-center gap-10 sm:gap-14 md:gap-20 w-max marquee-container"
          >
            {[...mediaPartners, ...mediaPartners, ...mediaPartners, ...mediaPartners].map((p, i) => (
              <a
                href={p.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                className="w-16 sm:w-20 md:w-28 flex-shrink-0 opacity-20 hover:opacity-100 grayscale hover:grayscale-0 hover:scale-105 transition-all duration-500 block"
              >
                <Image src={p.src} alt={p.name || ""} width={140} height={70} loading="lazy" className="object-contain" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <AboutTeam />          {/* DARK   */}
      <AboutTestimonials />  {/* DARK   */}
    </>
  );
}
