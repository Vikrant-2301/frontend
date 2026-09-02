"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqData = [
  { q: "Who is eligible to participate?", a: "Open to all undergraduate architecture (B.Arch) and urban planning students worldwide, from any year of study. Individual entries and teams of up to 4 members are both welcome." },
  { q: "Can team members be from different universities or countries?", a: "Yes. Cross-institutional and international collaborations are fully permitted. Your team can span different colleges, cities, or countries." },
  { q: "When will my team receive its Unique ID (UID)?", a: "Your anonymous UID (e.g. SH2-XXXX) is emailed to your registered representative within 24 hours of payment confirmation." },
  { q: "What are the submission file requirements?", a: "Maximum 2 A1 sheets, submitted as PDF (combined or separate files). Total file size must not exceed 50 MB. Sheets must be strictly anonymous — only your UID in the top-right corner." },
  { q: "Which building typologies are permitted?", a: "Community centers, public libraries, cultural hubs, memorials, spiritual pavilions, civic forums, or multi-purpose plazas. Full freedom to choose any real or theoretical site context globally." },
  { q: "Can we change team members after registration?", a: "Yes, member details can be updated as long as the total count does not exceed 4. Email contact.discoverarch@gmail.com with your UID before the final registration deadline." },
  { q: "Does every participant get a certificate?", a: "Yes. Every eligible team that submits their completed project before the deadline receives an official, verifiable digital Certificate of Participation." },
  { q: "How does the IGBC collaboration affect the judging?", a: "IGBC Green Building & Sustainability carries a 20% weight in the judging matrix. Designs must demonstrate passive climate strategies, low-embodied carbon material choices, and ecological responsibility." },
];

const FAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="relative bg-[#061a12] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10 mb-0"
        >
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-white leading-none">
              Questions
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-stone-500 text-sm leading-relaxed font-light max-w-lg">
              Everything you need to know about eligibility, submission, team structure, IGBC alignment, and certificates.
              Still have questions?{" "}
              <a href="mailto:contact.discoverarch@gmail.com" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                Write to us.
              </a>
            </p>
          </div>
        </motion.div>

        {/* FAQ accordion — clean, minimal */}
        <div className="divide-y divide-white/10">
          {faqData.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full text-left grid grid-cols-12 gap-4 sm:gap-6 py-6 sm:py-7 group"
                >
                  <div className="col-span-1">
                    <span className="text-[11px] font-mono text-stone-700 tracking-widest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="col-span-10">
                    <h3
                      className={`text-sm sm:text-base font-semibold transition-colors leading-snug ${
                        isOpen ? "text-emerald-300" : "text-stone-300 group-hover:text-white"
                      }`}
                    >
                      {item.q}
                    </h3>
                  </div>
                  <div className="col-span-1 flex items-center justify-end">
                    {isOpen
                      ? <Minus className="w-4 h-4 text-emerald-400" />
                      : <Plus className="w-4 h-4 text-stone-600 group-hover:text-stone-400 transition-colors" />
                    }
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 sm:gap-6 pb-7">
                        <div className="col-span-1" />
                        <div className="col-span-10 lg:col-span-8">
                          <p className="text-sm text-stone-400 leading-relaxed font-light">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
