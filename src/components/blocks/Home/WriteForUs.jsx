"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  PenLine,
  Send,
  BookOpen,
  LayoutGrid,
  Star,
  Globe,
  FileText,
  ImageIcon,
  Layers,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

/* --- Shared animation helpers --- */
function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Label({ text, dark = false }) {
  return (
    <span className={`text-[10px] font-bold tracking-[0.26em] uppercase ${dark ? "text-blue-400" : "text-blue-700"}`}>
      {text}
    </span>
  );
}

const steps = [
  {
    num: "01",
    icon: <PenLine size={20} />,
    title: "Write Your Draft",
    body: "Write about architecture, design process, studios, projects, student life, tech, or anything that resonates with the community.",
  },
  {
    num: "02",
    icon: <Send size={20} />,
    title: "Email Us Your Draft",
    body: "Send your article draft, author bio, and any images to our editorial team. We will get back to you within a week.",
  },
  {
    num: "03",
    icon: <BookOpen size={20} />,
    title: "Get Published",
    body: "After a light editorial review, your article goes live on DiscoverArch and gets shared across our 500K+ social media reach.",
  },
];

const topics = [
  "Architecture Projects",
  "Design Processes",
  "Student Life",
  "Studio Culture",
  "Sustainable Design",
  "Urban Planning",
  "Digital Tools & BIM",
  "Career & Internships",
  "Competitions & Briefs",
  "Research & Thesis",
];

