"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    q: "Who can participate in the competition?",
    a: "All students from undergraduate to post-graduate candidates currently enrolled in architecture, urban planning, landscape design, or related programs worldwide.",
  },
  {
    q: "How will a team get its Unique Identification Code (UID)?",
    a: "The Unique Identification Code will be displayed on-screen immediately after registration and will also be sent to your registered email address along with the confirmation mail. If you are unable to find the mail, please check your spam folder.",
  },
  {
    q: "In a team, can students be from different schools or universities?",
    a: "Yes, you can form a team with students from different schools, universities, cities, and countries worldwide.",
  },
  {
    q: "Can I change team members after I register?",
    a: "Teams are welcome to add or update members as long as their total members do not exceed 4. To do this, please send your request to contact.discoverarch@gmail.com with the details of the new team member and your team unique code.",
  },
  {
    q: "What should be the submission format and file size?",
    a: "Submissions must be a maximum of 2 A1-size sheets in PDF format. The total file size should not exceed 50MB. Only your Unique Identification Number should appear in the top-right corner.",
  },
  {
    q: "Where can I submit my project for the competition?",
    a: "After logging in to your dashboard on the DiscoverArch website, you will find the submission portal where you can upload your completed project files before Nov 07, 2026 (11:59 PM IST).",
  },
  {
    q: "What types of community buildings can I design for the competition?",
    a: "You can design any community-focused socio-cultural building—such as cultural centres, libraries, museums, memorials, convention halls, spiritual hubs, interpretation centres, or public plazas—any space that fosters social interaction, memory, and engagement.",
  },
  {
    q: "How can I confirm that my project is eligible for the competition?",
    a: "If your design focuses on community interaction, cultural engagement, narrative/heritage integration, or public use, it is eligible. If you're unsure, reach out to us at contact.discoverarch@gmail.com or on our socials for confirmation.",
  },
  {
    q: "Can we include a Faculty Mentor with our team?",
    a: "Yes, while registering you can include an optional Faculty Mentor. If your project wins or receives an Honorable Mention, the Faculty Mentor will also be featured across all DiscoverArch social media platforms and publications. (The Faculty Mentor is not counted as one of the 4 student members).",
  },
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
