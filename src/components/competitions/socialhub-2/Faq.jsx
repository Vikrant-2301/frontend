"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ChevronDown } from "lucide-react";

const faqData = [
  { id: 1, category: "Eligibility", question: "Who can participate in this competition?", answer: "The competition is open to all undergraduate Architecture students from any year of study. Individual participation as well as team participation (up to 4 members) is allowed. Students from different universities can form a team together — there are no geographic restrictions." },
  { id: 2, category: "Registration", question: "How will our team receive its Unique ID Code?", answer: "Your Unique Identification Code will be sent to your registered email address along with the registration confirmation mail within 24 hours of successful payment and registration." },
  { id: 3, category: "Team", question: "Can team members be from different universities?", answer: "Yes, you are welcome to form a team with students from different colleges or universities across India and internationally. There are no restrictions on geographic boundaries." },
  { id: 4, category: "Team", question: "Is it possible to change team members after registering?", answer: "Yes, you can add new members as long as the total does not exceed four. To request changes, please send an email with your team's unique code and the new member's details to our support address." },
  { id: 5, category: "Team", question: "What is the maximum team size?", answer: "Each team can have a maximum of four members. Individual participation is also allowed and will be evaluated on equal footing with team entries." },
  { id: 6, category: "Submission", question: "What is the submission file size limit?", answer: "The total file size of your submission must not exceed 50MB. Submissions should be in PDF format, A1 size, maximum 2 sheets." },
  { id: 7, category: "Submission", question: "Where do I submit my project?", answer: "After logging in to your dashboard on the DiscoverArch website, you will find the submission portal where you can upload your project files securely before the deadline." },
  { id: 8, category: "Design", question: "What types of community buildings can I design?", answer: "You can design cultural centers, libraries, museums, convention halls, community hubs, public plazas, spiritual centers, or any space fostering social interaction and community growth." },
  { id: 9, category: "Design", question: "How can I confirm if my project is eligible?", answer: "If your design focuses on community interaction, cultural engagement, or public use, it is likely eligible. The key is that it addresses the social and cultural needs of the community it serves. If unsure, reach out on our social platforms." },
];

const categories = ["All", "Eligibility", "Registration", "Team", "Submission", "Design"];

function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideWords({ text, className }) {
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? faqData
      : faqData.filter((f) => f.category === activeCategory);

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Blue tint */}
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.45) 0%, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
              Support
            </span>
          </div>
        </FadeLine>

        <div className="pb-10 border-b border-slate-100 mb-10">
          <SlideWords
            text="Frequently Asked Questions"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15] mb-4"
          />
          <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed max-w-lg">
            Everything you need to know about participating in The Social Hub 2.0.
          </FadeLine>
        </div>

        {/* Category filters */}
        <FadeLine delay={0.2} className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveIndex(null);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-[0_2px_8px_rgba(37,99,235,0.25)]"
                  : "bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeLine>

        {/* FAQ Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="space-y-2 mb-10"
          >
            {filtered.map((faq, index) => {
              const isActive = activeIndex === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                    isActive
                      ? "border-blue-200 bg-blue-50/40"
                      : "border-slate-100 bg-white hover:border-blue-100"
                  }`}
                >
                  <button
                    onClick={() => setActiveIndex(isActive ? null : faq.id)}
                    className="w-full p-5 flex items-start justify-between gap-4 text-left"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      {/* Category pill */}
                      <span
                        className={`mt-0.5 flex-shrink-0 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-[0.16em] border ${
                          isActive
                            ? "text-blue-700 bg-blue-100 border-blue-200"
                            : "text-slate-400 bg-slate-50 border-slate-200"
                        }`}
                      >
                        {faq.category}
                      </span>
                      <h3
                        className={`text-sm font-semibold leading-snug transition-colors duration-300 ${
                          isActive ? "text-blue-700" : "text-slate-800"
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 mt-0.5"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-colors duration-300 ${
                          isActive ? "text-blue-500" : "text-slate-400"
                        }`}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                        exit={{ height: 0, opacity: 0, transition: { duration: 0.25 } }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pl-[4.75rem]">
                          <div className="w-full h-px bg-blue-100 mb-4" />
                          <p className="text-slate-500 text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Contact CTA */}
        <FadeLine delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl border border-slate-100 bg-slate-50">
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-1">Still have questions?</h3>
              <p className="text-xs text-slate-400">We're here to help you get started.</p>
            </div>
            <a
              href="mailto:contact.discoverarch@gmail.com"
              className="group inline-flex items-center gap-2 h-10 px-6 text-xs font-semibold text-white bg-slate-900 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-sm hover:shadow-[0_4px_14px_rgba(37,99,235,0.25)] whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" />
              Contact Support
            </a>
          </div>
        </FadeLine>
      </div>
    </section>
  );
};

export default FAQ;