export function WriteForUs() {
  return (
    <section data-nosnippet className="relative py-16 sm:py-20 md:py-28 overflow-hidden" style={{ background: "#02091a" }}>
      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "72px 72px" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)" }} />
      {/* Accent glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(29,78,216,0.08) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 md:mb-14 pb-10 md:pb-12 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div>
            <FadeUp className="mb-4"><Label text="Community Publishing" dark /></FadeUp>
            <motion.h2
              className="text-[clamp(1.6rem,4.5vw,3rem)] font-bold tracking-tight text-white leading-[1.15]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Share your voice with<br />the architecture world.
            </motion.h2>
          </div>
          <FadeUp delay={0.2} className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
            Our community journal invites students, emerging architects, and design thinkers to publish their writings on DiscoverArch and reach a global community.
          </FadeUp>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          {/* Left — Steps */}
          <div className="space-y-3 sm:space-y-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group flex gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl border transition-all duration-500 hover:border-blue-500/30"
                style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.025)", backdropFilter: "blur(20px)" }}
              >
                <div className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-blue-400 group-hover:text-blue-300 transition-colors duration-300" style={{ background: "rgba(29,78,216,0.12)" }}>
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-blue-500">{s.num}</span>
                    <div className="w-3 h-px bg-blue-800" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5 group-hover:text-blue-50 transition-colors">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed font-light">{s.body}</p>
                </div>
              </motion.div>
            ))}

            {/* Email CTA */}
            <FadeUp delay={0.35}>
              <a
                href="mailto:contact.discoverarch@gmail.com?subject=Blog%20Submission%20-%20DiscoverArch&body=Hi%20DiscoverArch%20Team%2C%0A%0AI%20would%20like%20to%20submit%20a%20blog%20article.%0A%0ATitle%3A%0ACategory%3A%0A%0A(Attach%20your%20draft%20here)"
                className="group flex items-center gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-500 hover:border-blue-500/40 cursor-pointer"
                style={{ borderColor: "rgba(29,78,216,0.25)", background: "rgba(29,78,216,0.07)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-blue-400 flex-shrink-0" style={{ background: "rgba(29,78,216,0.18)" }}>
                  <Send size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white mb-0.5">Submit Your Draft</p>
                  <p className="text-[11px] text-blue-400 font-semibold truncate">contact.discoverarch@gmail.com</p>
                </div>
                <ArrowUpRight size={16} className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0" />
              </a>
            </FadeUp>
          </div>

          {/* Right — Topics + Benefits */}
          <div className="space-y-4 sm:space-y-5">
            <FadeUp delay={0.1}>
              <div className="p-5 sm:p-6 rounded-2xl border" style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.025)" }}>
                <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-slate-500 mb-4">Topics We Love</p>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <span key={t} className="px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-wide text-slate-400 border transition-colors hover:border-blue-500/30 hover:text-slate-300" style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)" }}>{t}</span>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="p-5 sm:p-6 rounded-2xl border" style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.025)" }}>
                <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-slate-500 mb-4">Why Write for DiscoverArch?</p>
                <div className="space-y-3">
                  {[
                    { icon: <Star size={13} />, t: "100% Free Forever", s: "No paywalls or premium tiers. Free for a lifetime." },
                    { icon: <Globe size={13} />, t: "500K+ social media reach", s: "Your article amplified across all platforms" },
                    { icon: <CheckCircle2 size={13} />, t: "Build your credibility", s: "Establish yourself as a thought leader in the field" },
                    { icon: <Globe size={13} />, t: "Global audience", s: "Reach students & professionals across 25+ countries" },
                    { icon: <BookOpen size={13} />, t: "Editorial support", s: "Light editing to help your work shine" },
                  ].map((b, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-blue-500 mt-0.5" style={{ background: "rgba(29,78,216,0.12)" }}>{b.icon}</div>
                      <div>
                        <p className="text-xs font-semibold text-white leading-tight">{b.t}</p>
                        <p className="text-[11px] text-slate-500 leading-relaxed">{b.s}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="flex items-center gap-4 px-4 sm:px-5 py-3.5 rounded-xl border" style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
                <FileText size={15} className="text-slate-600 flex-shrink-0" />
                <p className="text-[11px] text-slate-500 leading-relaxed">Articles should be 500–2000 words. Include a short bio and high-quality images where possible.</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION — PORTFOLIO FEATURE  (WHITE background)
   ============================================================ */
const portfolioFeatures = [
  {
    icon: <ImageIcon size={18} />,
    title: "1. Create Your Account",
    desc: "Sign up for free and set up your professional architect profile in minutes.",
  },
  {
    icon: <Layers size={18} />,
    title: "2. Build Visual Portfolio",
    desc: "Upload and organize your architecture projects with images, drawings, and categorized tags.",
  },
  {
    icon: <Globe size={18} />,
    title: "3. Share & Get Discovered",
    desc: "Get a clean, shareable profile URL you can attach to applications, resumes, and competition entries.",
  },
  {
    icon: <Star size={18} />,
    title: "4. Get Featured",
    desc: "Exceptional portfolios get featured on our platform and shared across our global network.",
  },
];

export function PortfolioFeatureSection() {
  return (
    <section className="relative py-16 sm:py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(219,234,254,0.45) 0%, transparent 70%)" }} />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(219,234,254,0.25) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center mb-10 md:mb-14">
          <div>
            <FadeUp className="mb-4 sm:mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-200 bg-blue-50">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                <Label text="New Feature — Completely Free For Lifetime" />
              </div>
            </FadeUp>
            <motion.h2
              className="text-[clamp(1.6rem,4vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Your work deserves<br />a world-class portfolio.
            </motion.h2>
          </div>
          <FadeUp delay={0.15} className="space-y-3 text-slate-500 text-sm leading-relaxed">
            <p>DiscoverArch Portfolios give you a dedicated professional space to showcase your architecture projects — structured, searchable, and built to impress studios, juries, and collaborators worldwide.</p>
            <p className="font-semibold text-slate-700">Start building your portfolio today — completely free for lifetime.</p>
          </FadeUp>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {portfolioFeatures.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.07 * i, ease: [0.22, 1, 0.36, 1] }}
              className="group p-5 sm:p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:border-blue-200 hover:bg-blue-50/40 transition-all duration-300 flex flex-col gap-3 sm:gap-4"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 group-hover:text-blue-700 transition-colors" style={{ background: "rgba(29,78,216,0.08)" }}>
                {f.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800 mb-1.5 group-hover:text-blue-900 transition-colors">{f.title}</p>
                <p className="text-[11px] text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <FadeUp delay={0.3}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 p-5 sm:p-6 rounded-2xl border border-slate-100" style={{ background: "linear-gradient(135deg, rgba(248,250,252,1) 0%, rgba(239,246,255,0.8) 100%)" }}>
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5 sm:mt-0" style={{ background: "rgba(29,78,216,0.1)" }}>
                <LayoutGrid size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">DiscoverArch Portfolio Builder</p>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">While other organizations profit from students, we exist to serve them. Build and host your professional architecture portfolio for free, forever.</p>
              </div>
            </div>
            <Link
              href="/auth/signup"
              className="group flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 w-full sm:w-auto justify-center"
              style={{ background: "#1d4ed8" }}
            >
              Build Your Portfolio Now
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
