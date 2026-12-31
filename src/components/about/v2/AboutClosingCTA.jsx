"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";

/**
 * Clean architectural LIGHT closing CTA band to create visual balance
 * between the dark Team/Testimonials sections above and the dark Footer below.
 */
export default function AboutClosingCTA() {
  return (
    <section className="relative bg-slate-50 text-slate-900 py-20 sm:py-24 overflow-hidden border-t border-slate-200/80">
      {/* Fine light architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Soft cobalt ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[280px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 70%)",
          filter: "blur(56px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_70px_-24px_rgba(2,9,26,0.12)] px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                Join The Ecosystem
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12] text-slate-900">
              Ready to build what&apos;s next?{" "}
              <span className="text-slate-400 font-normal">
                Start showcasing your spatial work today.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/competitions"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all"
            >
              Explore Competitions
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-[#02091a] hover:border-[#02091a] hover:text-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors"
            >
              <Layers className="w-4 h-4" />
              Build Portfolio
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
