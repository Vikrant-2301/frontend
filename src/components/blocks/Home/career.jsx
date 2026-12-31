"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Award,
  Briefcase,
  Edit3,
  Eye,
  Gift,
  Share2,
  MessageSquare,
  PenTool,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import PageHero from "@/components/blocks/Global/PageHero";

const PERKS = [
  {
    idx: "01",
    icon: Globe,
    title: "Global Networking",
    desc: "Join an international network of architecture students, practitioners, and campus ambassadors.",
  },
  {
    idx: "02",
    icon: Award,
    title: "Certification & Recognition",
    desc: "Receive an official certificate upon completion to strengthen your portfolio and LinkedIn profile.",
  },
  {
    idx: "03",
    icon: Briefcase,
    title: "Boost Your Resume",
    desc: "Build real-world experience in leadership, community growth, event curation, and digital media.",
  },
  {
    idx: "04",
    icon: Edit3,
    title: "Get Published",
    desc: "Publish your essays, reels, and design insights across DiscoverArch platforms with full author credits.",
  },
  {
    idx: "05",
    icon: Eye,
    title: "Be Featured",
    desc: "Your name and profile are proudly showcased on our Team page and across global announcements.",
  },
  {
    idx: "06",
    icon: Gift,
    title: "Rewards & Incentives",
    desc: "Earn performance-based incentives of up to ₹15,000 for driving campus participation and impact.",
  },
];

const ROLES = [
  {
    idx: "01",
    icon: Share2,
    title: "Promote & Share",
    desc: "Represent DiscoverArch competitions, resources, and initiatives across your campus and social channels.",
  },
  {
    idx: "02",
    icon: MessageSquare,
    title: "Engage & Connect",
    desc: "Rally peers, mentor younger studios, and turn local design talent into active global participants.",
  },
  {
    idx: "03",
    icon: PenTool,
    title: "Feedback & Insights",
    desc: "Share campus trends, brief ideas, and student perspectives that directly shape future editions.",
  },
];

const ELIGIBILITY = [
  "Undergraduate or postgraduate students currently enrolled in architecture or design programs.",
  "Strong communicators with initiative, ownership, and a passion for building design communities.",
  "Active across campus clubs or social platforms and excited to collaborate with an international team.",
];

export default function CareerLanding() {
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef(null);

  const handleApplyClick = () => {
    setShowForm(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#application") {
      setShowForm(true);
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    }
  }, []);

  return (
    <main className="bg-[#02091a] font-sans overflow-x-hidden">
      {/* DARK — Footer-matched Architectural Hero */}
      <PageHero
        eyebrow="Careers & Ambassadors"
        title="Join the forefront:"
        highlight="Build DiscoverArch with us."
        subtitle="Elevate your design journey. Lead, connect, and shape the future of architectural community across your campus and beyond."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleApplyClick}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
          >
            Apply Now
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors"
          >
            Meet the Team
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mt-12 pt-8 border-t border-white/10">
          {[
            { value: "Up to ₹15K", label: "Incentives & Rewards" },
            { value: "250+", label: "Partner Colleges" },
            { value: "Global", label: "Official Certificate" },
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

      {/* LIGHT — Why Join Us? Perks Bento Grid */}
      <section className="relative bg-white text-slate-900 py-20 sm:py-24 md:py-28 overflow-hidden border-b border-slate-200/80">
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-slate-200/80">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                  Program Perks
                </span>
              </div>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.1] text-slate-900">
                Why join{" "}
                <span className="text-slate-400 font-normal">DiscoverArch?</span>
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Designed for ambitious students ready to lead, publish, and grow
              alongside a global architecture community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PERKS.map(({ idx, icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
                className="group rounded-2xl border border-slate-200/90 bg-white p-7 hover:border-blue-300 hover:shadow-[0_18px_40px_-16px_rgba(37,99,235,0.18)] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-slate-300 group-hover:text-blue-500 transition-colors">
                    {idx}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK — Your Role as an Ambassador (Footer-matched obsidian canvas) */}
      <section className="relative bg-[#02091a] text-slate-300 py-20 sm:py-24 md:py-28 overflow-hidden">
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-400">
                  Responsibilities
                </span>
              </div>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.1] text-white">
                Your role as{" "}
                <span className="text-slate-400 font-normal">an ambassador.</span>
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              Three simple ways you help connect your campus to the global spatial
              design community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {ROLES.map(({ idx, icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] hover:border-blue-400/35 hover:bg-white/[0.05] backdrop-blur-xl p-7 sm:p-8 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl border border-white/10 bg-blue-600/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-blue-400 tracking-[0.22em]">
                    {idx}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHT — Who Can Apply + Application Form (balances dark Footer below) */}
      <section
        id="application"
        ref={formRef}
        className="relative bg-slate-50 text-slate-900 py-20 sm:py-24 md:py-28 overflow-hidden border-t border-slate-200/80 scroll-mt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_70px_-24px_rgba(2,9,26,0.12)] p-7 sm:p-10 md:p-12">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-200/80">
              <div className="max-w-lg">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 mb-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                    Eligibility &amp; Application
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
                  Who can{" "}
                  <span className="text-slate-400 font-normal">apply?</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="inline-flex items-center gap-2 self-start rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all cursor-pointer shrink-0"
              >
                {showForm ? "Hide Form" : "Open Application Form"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <ul className="mt-8 space-y-4">
              {ELIGIBILITY.map((text, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3.5 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            {showForm && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mt-10 pt-10 border-t border-slate-200/80"
              >
                <div className="flex justify-center">
                  <iframe
                    src="https://docs.google.com/forms/d/e/1FAIpQLSfZBm44DWyy9P1_yKNrlugk-fgbDl1J0YjfeIY7rP8yTczF0g/viewform?embedded=true"
                    className="w-full max-w-[680px] h-[80vh] min-h-[650px] rounded-2xl border border-slate-200"
                    frameBorder="0"
                    marginHeight={0}
                    marginWidth={0}
                    title="DiscoverArch College Representative Application Form"
                  >
                    Loading Application Form…
                  </iframe>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
