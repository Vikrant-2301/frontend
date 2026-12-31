"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CheckCircle2,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import PageHero from "@/components/blocks/Global/PageHero";
import { JOB_OPENINGS } from "@/data/jobsData";

const PIPELINE_STEPS = [
  {
    idx: "01",
    icon: Send,
    title: "Apply Once With Your Portfolio",
    desc: "Skip repetitive portals. Attach your DiscoverArch portfolio and resume in under 60 seconds.",
  },
  {
    idx: "02",
    icon: Building2,
    title: "Sent Straight to the Studio",
    desc: "We curate and forward your verified profile directly to hiring leads at partner architecture firms.",
  },
  {
    idx: "03",
    icon: Star,
    title: "Verified Hiring & Ratings",
    desc: "Every confirmed hire builds your verified reputation badge—helping future studios trust your craft instantly.",
  },
];

export default function JobsClient() {
  const [alertEmail, setAlertEmail] = useState("");
  const [alertDone, setAlertDone] = useState(false);

  const handleAlertSubmit = (e) => {
    e.preventDefault();
    if (!alertEmail.trim()) return;
    setAlertDone(true);
    toast.success("You're on the early-access job alert list!");
    setAlertEmail("");
  };

  return (
    <main className="bg-[#02091a] font-sans overflow-x-hidden">
      {/* 1. DARK — Footer-Matched Hero announcing Coming Soon */}
      <PageHero
        eyebrow="Coming Soon · Architecture Career Hub"
        title="Architecture Jobs"
        highlight="& Verified Hiring."
        subtitle="We're partnering with architecture firms and design studios to bring curated vacancies, direct portfolio forwarding, and verified hiring ratings. Launching soon."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#notify"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all"
          >
            <Bell className="w-4 h-4" />
            Get Launch Alerts
          </a>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors"
          >
            Build Your Portfolio <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mt-12 pt-8 border-t border-white/10">
          {[
            { value: "Soon", label: "First Studio Batch" },
            { value: "Direct", label: "Firm Forwarding" },
            { value: "100%", label: "Free for Students" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center backdrop-blur-md"
            >
              <span className="block text-xl font-semibold text-white tracking-tight">
                {stat.value}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* 2. LIGHT — Calm Coming Soon Placeholder & Source Transparency Guide */}
      <section className="relative bg-slate-50 text-slate-900 py-20 sm:py-24 overflow-hidden border-b border-slate-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 text-center shadow-[0_20px_50px_-24px_rgba(15,23,42,0.12)]"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mx-auto mb-5">
              <Clock className="w-6 h-6" />
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              Coming Soon
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Verified studio openings{" "}
              <span className="text-slate-400 font-normal">are on the way.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
              We&apos;re currently curating our first batch of{" "}
              {JOB_OPENINGS.length > 0 ? `${JOB_OPENINGS.length} ` : ""}live architecture
              and design openings. No dummy listings—only real internships and studio
              roles when we launch.
            </p>

            {/* Listing Source Legend */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-9 pt-8 border-t border-slate-100 text-left">
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="inline-block text-xs font-semibold text-emerald-800 mb-1">
                    Partner Studio Listing
                  </span>
                  <p className="text-xs text-emerald-900/80 leading-relaxed">
                    Listed directly with the firm — your application and portfolio go
                    straight to their hiring team.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-5 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="inline-block text-xs font-semibold text-amber-800 mb-1">
                    Curated Opening
                  </span>
                  <p className="text-xs text-amber-900/80 leading-relaxed">
                    Public openings spotted by DiscoverArch — apply here and we&apos;ll
                    review &amp; forward your profile to the studio.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. DARK — How DiscoverArch Hiring Works */}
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-white/10">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-400">
                How It Will Work
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Built to turn portfolios{" "}
                <span className="text-slate-400 font-normal">into studio offers.</span>
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              A transparent three-step pipeline connecting ambitious young architects
              with trusted design practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PIPELINE_STEPS.map(({ idx, icon: Icon, title, desc }, i) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] hover:border-blue-400/35 hover:bg-white/[0.05] backdrop-blur-xl p-7 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl border border-white/10 bg-blue-600/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-blue-400/80 tracking-[0.2em]">
                    {idx}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LIGHT — Launch Alerts Card right above dark Footer */}
      <section
        id="notify"
        className="relative bg-slate-50 text-slate-900 py-20 overflow-hidden border-t border-slate-200/80 scroll-mt-20"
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
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_70px_-24px_rgba(2,9,26,0.12)] px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 mb-4">
                <Bell className="w-3 h-3 text-blue-600" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                  Launch Alerts
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Be first when live hiring opens.{" "}
                <span className="text-slate-400 font-normal">
                  Get real studio vacancies straight to your inbox.
                </span>
              </h2>
            </div>

            {alertDone ? (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 shrink-0">
                <CheckCircle2 className="w-4 h-4" /> Added to launch alerts!
              </div>
            ) : (
              <form
                onSubmit={handleAlertSubmit}
                className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto shrink-0"
              >
                <input
                  type="email"
                  required
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="h-12 w-full sm:w-64 rounded-full border border-slate-300 bg-slate-50 px-5 text-sm outline-none focus:border-blue-500 focus:bg-white transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-6 h-12 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.25)] transition-all cursor-pointer"
                >
                  Notify Me <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
