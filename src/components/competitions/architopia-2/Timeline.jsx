"use client";
import React, { useState, useEffect } from "react";
import {
  FaFlagCheckered,
  FaPenRuler,
  FaCloudArrowUp,
  FaTrophy,
  FaCalendarCheck,
  FaClock,
} from "react-icons/fa6";

// --- Updated Data: Architopia 2.0 (Matched with Brief) ---
const timelineEvents = [
  {
    icon: FaFlagCheckered,
    date: "2026-02-22",
    title: "Competition Starts",
    description: "Registration opens. The brief is released.",
  },
  {
    icon: FaPenRuler,
    date: "2026-04-01",
    title: "Early Bird Ends",
    description: "Last day to register at the discounted rate.",
  },
  {
    icon: FaCalendarCheck,
    date: "2026-05-03",
    title: "Standard Reg. Ends",
    description: "Standard registration phase closes.",
  },
  {
    icon: FaCalendarCheck,
    date: "2026-05-17",
    title: "Late Reg. Ends",
    description: "Final deadline for all registrations.",
  },
  {
    icon: FaCloudArrowUp,
    date: "2026-06-05",
    title: "Submission Deadline",
    description: "Project upload portal closes strictly at deadline.",
  },
  {
    icon: FaTrophy,
    date: "2026-08-16",
    title: "Result Announcement",
    description: "Winners and honorable mentions are revealed.",
  },
];

const formatDate = (dateString) => {
  const options = { month: "short", day: "numeric", year: "numeric" };
  return new Date(dateString).toLocaleDateString("en-US", {
    ...options,
  });
};

export default function CompetitionTimeline() {
  const [events, setEvents] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const now = new Date();
    // Normalize today to start of day for accurate comparison
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const startDate = new Date(timelineEvents[0].date);
    const endDate = new Date(timelineEvents[timelineEvents.length - 1].date);

    const totalDuration = endDate.getTime() - startDate.getTime();
    const elapsedDuration = now.getTime() - startDate.getTime();

    let currentProgress = 0;
    if (totalDuration > 0) {
      currentProgress = Math.max(
        0,
        Math.min(1, elapsedDuration / totalDuration),
      );
    }
    setProgress(currentProgress);

    const activeIndex = timelineEvents.findIndex(
      (event) => new Date(event.date).getTime() >= today.getTime(),
    );

    const eventsWithStatus = timelineEvents.map((event, index) => {
      // If all dates passed, everything is completed
      if (activeIndex === -1) return { ...event, status: "completed" };
      if (index < activeIndex) return { ...event, status: "completed" };
      if (index === activeIndex) return { ...event, status: "active" };
      return { ...event, status: "upcoming" };
    });
    setEvents(eventsWithStatus);
  }, []);

  // --- THEME UPDATE: Dark Studio (Amber/Dark Gray) ---
  const getStatusStyles = (status) => {
    switch (status) {
      case "completed":
        return {
          dot: "bg-[#d97706] ring-4 ring-[#d97706]/20", // Amber with subtle ring
          text: "text-[#d97706]",
          line: "bg-[#d97706]",
        };
      case "active":
        return {
          dot: "bg-white ring-4 ring-white/20", // White Contrast
          text: "text-white",
          line: "bg-gray-600",
        };
      default:
        return {
          dot: "bg-gray-700",
          text: "text-gray-500",
          line: "bg-gray-700",
        };
    }
  };

  return (
    // Background updated to Dark Gray (#111827)
    <div className="bg-[#111827] w-full sm:px-6 lg:px-8 font-sans border-b border-gray-800">
      <div className="w-full py-20 px-8 md:px-24 mx-auto max-w-screen-xl overflow-hidden">
        <h2 className="text-3xl font-extrabold text-white text-left mb-10 font-inter">
          Competition Timeline
        </h2>

        {/* --- MOBILE STEPPER VIEW --- */}
        <div className="md:hidden">
          <div className="relative">
            {events.map((event, index) => {
              const styles = getStatusStyles(event.status);
              const isLast = index === events.length - 1;
              return (
                <div
                  key={index}
                  className="relative flex items-start pl-10 pb-12"
                >
                  {!isLast && (
                    <div
                      className={`absolute left-[9px] top-5 h-full w-0.5 ${styles.line}`}
                    ></div>
                  )}
                  <div
                    className={`absolute left-2.5 top-2.5 -translate-x-1/2 w-5 h-5 rounded-full z-10 ${styles.dot}`}
                  ></div>
                  <div className="pl-4">
                    <p className={`font-bold text-lg ${styles.text}`}>
                      {formatDate(event.date)}
                    </p>
                    <h3 className="font-bold text-gray-200 mt-1 text-lg">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- DESKTOP HORIZONTAL VIEW --- */}
        <div className="hidden md:block">
          <div className="relative pt-10 pb-24">
            <div className="relative w-full px-6">
              {/* Base Line */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 bg-gray-700 rounded-full"></div>

              {/* Active Progress Line (Amber) */}
              <div
                className="absolute top-1/2 -translate-y-1/2 left-0 h-1 bg-[#d97706] rounded-full transition-all duration-1000 ease-out"
                style={{ width: `calc(100% * ${progress})` }}
              ></div>

              <div className="relative flex justify-between">
                {events.map((event, index) => {
                  const styles = getStatusStyles(event.status);
                  return (
                    <div
                      key={index}
                      className="relative flex-1 text-center group z-10"
                    >
                      {/* Timeline Dot */}
                      <div
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full ${styles.dot} transition-transform duration-300 group-hover:scale-125 cursor-pointer shadow-md`}
                      >
                        {/* Hover Tooltip - Dark Theme */}
                        <div className="absolute bottom-full mb-5 w-56 p-4 bg-[#1f2937] border border-gray-700 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none -translate-x-1/2 left-1/2 z-20 translate-y-2 group-hover:translate-y-0">
                          <p className="font-bold text-white text-sm mb-1">
                            {event.title}
                          </p>
                          <p className="text-xs text-gray-400 leading-snug">
                            {event.description}
                          </p>
                          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-[#1f2937]"></div>
                        </div>
                      </div>

                      {/* Date (Top) */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-40 mb-6">
                        <p
                          className={`font-bold text-sm uppercase tracking-wide ${styles.text}`}
                        >
                          {formatDate(event.date)}
                        </p>
                      </div>

                      {/* Title (Bottom) */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-40 mt-6">
                        <p className="text-base font-semibold text-gray-400 group-hover:text-white transition-colors">
                          {event.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* --- FOOTER NOTE --- */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 text-center text-sm text-gray-500 mt-2">
          <FaClock className="text-[#d97706] mb-1 md:mb-0" />
          <span>
            All deadlines are scheduled at <b>11:59 PM IST</b> (Indian Standard
            Time)
          </span>
        </div>
      </div>
    </div>
  );
}
