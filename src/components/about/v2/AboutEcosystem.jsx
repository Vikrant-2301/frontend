"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Trophy, Users, Layers, BookOpen } from "lucide-react";

const PILLARS = [
  {
    idx: "01",
    tag: "Competitions",
    title: "Global Architecture Challenges",
    description:
      "Landmark open briefs like The Social Hub & Student Project Awards, judged by world-renowned practitioners with cash prizes and international features.",
    highlights: ["Open International Briefs", "Global Jury Panels", "₹ Prize Pools & Certificates"],
    href: "/competitions",
    icon: Trophy,
    span: "lg:col-span-7",
  },
  {
    idx: "02",
    tag: "Community",
    title: "5,000+ Peer Creators",
    description:
      "An active studio-culture network spanning 250+ colleges across 25+ countries—critiques, collaborations, and real mentorship.",
    highlights: ["250+ Partner Colleges", "Peer Design Critiques", "Direct WhatsApp Hub"],
    href: "/contact",
    icon: Users,
    span: "lg:col-span-5",
  },
  {
    idx: "03",
    tag: "Portfolio Studio",
    title: "Verified 3D Portfolios",
    description:
      "Showcase drawings, renders, and verified competition badges on a clean public portfolio URL—100% free for lifetime.",
    highlights: ["Free Lifetime Access", "Verified Badges", "Custom /u/ Links"],
    href: "/dashboard/portfolio",
    icon: Layers,
    span: "lg:col-span-5",
  },
  {
    idx: "04",
    tag: "Journal & Careers",
    title: "Discourse, Tools & Growth",
    description:
      "Architectural essays, curated resource toolboxes, live workshops, and career opportunities bridging campus to practice.",
    highlights: ["Editorial Journal", "Live Architect Webinars", "Curated Resources"],
    href: "/blog",
    icon: BookOpen,
    span: "lg:col-span-7",
  },
];

export default function AboutEcosystem() {
  const [pointer, setPointer] = useState({ x: 50, y: 40, active: false });
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="relative bg-[#02091a] text-slate-300 py-20 sm:py-24 md:py-32 overflow-hidden border-b border-white/10"
    >
      {/* Footer-matching diagonal cobalt light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 left-[-10%] w-[120%] h-[200%]"
        style={{
          background:
            "linear-gradient(90deg, transparent 20%, rgba(59,130,246,0.11) 45%, rgba(147,197,253,0.16) 50%, rgba(59,130,246,0.09) 55%, transparent 80%)",
          transform: "rotate(-22deg)",
          filter: "blur(42px)",
        }}
      />

      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0.3,
          background: `radial-gradient(540px circle at ${pointer.x}% ${pointer.y}%, rgba(37,99,235,0.16), transparent 65%)`,
        }}
      />

      {/* Fine 72px architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-400">
                What We Build
              </span>
            </div>
            <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] font-semibold tracking-tight leading-[1.1] text-white">
              One ecosystem.{" "}
              <span className="text-slate-400 font-normal">Four pillars.</span>
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            Every tool, brief, and publication is designed to help emerging architects
            move from classroom concepts to global recognition.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={item.span}
              >
                <Link
                  href={item.href}
                  className="group flex flex-col justify-between h-full rounded-3xl border border-white/10 bg-white/[0.03] hover:border-blue-400/35 hover:bg-white/[0.05] backdrop-blur-xl p-7 sm:p-8 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl border border-white/10 bg-blue-600/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-blue-400 tracking-[0.22em] uppercase">
                            {item.idx} · {item.tag}
                          </span>
                        </div>
                      </div>
                      <span className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:text-[#02091a] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] text-[11px] text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
