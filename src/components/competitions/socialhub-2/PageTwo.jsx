"use client";

import React from "react";
import { motion } from "framer-motion";

const prizes = [
  { rank: "01", label: "First Prize", amount: "₹10,000", perks: "Gold Trophy · Press Feature · IGBC Spotlight · E-Book Spread" },
  { rank: "02", label: "Second Prize", amount: "₹6,000",  perks: "Silver Certificate · Portfolio Feature · Media Release" },
  { rank: "03", label: "Third Prize", amount: "₹4,000",  perks: "Bronze Certificate · Publication Archive · Community Feature" },
];

const PageTwo = () => {
  return (
    <section id="prizes" className="relative bg-[#061a12] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-0"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-white leading-none">
            Prizes &amp; Recognition
          </h2>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            ₹20,000 total prize pool. Cash transferred directly. Certificates verified.
          </p>
        </motion.div>

        {/* Prize rows — editorial table style */}
        <div className="divide-y divide-white/10 mb-20">
          {prizes.map((p, i) => (
            <motion.div
              key={p.rank}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group grid grid-cols-12 gap-6 py-8 sm:py-10 items-center hover:bg-white/[0.02] transition-colors"
            >
              <div className="col-span-1">
                <span className="text-[11px] font-mono text-stone-600 tracking-widest">{p.rank}</span>
              </div>
              <div className="col-span-5 sm:col-span-3">
                <h3 className="text-sm sm:text-base font-semibold text-stone-300 group-hover:text-white transition-colors">
                  {p.label}
                </h3>
              </div>
              <div className="col-span-6 sm:col-span-3 text-right sm:text-left">
                <span className="text-[clamp(1.75rem,4vw,3.5rem)] font-black text-white tracking-tight leading-none">
                  {p.amount}
                </span>
              </div>
              <div className="col-span-12 sm:col-span-5 pl-0 sm:pl-4">
                <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed">{p.perks}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional recognition — three columns, no cards */}
        <div className="border-t border-white/10 pt-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 mb-10"
          >
            Further Recognition
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 lg:gap-16">
            {[
              { num: "10", label: "Honorable Mentions", desc: "Certificate of Excellence & full-page e-book feature published globally." },
              { num: "50", label: "Shortlisted Entries", desc: "Official Certificate of Appreciation, permanently archived in the DiscoverArch library." },
              { num: "All", label: "Verified Participation", desc: "Every eligible submitting team receives a cryptographic participation certificate." },
            ].map((r, i) => (
              <motion.div
                key={r.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="text-[clamp(2.5rem,5vw,5rem)] font-black text-white/10 leading-none tracking-tight mb-3">
                  {r.num}
                </div>
                <div className="text-sm font-semibold text-stone-300 mb-2">{r.label}</div>
                <p className="text-xs text-stone-600 leading-relaxed font-light">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PageTwo;
