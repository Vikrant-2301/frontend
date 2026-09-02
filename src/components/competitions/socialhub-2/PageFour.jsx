"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { fetchSystemSettings } from "@/hooks/api";

const rules = [
  { num: "01", title: "Undergraduate Architecture Eligibility", desc: "Open exclusively to undergraduate architecture (B.Arch) and planning students worldwide, from any year of study." },
  { num: "02", title: "Strict Deadline Cutoff", desc: "Submissions received after 11:59 PM IST on the final date will not be reviewed under any circumstances, with no exceptions." },
  { num: "03", title: "Blind Jury & Total Anonymity", desc: "Sheets must display only the assigned Unique ID. Names, contact information, or college logos on drawings will result in disqualification." },
  { num: "04", title: "Registration Policy", desc: "The registration fee is non-refundable. Team compositions of up to 4 members may be modified before the final registration cutoff." },
  { num: "05", title: "Language", desc: "English is the official language for all drawings, annotations, project narratives, and email correspondence." },
  { num: "06", title: "Copyright & Publication Rights", desc: "Participants retain full copyright of their designs. DiscoverArch is granted rights to publish and exhibit all submitted work." },
];

const tiers = [
  { label: "Early Bird", price: "₹299", period: "Until Apr 15, 2025", note: "Best value" },
  { label: "Standard",   price: "₹399", period: "Apr 16 – Jun 1, 2025", note: "Regular entry" },
  { label: "Late Entry", price: "₹499", period: "Jun 2 – Jun 15, 2025", note: "Final window" },
];

const PageFour = () => {
  const router = useRouter();
  const [isRegOpen, setIsRegOpen] = useState(false);

  useEffect(() => {
    fetchSystemSettings()
      .then((s) => setIsRegOpen(s?.registrationOpen ?? false))
      .catch(() => {});
  }, []);

  return (
    <section id="rules" className="relative bg-[#f5f3ee] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-stone-300/70 mb-16"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
            Rules &amp; Fees
          </h2>
          <button
            onClick={() => router.push(isRegOpen ? "/register" : "/featured/socialhub")}
            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-[#064e3b] text-white text-sm font-semibold rounded-full hover:bg-[#043d2e] transition-all duration-300"
          >
            <span>{isRegOpen ? "Register Now" : "View Winners"}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* Registration pricing — horizontal clean table */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-6"
          >
            Registration Fees
          </motion.p>

          <div className="divide-y divide-stone-300/50 border-t border-stone-300/50">
            {tiers.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="grid grid-cols-12 gap-4 sm:gap-6 items-center py-6 hover:bg-stone-200/30 transition-colors"
              >
                <div className="col-span-1">
                  <span className="text-[11px] font-mono text-stone-400 tracking-widest">0{i + 1}</span>
                </div>
                <div className="col-span-5 sm:col-span-4">
                  <span className="text-sm sm:text-base font-semibold text-slate-800">{t.label}</span>
                </div>
                <div className="col-span-6 sm:col-span-3 text-right sm:text-left">
                  <span className="text-[clamp(1.5rem,3vw,2.5rem)] font-black text-slate-900 tracking-tight leading-none">
                    {t.price}
                  </span>
                </div>
                <div className="hidden sm:block col-span-4 text-right">
                  <div className="text-xs font-mono text-stone-400">{t.period}</div>
                  <div className="text-[11px] text-stone-400 font-light mt-0.5">{t.note}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-[11px] text-stone-400 font-light mt-4">
            Per team (up to 4 members). Non-refundable. Payment confirmed by email with UID.
          </p>
        </div>

        {/* Rules — table rows */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-6"
          >
            Competition Regulations
          </motion.p>

          <div className="divide-y divide-stone-300/50 border-t border-stone-300/50">
            {rules.map((rule, i) => (
              <motion.div
                key={rule.num}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-12 gap-4 sm:gap-8 py-6 hover:bg-stone-200/30 transition-colors"
              >
                <div className="col-span-1">
                  <span className="text-[11px] font-mono text-stone-400 tracking-widest">{rule.num}</span>
                </div>
                <div className="col-span-11 sm:col-span-4 lg:col-span-3">
                  <h3 className="text-sm font-semibold text-slate-800 leading-snug">{rule.title}</h3>
                </div>
                <div className="col-span-11 col-start-2 sm:col-span-7 lg:col-span-8 sm:col-start-auto">
                  <p className="text-sm text-stone-500 leading-relaxed font-light">{rule.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-stone-300/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-stone-400 font-light max-w-lg">
              Jury decisions are final and binding. By registering, all participants agree to abide by competition regulations.
              Questions? Write to{" "}
              <a href="mailto:contact.discoverarch@gmail.com" className="text-[#064e3b] hover:underline">
                contact.discoverarch@gmail.com
              </a>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PageFour;
