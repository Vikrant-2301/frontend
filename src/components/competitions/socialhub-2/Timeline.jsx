"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Flag, PenLine, CalendarCheck, CloudUpload, Trophy, CheckCircle2, Circle } from "lucide-react";

const events = [
  { icon: Flag, date: "Mar 11, 2025", label: "Mar 2025", title: "Competition Starts", desc: "Registration opens. Brief released to all participants." },
  { icon: PenLine, date: "Apr 15, 2025", label: "Apr 2025", title: "Early Bird Ends", desc: "Last day for discounted registration." },
  { icon: CalendarCheck, date: "Jun 1, 2025", label: "Jun 1", title: "Standard Reg. Closes", desc: "Standard registration window ends." },
  { icon: CalendarCheck, date: "Jun 15, 2025", label: "Jun 15", title: "Late Reg. Closes", desc: "Absolute final registration deadline." },
  { icon: CloudUpload, date: "Jun 25, 2025", label: "Jun 25", title: "Submission Deadline", desc: "Project portal closes at 11:59 PM IST." },
  { icon: Trophy, date: "Jul 30, 2025", label: "Jul 2025", title: "Results Announced", desc: "Winners and honorable mentions revealed." },
];

function getStatus(dateStr) {
  const now = new Date();
  const d = new Date(dateStr);
  if (d < now) return "completed";
  const diff = d.getTime() - now.getTime();
  if (diff < 1000 * 60 * 60 * 24 * 14) return "active";
  return "upcoming";
}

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

export default function CompetitionTimeline() {
  const [statuses, setStatuses] = useState([]);

  useEffect(() => {
    setStatuses(events.map((e) => getStatus(e.date)));
  }, []);

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Blue tint */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.4) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-2">
          <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
            Schedule
          </span>
        </FadeLine>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-end pb-10 border-b border-slate-100 mb-12">
          <SlideWords
            text="Competition Timeline"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed">
            Six key milestones from registration to results. All deadlines are at{" "}
            <span className="font-semibold text-slate-700">11:59 PM IST</span>.
          </FadeLine>
        </div>

        {/* ── Steps layout ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {events.map((event, index) => {
            const status = statuses[index] || "upcoming";
            const isDone = status === "completed";
            const isNow = status === "active";

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative rounded-xl border p-5 transition-all duration-300 ${
                  isDone
                    ? "border-blue-100 bg-blue-50/30"
                    : isNow
                    ? "border-blue-200 bg-blue-50/60 shadow-[0_4px_20px_rgba(37,99,235,0.08)]"
                    : "border-slate-100 bg-slate-50/60 hover:border-slate-200"
                }`}
              >
                {/* Step number */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                      isDone
                        ? "bg-blue-600 border-blue-600 text-white"
                        : isNow
                        ? "bg-white border-blue-300 text-blue-600"
                        : "bg-white border-slate-200 text-slate-400"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <event.icon className="w-3.5 h-3.5" />
                    )}
                  </div>

                  {/* Date */}
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                      isDone ? "text-blue-500" : isNow ? "text-blue-600" : "text-slate-400"
                    }`}
                  >
                    {event.label}
                  </span>
                </div>

                <h3
                  className={`text-sm font-bold mb-1.5 ${
                    isDone || isNow ? "text-slate-900" : "text-slate-500"
                  }`}
                >
                  {event.title}
                </h3>
                <p className={`text-xs leading-relaxed ${isDone || isNow ? "text-slate-500" : "text-slate-400"}`}>
                  {event.desc}
                </p>

                {/* Active indicator line */}
                {isNow && (
                  <div className="absolute bottom-0 left-5 right-5 h-[2px] bg-blue-500 rounded-full" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Progress bar at bottom */}
        <FadeLine delay={0.4} className="mt-8">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 whitespace-nowrap">
              Progress
            </span>
            <div className="flex-1 h-1 rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                className="h-full bg-blue-500 rounded-full"
                style={{
                  background: "linear-gradient(90deg, #2563eb, #60a5fa)",
                }}
              />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-500 whitespace-nowrap">
              All deadlines passed
            </span>
          </div>
        </FadeLine>
      </div>
    </section>
  );
}
