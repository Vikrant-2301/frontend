"use client";

import React from "react";
import { motion } from "framer-motion";

const prizes = [
  { rank: "01", label: "First Prize", amount: "₹10,000", perks: "Certificate of Appreciation · DiscoverArch Publication Feature · Global Press Release · Webinar Access" },
  { rank: "02", label: "Second Prize", amount: "₹6,000",  perks: "Certificate of Appreciation · DiscoverArch Publication Feature · Website Exhibition · Webinar Access" },
  { rank: "03", label: "Third Prize", amount: "₹4,000",  perks: "Certificate of Appreciation · DiscoverArch Publication Feature · Digital Archive · Webinar Access" },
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
          <p className="text-stone-400 text-sm max-w-xs leading-relaxed font-light">
            ₹20,000 total prize pool. Verified certificates of appreciation and global platform showcase.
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
                <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">{p.perks}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional recognition — four columns */}
        <div className="border-t border-white/10 pt-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-400 mb-10"
          >
            Further Recognition &amp; Opportunities
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {[
              { num: "10", label: "Honourable Mentions", desc: "Appreciation certificates and official publication on the DiscoverArch website." },
              { num: "50", label: "Top 50 Shortlisted", desc: "Shortlisted entries recognized in the official DiscoverArch project archive." },
              { num: "All", label: "Participation Certificates", desc: "All participants receive an official Certificate of Appreciation acknowledging their submission." },
              { num: "Mentor", label: "Faculty Mentor Spotlight", desc: "Winning and Honorable Mention faculty mentors get featured across DiscoverArch social media & publications." },
            ].map((r, i) => (
              <motion.div
                key={r.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="text-[clamp(2rem,4vw,3.5rem)] font-black text-emerald-400/30 leading-none tracking-tight mb-3 font-mono">
                  {r.num}
                </div>
                <div className="text-sm font-semibold text-stone-200 mb-2">{r.label}</div>
                <p className="text-xs text-stone-400 leading-relaxed font-light">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PageTwo;
