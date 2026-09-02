"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { fetchSystemSettings } from "@/hooks/api";

const rules = [
  { num: "01", title: "Global Student Eligibility", desc: "Open to all undergraduate to post-graduate candidates currently enrolled in architecture, urban planning, landscape design, or related programs worldwide." },
  { num: "02", title: "Strict Submission Deadline", desc: "Submissions received after Nov 07, 2026 (11:59 PM IST) will strictly not be considered under any circumstances." },
  { num: "03", title: "Non-Refundable Registration Fee", desc: "The registration fee is non-refundable. Registration must be completed before specified tier deadlines to remain eligible." },
  { num: "04", title: "Designated Communication Language", desc: "English is the official language for all project drawings, annotations, text descriptions, and correspondence." },
  { num: "05", title: "Design Presentation for Finalists", desc: "Selected participants will be required to provide a detailed design presentation to the jury via laptop (mobile presentations not accepted)." },
  { num: "06", title: "Schedule Adjustment Right", desc: "DiscoverArch retains the right to adjust the competition schedule, with prompt notification sent to all participants." },
  { num: "07", title: "Certificate Eligibility", desc: "Only students successfully submitting the completed project will be eligible for official participation & award certificates." },
];

const tiers = [
  { label: "Early Bird Registration", priceINR: "₹150", priceUSD: "$2.0", period: "25 Aug – 25 Sep 2026", note: "Per Member · India ₹150 / Outside India $2.0 USD" },
  { label: "Standard Registration",   priceINR: "₹300", priceUSD: "$4.0", period: "26 Sep – 30 Oct 2026", note: "Per Member · India ₹300 / Outside India $4.0 USD" },
  { label: "Late Registration",       priceINR: "₹500", priceUSD: "$6.0", period: "31 Oct – 05 Nov 2026", note: "Per Member · India ₹500 / Outside India $6.0 USD" },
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
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-800 font-semibold mb-2 block">
              Guidelines &amp; Fees
            </span>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
              Rules &amp; Registration
            </h2>
          </div>
          <button
            onClick={() => router.push(isRegOpen ? "/register" : "/register")}
            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-[#064e3b] text-white text-sm font-semibold rounded-full hover:bg-[#043d2e] transition-all duration-300"
          >
            <span>{isRegOpen ? "Register Now" : "Register Now"}</span>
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
            Registration Fee Tiers (Per Member)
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
                  <div className="flex items-baseline gap-2">
                    <span className="text-[clamp(1.5rem,3vw,2.25rem)] font-black text-slate-900 tracking-tight leading-none">
                      {t.priceINR}
                    </span>
                    <span className="text-xs font-mono text-stone-500">
                      / {t.priceUSD} USD
                    </span>
                  </div>
                </div>
                <div className="hidden sm:block col-span-4 text-right">
                  <div className="text-xs font-mono text-stone-500">{t.period}</div>
                  <div className="text-[11px] text-stone-400 font-light mt-0.5">{t.note}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-[11px] text-stone-500 font-light mt-4">
            Fees calculated per member. Teams can comprise 1 to 4 members + optional faculty mentor (mentor does not count towards team member fee). Non-refundable.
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
            Competition Rules &amp; Regulations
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
                  <p className="text-sm text-stone-600 leading-relaxed font-light">{rule.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-stone-300/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-stone-400 font-light max-w-lg">
              Jury decisions are final and binding. Questions regarding eligibility or submission? Write to{" "}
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
