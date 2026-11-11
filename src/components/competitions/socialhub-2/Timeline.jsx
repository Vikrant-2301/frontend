"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const events = [
  { phase: "01", date: "Sep 07, 2026", title: "Competition Starts", note: "Brief released & registrations open globally" },
  { phase: "02", date: "Oct 01, 2026", title: "Early Bird Ends", note: "Discounted registration tier closes at 11:59 PM IST" },
  { phase: "03", date: "Nov 02, 2026", title: "Standard Reg. Ends", note: "Regular registration window concludes at 11:59 PM IST" },
  { phase: "04", date: "Nov 10, 2026", title: "Late Reg. Ends", note: "Final registration cutoff at 11:59 PM IST" },
  { phase: "05", date: "Nov 20, 2026", title: "Submission Deadline", note: "2 × A1 PDF uploaded via participant portal" },
  { phase: "06", date: "Jan 31, 2027", title: "Winner Announcement", note: "Global jury results reveal & digital publication" },
];

function getStatus(dateStr) {
  const now = new Date();
  const d = new Date(dateStr);
  d.setHours(23, 59, 59, 999);
  if (d < now) return "past";
  const diff = d.getTime() - now.getTime();
  if (diff < 1000 * 60 * 60 * 24 * 14) return "next";
  return "upcoming";
}

export default function CompetitionTimeline() {
  const [statuses, setStatuses] = useState([]);

  useEffect(() => {
    setStatuses(events.map((e) => getStatus(e.date)));
  }, []);

  return (
    <section id="timeline" className="relative bg-[#f5f3ee] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-stone-300/70 mb-0"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
            Timeline
          </h2>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            All deadlines are strictly observed at 11:59 PM IST. No extensions.
          </p>
        </motion.div>

        {/* Event rows */}
        <div className="divide-y divide-stone-300/50">
          {events.map((event, index) => {
            const status = statuses[index] || "upcoming";
            const isPast = status === "past";
            const isNext = status === "next";

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group grid grid-cols-12 gap-4 sm:gap-6 items-center py-6 sm:py-7 hover:bg-stone-200/30 transition-colors"
              >
                {/* Phase number */}
                <div className="col-span-1">
                  <span
                    className={`text-[11px] font-mono tracking-widest ${
                      isPast ? "text-stone-400" : isNext ? "text-[#064e3b]" : "text-stone-400"
                    }`}
                  >
                    {event.phase}
                  </span>
                </div>

                {/* Date */}
                <div className="col-span-4 sm:col-span-3 lg:col-span-2">
                  <span
                    className={`text-sm sm:text-base font-mono font-medium ${
                      isPast ? "text-stone-400 line-through" : "text-slate-800"
                    }`}
                  >
                    {event.date}
                  </span>
                </div>

                {/* Title */}
                <div className="col-span-7 sm:col-span-5 lg:col-span-6">
                  <span
                    className={`text-sm sm:text-base font-semibold ${
                      isPast ? "text-stone-400" : isNext ? "text-slate-900" : "text-slate-700"
                    }`}
                  >
                    {event.title}
                    {isNext && (
                      <span className="ml-3 inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#064e3b] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Next
                      </span>
                    )}
                  </span>
                </div>

                {/* Note */}
                <div className="hidden sm:block col-span-3 lg:col-span-3 text-right">
                  <span className="text-xs text-stone-400 font-light">{event.note}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
