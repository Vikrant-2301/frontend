"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { CalendarCheck, CloudUpload, ArrowRight, ShieldCheck, AlertTriangle } from "lucide-react";
import { fetchSystemSettings } from "@/hooks/api";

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

const rules = [
  "Only undergraduate architecture students are eligible to participate.",
  "Submissions received after the deadline will not be considered for evaluation.",
  "The registration fee is non-refundable under any circumstances.",
  "English is the designated official language for all competition-related communication.",
  "Selected participants may be required to provide a detailed explanation of their design to the jury.",
  "Only registered participants who have submitted a project will be eligible for certificates.",
  "DiscoverArch retains the right to adjust the competition schedule. Participants will be notified promptly.",
];

const importantDates = [
  { icon: CalendarCheck, label: "Registration Deadline", date: "15 Jun, 2025", note: "11:59 PM IST" },
  { icon: CloudUpload, label: "Submission Deadline", date: "25 Jun, 2025", note: "11:59 PM IST" },
];

const registrationFees = [
  { tier: "Early Bird", price: "₹299", note: "Before Apr 15" },
  { tier: "Standard", price: "₹399", note: "Before Jun 1" },
  { tier: "Late", price: "₹499", note: "Before Jun 15" },
];

const PageFour = () => {
  const router = useRouter();
  const [isRegOpen, setIsRegOpen] = useState(false);

  useEffect(() => {
    const getSettings = async () => {
      try {
        const settings = await fetchSystemSettings();
        setIsRegOpen(settings.registrationOpen);
      } catch {}
    };
    getSettings();
  }, []);

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Blue tint top-right */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.45) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
              Guidelines
            </span>
          </div>
        </FadeLine>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-12 border-b border-slate-100 mb-12">
          <SlideWords
            text="Rules & Regulations"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed">
            Key guidelines and important deadlines for all participants. Please
            read carefully before registering.
          </FadeLine>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          {/* Rules List */}
          <FadeLine className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <ShieldCheck className="w-4 h-4 text-blue-500" />
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-[0.14em]">
                Competition Rules
              </h3>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
              {rules.map((rule, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="group flex items-start gap-5 px-6 py-5 hover:bg-blue-50/30 transition-colors duration-300"
                  style={{
                    borderBottom:
                      index === rules.length - 1 ? "none" : "1px solid #f1f5f9",
                  }}
                >
                  <span
                    className="text-xl font-bold flex-shrink-0 mt-0.5 min-w-[2.2rem] text-right leading-none text-blue-200 group-hover:text-blue-400 transition-colors duration-300"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors duration-300">
                    {rule}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Alert note */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-4 flex items-start gap-3 p-4 rounded-xl border border-amber-100 bg-amber-50"
            >
              <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700 leading-relaxed">
                By registering, you agree to abide by all rules and the decisions
                of the jury are final. DiscoverArch reserves all rights regarding
                competition management.
              </p>
            </motion.div>
          </FadeLine>

          {/* Right sidebar */}
          <FadeLine delay={0.2} className="lg:col-span-1">
            <div className="lg:sticky top-24 space-y-4">
              {/* Important Dates */}
              <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
                <div className="px-6 py-4 border-b border-slate-100">
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
                    Important Dates
                  </p>
                </div>
                <div className="p-5 space-y-4">
                  {importantDates.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-sm font-bold text-slate-900">{item.date}</p>
                        <p className="text-[10px] text-slate-400">{item.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Registration Fees */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 mb-4">
                  Registration Fee
                </p>
                <div className="space-y-3">
                  {registrationFees.map((t, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-800">{t.tier}</p>
                        <p className="text-[10px] text-slate-400">{t.note}</p>
                      </div>
                      <span className="text-sm font-bold text-blue-700">{t.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  router.push(isRegOpen ? "/register" : "/featured/socialhub")
                }
                className="w-full group flex items-center justify-center gap-2.5 h-12 font-semibold text-sm text-white bg-slate-900 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.12)] hover:shadow-[0_4px_20px_rgba(37,99,235,0.25)]"
              >
                {isRegOpen ? "Register Now" : "View Winners"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
              </motion.button>
            </div>
          </FadeLine>
        </div>
      </div>
    </section>
  );
};

export default PageFour;
