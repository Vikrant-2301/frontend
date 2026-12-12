"use client";

import Link from "next/link";
import {
  Scale,
  Building,
  Calculator,
  Network,
  LayoutGrid,
  Bot,
  Ruler,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

// ─── animation primitives (mirrors AboutSectionOne) ──────────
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

function SlideWords({ text, className }) {
  return (
    <motion.h1
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

function Label({ text, dark = false }) {
  return (
    <div className="flex items-center gap-2">
      
      <span
        className={`text-[10px] font-bold tracking-[0.26em] uppercase ${
          dark ? "text-blue-400" : "text-blue-700"
        }`}
      >
        {text}
      </span>
      
    </div>
  );
}

// ─── Tool data ───────────────────────────────────────────────
const tools = [
  {
    idx: "01",
    name: "Bubble Diagram",
    description:
      "Create professional adjacency diagrams and bubble charts. Enhanced with Canva-like controls for precise spatial planning.",
    href: "/tools/bubble-diagram",
    icon: <Network className="w-full h-full" />,
    accent: "#ec4899",
    accentBg: "rgba(236,72,153,0.08)",
    points: ["Drag & drop nodes", "Adjacency relationships", "Export to PNG"],
  },
  {
    idx: "02",
    name: "Space Planner",
    description:
      "Interactive adjacency matrix and space planning tool with live area analysis — from brief to zoning diagram.",
    href: "/tools/space-planner",
    icon: <LayoutGrid className="w-full h-full" />,
    accent: "#6366f1",
    accentBg: "rgba(99,102,241,0.08)",
    points: ["Matrix-based planning", "Live area totals", "Program analysis"],
  },
  {
    idx: "03",
    name: "Scale Converter",
    description:
      "Instantly convert measurements between architectural scales. Supports metric, imperial and all standard drawing scales.",
    href: "/tools/scale-converter",
    icon: <Scale className="w-full h-full" />,
    accent: "#3b82f6",
    accentBg: "rgba(59,130,246,0.08)",
    points: ["All standard scales", "Metric & imperial", "Print-ready output"],
  },
  {
    idx: "04",
    name: "FAR Calculator",
    description:
      "Calculate Floor Area Ratio from plot and built-up areas. Instant compliance checks against standard FSI norms.",
    href: "/tools/far-calculator",
    icon: <Building className="w-full h-full" />,
    accent: "#8b5cf6",
    accentBg: "rgba(139,92,246,0.08)",
    points: ["Plot area input", "FSI compliance", "Multi-floor support"],
  },
  {
    idx: "05",
    name: "Salary Calculator",
    description:
      "Data-driven salary prediction for architects. Understand your market value based on experience, location, and specialisation.",
    href: "/tools/salary-calculator",
    icon: <Calculator className="w-full h-full" />,
    accent: "#f59e0b",
    accentBg: "rgba(245,158,11,0.08)",
    points: ["Experience weighting", "City comparison", "Specialisation factor"],
  },
  {
    idx: "06",
    name: "AI Text Checker",
    description:
      "Detect AI-generated content with detailed heuristic analysis — useful for submissions, reports and portfolio writing.",
    href: "/tools/ai-detector",
    icon: <Bot className="w-full h-full" />,
    accent: "#10b981",
    accentBg: "rgba(16,185,129,0.08)",
    points: ["Heuristic analysis", "Score breakdown", "Instant results"],
  },
  {
    idx: "07",
    name: "Stair Calculator",
    description:
      "Compute ergonomic riser, tread, and flight dimensions compliant with architectural building codes.",
    href: "/tools/stair-calculator",
    icon: <Ruler className="w-full h-full" />,
    accent: "#06b6d4",
    accentBg: "rgba(6,182,212,0.08)",
    points: ["Riser & tread ratio", "Code compliance", "Total run & steps"],
  },
];

// ─── Tool Card ───────────────────────────────────────────────
const ToolCard = ({ tool, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
  >
    <Link
      href={tool.href}
      className="group flex flex-col md:flex-row items-stretch gap-0 rounded-2xl border overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-slate-200/60"
      style={{ borderColor: "#f1f5f9", background: "white" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = tool.accent + "55";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#f1f5f9";
      }}
    >
      {/* Icon Panel */}
      <div
        className="flex-shrink-0 flex items-center justify-center w-full md:w-44 h-36 md:h-auto transition-colors duration-500 relative overflow-hidden"
        style={{ background: tool.accentBg, borderRight: "1px solid #f1f5f9" }}
      >
        {/* Subtle radial glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${tool.accent}22 0%, transparent 70%)`,
          }}
        />
        <div
          className="w-14 h-14 transition-colors duration-500 relative z-10 group-hover:scale-110 transition-transform"
          style={{ color: tool.accent + "bb" }}
        >
          {tool.icon}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-7 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10">
        <div className="flex-1">
          {/* Index + name */}
          <div className="flex items-center gap-2.5 mb-3">
            <span
              className="text-[9px] font-bold tracking-[0.22em] uppercase"
              style={{ color: tool.accent }}
            >
              {tool.idx}
            </span>
            <div className="w-4 h-px" style={{ background: tool.accent + "44" }} />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
            {tool.name}
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed font-light">{tool.description}</p>
        </div>

        {/* Points + CTA */}
        <div className="flex-shrink-0 md:w-48 flex flex-col justify-center gap-2.5">
          {tool.points.map((p) => (
            <div key={p} className="flex items-center gap-2.5">
              <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: tool.accent }} />
              <span className="text-[11px] text-slate-500">{p}</span>
            </div>
          ))}
          <div
            className="mt-3 flex items-center gap-1.5 text-xs font-semibold group-hover:gap-2.5 transition-all duration-300"
            style={{ color: tool.accent }}
          >
            Open Tool
            <ArrowRight size={12} />
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

// ─── Page ────────────────────────────────────────────────────
const ToolsPage = () => {
  return (
    <div className="min-h-screen font-sans" style={{ background: "#FAFBFC" }}>

      {/* ═══ CINEMATIC HERO ═══════════════════════════════════ */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pb-28" style={{ background: "#02091a" }}>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Blue radial glow */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
          style={{
            background: "radial-gradient(circle,rgba(29,78,216,0.2) 0%,transparent 65%)",
            transform: "translate(20%,-20%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
          style={{
            background: "radial-gradient(circle,rgba(59,130,246,0.08) 0%,transparent 70%)",
            transform: "translate(-20%,20%)",
          }}
        />
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)" }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end">
            {/* Left */}
            <div>
              <FadeLine className="mb-6">
                <Label text="Architect's Toolkit" dark />
              </FadeLine>
              <SlideWords
                text="Tools Built for the Design Process"
                className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold tracking-tight text-white leading-[1.1]"
              />
            </div>
            {/* Right */}
            <FadeLine delay={0.2} className="text-slate-400 text-base leading-relaxed font-light lg:pt-8">
              A suite of essential calculators, diagram generators, and analysis tools — purpose-built to streamline your architectural design workflow from brief to presentation.
            </FadeLine>
          </div>

          {/* Stats strip */}
          <FadeLine delay={0.35} className="mt-16 grid grid-cols-3 gap-4 max-w-lg">
            {[
              { n: `${tools.length}+`, l: "Free Tools" },
              { n: "100%", l: "No sign-up" },
              { n: "∞", l: "Uses" },
            ].map((s) => (
              <div
                key={s.l}
                className="flex flex-col items-center text-center py-4 px-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <span className="text-2xl font-black text-white mb-1">{s.n}</span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-bold">{s.l}</span>
              </div>
            ))}
          </FadeLine>
        </div>
      </section>

      {/* ═══ TOOLS GRID ═══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-20 pb-28">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-14">
          <div className="flex items-center gap-3">
            <div className="w-1 h-6 rounded-full bg-blue-600" />
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">All Tools</h2>
          </div>
          <div className="h-px flex-1 bg-slate-100" />
          <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400 font-bold">
            {tools.length} Available
          </span>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          {tools.map((tool, index) => (
            <ToolCard key={tool.name} tool={tool} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeLine delay={0.2} className="mt-20 text-center">
          <div
            className="relative inline-block max-w-2xl w-full rounded-3xl p-10 overflow-hidden"
            style={{ background: "#02091a" }}
          >
            <div
              className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
              style={{
                background: "radial-gradient(circle,rgba(29,78,216,0.25) 0%,transparent 70%)",
                transform: "translate(30%,-30%)",
              }}
            />
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.6),transparent)" }}
            />
            <div className="relative z-10">
              <div className="mb-4 flex justify-center">
                <Label text="More Coming Soon" dark />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Suggest a Tool
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light max-w-md mx-auto">
                Is there a calculator or design tool you wish existed? We build for the architecture community — tell us what you need.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all duration-300"
                style={{ background: "#1d4ed8" }}
              >
                Share Your Idea <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </FadeLine>
      </section>
    </div>
  );
};

export default ToolsPage;
