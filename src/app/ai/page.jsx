// src/app/ai/page.jsx
"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  Brain, FileSearch, Users, ArrowRight, Sparkles, BarChart3, Cpu,
  Trophy, Shield, Eye, RefreshCw, Lock, Globe, BookOpen,
  FlaskConical, Star, Activity, CheckCircle2,
} from "lucide-react";
import SoftAurora from "../../components/SoftAurora";

/* ─── Animation helpers (same as About section) ───────────────────────────── */
function SlideWords({ text, className, delay = 0 }) {
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
            }}
          >{w}</motion.span>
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
    >{children}</motion.div>
  );
}

function Label({ text, dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`text-[10px] font-bold tracking-[0.26em] uppercase ${dark ? "text-violet-400" : "text-violet-600"}`}>{text}</span>
    </div>
  );
}

/* ─── Animated Counter ─────────────────────────────────────────────────────── */
function AnimatedCounter({ to, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = 16;
    const increment = to / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ─── Grid Pattern (same as about/jury pages) ──────────────────────────────── */
const GridPattern = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 h-full w-full fill-gray-400/20 stroke-gray-400/20 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
  >
    <defs>
      <pattern id="ai-grid" width="80" height="80" patternUnits="userSpaceOnUse" x="100%" y="-1" patternTransform="translate(0 -1)">
        <path d="M.5 80V.5H80" fill="none" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" strokeWidth={0} fill="url(#ai-grid)" />
  </svg>
);

/* ══════════════════════════════════════════════════════════════════
   HERO — Dark navy with SoftAurora background
   ══════════════════════════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: "#02091a" }}>
      {/* SoftAurora canvas */}
      <div className="absolute inset-0 z-0 opacity-60">
        <SoftAurora
          color1="#3730a3"
          color2="#020614"
          speed={0.35}
          brightness={1.2}
          noiseAmplitude={0.9}
          bandHeight={0.55}
          bandSpread={1.3}
          noiseFrequency={2.0}
          enableMouseInteraction={true}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.025]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
      }} />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px z-10"
        style={{ background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.6),transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <FadeLine className="mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.22em] uppercase border"
              style={{ background: "rgba(139,92,246,0.12)", borderColor: "rgba(139,92,246,0.25)", color: "#a78bfa" }}>
              <Sparkles className="w-3 h-3" />
              Powered by DiscoverArch Intelligence
            </span>
          </FadeLine>

          {/* Headline */}
          <SlideWords
            text="DiscoverArch AI"
            className="text-[clamp(2.8rem,8vw,6rem)] font-bold tracking-tight text-white leading-[1.05] mb-6"
          />

          <FadeLine delay={0.3} className="max-w-2xl">
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-light">
              An architecture-native intelligence that shortlists competition entries
              with the precision of a seasoned reviewer — trained on real submissions,
              design theory, and architectural excellence.
            </p>
          </FadeLine>

          <FadeLine delay={0.45} className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/competitions"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
              style={{ background: "#6d28d9" }}
            >
              Browse Competitions <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
              style={{ color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)" }}
            >
              How It Works
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </a>
          </FadeLine>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 z-10"
        style={{ background: "linear-gradient(to bottom, transparent, #02091a)" }} />
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   STATS — Dark navy (same as AboutStats)
   ══════════════════════════════════════════════════════════════════ */
function StatsSection() {
  const stats = [
    { value: 12400, suffix: "+", label: "Submissions Analyzed", sub: "Across all competitions" },
    { value: 96, suffix: "%", label: "Reviewer Agreement", sub: "Human–AI alignment rate" },
    { value: 8, suffix: "", label: "Competitions Powered", sub: "And growing each cycle" },
    { value: 340, suffix: "ms", label: "Avg. Evaluation Time", sub: "Per design entry" },
  ];

  return (
    <section className="relative py-16 md:py-20 overflow-hidden" style={{ background: "#02091a" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(109,40,217,0.5),transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.04),transparent)" }} />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[160px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(109,40,217,0.09) 0%, transparent 70%)", filter: "blur(30px)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl overflow-hidden border"
          style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
          {stats.map(({ value, suffix, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col items-center text-center px-6 py-10 md:py-14 hover:bg-white/[0.025] transition-colors duration-500"
              style={i < stats.length - 1 ? { borderRight: "1px solid rgba(255,255,255,0.05)" } : {}}
            >
              <div className="w-5 h-[2px] rounded-full mb-7 group-hover:w-10 transition-all duration-500"
                style={{ background: "linear-gradient(90deg,#6d28d9,#8b5cf6)" }} />
              <div className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-none tabular-nums">
                <AnimatedCounter to={value} suffix={suffix} />
              </div>
              <p className="mt-3 text-xs font-semibold text-white/60 tracking-wide uppercase">{label}</p>
              <p className="mt-1 text-[10px] text-slate-700 tracking-wide">{sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   WHAT IT DOES — WHITE, editorial bento layout
   ══════════════════════════════════════════════════════════════════ */
function WhatItDoes() {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(237,233,254,0.5) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <FadeLine className="mb-8"><Label text="What DiscoverArch AI Does" /></FadeLine>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start pb-14 border-b border-slate-100">
          <SlideWords
            text="Architecture-native intelligence built for precision, fairness, and transparency."
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <div className="space-y-5">
            <FadeLine delay={0.15} className="text-slate-500 text-sm md:text-base leading-relaxed">
              DiscoverArch AI is not a generic model fine-tuned on architecture prompts. It was built from the ground up
              on a proprietary corpus of 12,000+ real competition submissions, expert jury deliberations, and
              peer-reviewed architectural literature.
            </FadeLine>
            <FadeLine delay={0.25} className="text-slate-400 text-sm leading-relaxed">
              The result is a system that thinks the way a seasoned reviewer thinks — scoring entries across six
              architectural dimensions to generate a bias-free, explainable shortlist in milliseconds.
            </FadeLine>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-6">
          {/* Dark quote cell */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="md:col-span-5 flex flex-col justify-center p-7 rounded-2xl"
            style={{ background: "#02091a" }}
          >
            <div className="text-5xl font-serif opacity-20 text-violet-400 leading-none mb-3 select-none">&ldquo;</div>
            <p className="text-sm text-white/75 leading-relaxed font-light">
              Your design work deserves a reviewer that sees technical precision, spatial creativity, and
              conceptual depth — not just surface aesthetics.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <div className="w-4 h-px bg-violet-600" />
              <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-violet-500">DiscoverArch AI</span>
            </div>
          </motion.div>

          {/* Criteria cells */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: "Originality", value: "92", color: "#7c3aed" },
              { label: "Technical Execution", value: "87", color: "#6366f1" },
              { label: "Sustainability", value: "78", color: "#059669" },
              { label: "Presentation", value: "95", color: "#d97706" },
              { label: "Brief Adherence", value: "98", color: "#dc2626" },
              { label: "Spatial Creativity", value: "83", color: "#0284c7" },
            ].map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 * i }}
                className="flex flex-col gap-2 p-4 rounded-xl border border-slate-100 bg-slate-50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-600">{c.label}</span>
                  <span className="text-xs font-bold" style={{ color: c.color }}>{c.value}%</span>
                </div>
                <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: c.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${c.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0, delay: 0.1 * i + 0.3, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Value pillars */}
          <div className="md:col-span-12 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1">
            {[
              { v: "Bias-Free", d: "Anonymized entries evaluated purely on design merit." },
              { v: "Explainable", d: "Every shortlist includes a detailed AI reasoning report." },
              { v: "Architecture-Native", d: "Trained exclusively on architectural submissions and theory." },
              { v: "Continuously Learning", d: "Jury feedback improves the model with every competition cycle." },
            ].map((item, i) => (
              <motion.div
                key={item.v}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 * i }}
                className="p-5 rounded-xl border border-slate-100 bg-slate-50 flex flex-col gap-2"
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#6d28d9" }} />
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

/* ══════════════════════════════════════════════════════════════════
   HOW IT WORKS — DARK, horizontal feature blocks (same as WhatWeDo)
   ══════════════════════════════════════════════════════════════════ */
const pipeline = [
  {
    idx: "01",
    title: "Submission Ingestion",
    sub: "Every format. Every medium. Structured for analysis.",
    body: "All competition entries — design boards, 3D renders, technical drawings, written manifestos, and site analyses — are ingested into the system in a standardised format. The AI strips identifying information and structures each submission for multi-dimensional scoring.",
    points: ["Design Boards & Renders", "Written Proposals", "Site & Context Analysis", "Anonymised for Fairness"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="1.4">
        <rect x="10" y="8" width="44" height="48" rx="3" strokeLinecap="round"/>
        <path d="M20 22 L44 22M20 30 L44 30M20 38 L36 38" strokeLinecap="round"/>
        <circle cx="48" cy="48" r="8" fill="none" strokeLinecap="round"/>
        <path d="M44 48 L48 52 L54 44" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    idx: "02",
    title: "AI Shortlisting Engine",
    sub: "Six architectural dimensions. One precision score.",
    body: "The model evaluates each entry across six architectural criteria — originality, technical execution, sustainability, presentation quality, brief adherence, and spatial creativity. A weighted composite score determines shortlist eligibility, with reasoning logs generated automatically.",
    points: ["6-Dimension Scoring Matrix", "Composite Ranking Algorithm", "Auto-Generated Reasoning Logs", "Reviewer Calibration Feedback"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="1.4">
        <circle cx="32" cy="32" r="20" strokeLinecap="round"/>
        <circle cx="32" cy="32" r="10" strokeLinecap="round"/>
        <path d="M32 12 L32 22M32 42 L32 52M12 32 L22 32M42 32 L52 32" strokeLinecap="round"/>
        <circle cx="32" cy="32" r="3" fill="currentColor" strokeWidth="0"/>
      </svg>
    ),
  },
  {
    idx: "03",
    title: "Independent Jury Review",
    sub: "Human judgment. Uninfluenced. Final.",
    body: "Shortlisted entries pass directly to DiscoverArch's expert jury panel of practicing architects, academics, and design researchers. AI scores are never disclosed to jurors — the panel deliberates independently, ensuring that human creative judgment remains sovereign at the decisive stage.",
    points: ["Expert Jury Panel", "AI Scores Withheld", "Independent Deliberation", "Unbiased Final Decision"],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="1.4">
        <circle cx="22" cy="22" r="9" strokeLinecap="round"/>
        <circle cx="42" cy="22" r="9" strokeLinecap="round"/>
        <path d="M10 52 Q10 38 22 38 Q32 38 32 38 Q32 38 42 38 Q54 38 54 52" strokeLinecap="round"/>
        <path d="M28 46 L32 50 L40 40" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#02091a" }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
      }} />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(109,40,217,0.5),transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-12 border-b"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div>
            <FadeLine className="mb-5"><Label text="The Pipeline" dark /></FadeLine>
            <SlideWords
              text="How It Works"
              className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-white leading-[1.15]"
            />
          </div>
          <FadeLine delay={0.2} className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
            A transparent, three-stage process combining AI precision with independent human creative judgment.
          </FadeLine>
        </div>

        {/* Feature blocks */}
        <div className="space-y-3">
          {pipeline.map((s, i) => (
            <motion.div
              key={s.idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="group flex flex-col md:flex-row items-stretch gap-0 rounded-2xl border overflow-hidden transition-all duration-500 hover:border-violet-500/30"
                style={{
                  borderColor: "rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.025)",
                  backdropFilter: "blur(20px)",
                }}
              >
                {/* Icon panel */}
                <div
                  className="flex-shrink-0 flex items-center justify-center w-full md:w-48 h-36 md:h-auto transition-colors duration-500 group-hover:bg-violet-900/20"
                  style={{
                    background: i % 2 === 0 ? "rgba(109,40,217,0.07)" : "rgba(255,255,255,0.02)",
                    borderRight: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div className="w-14 h-14 text-violet-500/60 group-hover:text-violet-400 transition-colors duration-500">
                    {s.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-7 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-violet-500">{s.idx}</span>
                      <div className="w-4 h-px bg-violet-900" />
                    </div>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1 group-hover:text-violet-50 transition-colors duration-300">{s.title}</h3>
                    <p className="text-xs text-slate-600 mb-4 font-medium">{s.sub}</p>
                    <p className="text-slate-400 text-sm leading-relaxed font-light">{s.body}</p>
                  </div>

                  {/* Points */}
                  <div className="flex-shrink-0 md:w-52 flex flex-col justify-center gap-2.5">
                    {s.points.map(p => (
                      <div key={p} className="flex items-center gap-2.5">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "#6d28d9" }} />
                        <span className="text-[11px] text-slate-500">{p}</span>
                      </div>
                    ))}
                    <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-violet-500 group-hover:gap-2.5 transition-all duration-300">
                      Learn more
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Privacy note */}
        <FadeLine delay={0.2} className="mt-8">
          <div className="flex items-start gap-4 p-6 rounded-xl border"
            style={{ background: "rgba(251,191,36,0.05)", borderColor: "rgba(251,191,36,0.15)" }}>
            <Shield className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-200/70 leading-relaxed font-light">
              <span className="font-semibold text-amber-400">Privacy by Design:</span> AI shortlisting scores are <span className="font-semibold">never disclosed</span> to the jury panel.
              Jurors deliberate independently, ensuring unbiased human judgment at the decisive stage.
            </p>
          </div>
        </FadeLine>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   TRAINING DATA — WHITE, editorial two-column
   ══════════════════════════════════════════════════════════════════ */
function TrainingData() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const sources = [
    { icon: BookOpen, color: "#7c3aed", label: "12,000+ Past Submissions", sub: "From DiscoverArch competitions", body: "Real student entries across categories including housing, adaptive reuse, and urban design — scored, annotated, and curated by our team." },
    { icon: FlaskConical, color: "#6366f1", label: "Architectural Literature", sub: "Academic & professional journals", body: "Peer-reviewed papers, architectural theory texts, and professional critique — forming the intellectual backbone of the model." },
    { icon: Star, color: "#d97706", label: "Expert Jury Feedback", sub: "Real deliberations, not synthetic data", body: "Written jury notes and scoring rationale from 40+ practicing architects and educators, providing human-calibrated signal." },
    { icon: Activity, color: "#059669", label: "Continuously Updated", sub: "Every competition improves the model", body: "Post-cycle retraining incorporates new jury feedback, keeping the model aligned with evolving architectural standards." },
  ];

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(237,233,254,0.35) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <FadeLine className="mb-10"><Label text="Training Intelligence" /></FadeLine>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left image panel */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative rounded-2xl overflow-hidden"
            style={{ height: "440px" }}
          >
            <motion.div style={{ y: imgY }} className="absolute inset-0 w-full h-[115%] -top-[7.5%]">
              <div className="w-full h-full" style={{ background: "#02091a" }}>
                <SoftAurora color1="#4c1d95" color2="#020610" speed={0.5} brightness={1.3} />
              </div>
            </motion.div>
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(2,9,26,0.97) 0%, rgba(2,9,26,0.3) 55%, transparent 100%)" }} />

            <div className="absolute top-6 left-7">
              <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-violet-400">Built on</p>
              <div className="text-5xl font-black text-white opacity-10 leading-none mt-0.5">DATA</div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl border border-white/10"
              style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(16px)" }}>
              <p className="text-white/75 text-sm italic leading-relaxed font-light">
                "Unlike generic AI, DiscoverArch AI is trained exclusively on data relevant to architecture — and nothing else."
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-4 h-px" style={{ background: "#6d28d9" }} />
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-violet-400">Training Philosophy</span>
              </div>
            </div>
          </motion.div>

          {/* Right — headline + source cards */}
          <div className="lg:col-span-8 space-y-8">
            <SlideWords
              text="Built on Architectural Knowledge. Not Generic Data."
              className="text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold tracking-tight text-slate-900 leading-[1.18]"
            />

            <FadeLine delay={0.15} className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl">
              Unlike general-purpose language models applied to architecture as an afterthought, DiscoverArch AI was
              conceived, trained, and validated exclusively within the domain of architectural design education.
            </FadeLine>

            <FadeLine delay={0.25}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sources.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.07 * i }}
                    className="p-5 rounded-xl border border-slate-100 bg-slate-50 space-y-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <item.icon className="w-4 h-4 flex-shrink-0" style={{ color: item.color }} />
                      <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-wide" style={{ color: item.color }}>{item.sub}</p>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.body}</p>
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

/* ══════════════════════════════════════════════════════════════════
   WHY TRUST IT — DARK, feature list
   ══════════════════════════════════════════════════════════════════ */
function WhyTrustIt() {
  const features = [
    { icon: Brain, color: "#8b5cf6", title: "Architecture-Native AI", desc: "Trained exclusively on architectural submissions, jury notes, and academic literature — not fine-tuned GPT applied to architecture as a side use-case.", point: "Domain-specific from day one" },
    { icon: Shield, color: "#6366f1", title: "Bias-Free Evaluation", desc: "All submissions are anonymised before scoring. Evaluations are grounded in design merit alone — not institutional name, location, or presenter identity.", point: "Anonymised by default" },
    { icon: Eye, color: "#10b981", title: "Explainable Shortlisting", desc: "Every shortlist decision comes with a detailed AI reasoning report covering all six criteria. No black box. Full transparency.", point: "Decision reports included" },
    { icon: RefreshCw, color: "#d97706", title: "Continuously Learning", desc: "Each competition cycle, jury feedback is re-integrated into the model as training signal. The AI improves with every edition.", point: "Post-cycle retraining" },
    { icon: Lock, color: "#ef4444", title: "Secure & Confidential", desc: "All submissions remain fully confidential. The AI never shares, repurposes, or trains on your design work without explicit consent.", point: "Zero data exposure" },
    { icon: Globe, color: "#0ea5e9", title: "Global Benchmarking", desc: "Scored against an international corpus spanning 25 countries and 12,000+ entries — giving your work a truly global reference point.", point: "25+ country corpus" },
  ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#02091a" }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
      }} />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(109,40,217,0.5),transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-12 border-b"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div>
            <FadeLine className="mb-5"><Label text="Why Trust It" dark /></FadeLine>
            <SlideWords
              text="Built for Fairness & Transparency"
              className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-white leading-[1.15]"
            />
          </div>
          <FadeLine delay={0.2} className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
            Six guarantees that make DiscoverArch AI a reviewer you can submit to with confidence.
          </FadeLine>
        </div>

        <div className="space-y-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 px-6 py-6 rounded-2xl border transition-all duration-500 hover:border-white/15 cursor-default"
                style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.025)" }}
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                  <f.icon className="w-5 h-5" style={{ color: f.color }} />
                </div>

                {/* Title + desc */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white mb-1 group-hover:text-white transition-colors">{f.title}</p>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">{f.desc}</p>
                </div>

                {/* Right tag */}
                <div className="flex-shrink-0 hidden lg:flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase"
                  style={{ color: f.color }}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {f.point}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CTA — White with editorial style
   ══════════════════════════════════════════════════════════════════ */
function CTASection() {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(237,233,254,0.5) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-slate-100 pb-14">
          <div className="lg:col-span-7">
            <FadeLine className="mb-8"><Label text="Get Started" /></FadeLine>
            <SlideWords
              text="Submit your work to be evaluated by the world's first architecture-native AI."
              className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed">
              Enter an active DiscoverArch competition and let the AI evaluate your architectural vision
              against an international corpus of the world's best emerging designers.
            </FadeLine>
            <FadeLine delay={0.3}>
              <Link
                href="/competitions"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
                style={{ background: "#6d28d9" }}
              >
                View Active Competitions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeLine>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
          {[
            { n: "12K+", l: "Submissions scored" },
            { n: "96%", l: "Accuracy rate" },
            { n: "340ms", l: "Per evaluation" },
            { n: "6", l: "Scoring dimensions" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 * i }}
              className="flex items-center justify-between px-5 py-4 rounded-xl border border-slate-100 bg-white"
            >
              <span className="text-xl font-bold text-slate-900">{s.n}</span>
              <span className="text-[10px] text-slate-400 text-right max-w-[80px] leading-tight">{s.l}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Main export ─────────────────────────────────────────────────────────── */
export default function AIPage() {
  return (
    <main className="font-sans">
      <HeroSection />     {/* DARK + SoftAurora */}
      <StatsSection />    {/* DARK navy */}
      <WhatItDoes />      {/* WHITE */}
      <HowItWorks />      {/* DARK navy */}
      <TrainingData />    {/* WHITE */}
      <WhyTrustIt />      {/* DARK navy */}
      <CTASection />      {/* WHITE */}
    </main>
  );
}
