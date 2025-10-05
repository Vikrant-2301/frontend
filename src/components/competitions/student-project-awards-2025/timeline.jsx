"use client";
import React, { useState, useEffect } from "react";
import {
  FaFlagCheckered,
  FaPenRuler,
  FaCloudArrowUp,
  FaCheckToSlot,
  FaTrophy,
  FaCalendarCheck,
  FaClock,
} from "react-icons/fa6";

// --- Data is correct ---
const timelineEvents = [
  {
    icon: FaFlagCheckered,
    date: "2025-10-12",
    title: "Competition Starts",
    description: "The competition officially begins. Let the creativity flow!",
  },
  {
    icon: FaPenRuler,
    date: "2025-11-15",
    title: "Early Bird Registration Ends",
    description: "Final day to register at a discounted early bird rate.",
  },
  {
    icon: FaPenRuler,
    date: "2025-12-30",
    title: "Standard Registration Ends",
    description: "The deadline for standard registration closes.",
  },
  {
    icon: FaCalendarCheck,
    date: "2026-01-15",
    title: "Late Registration Ends",
    description: "The absolute last chance to register for the competition.",
  },
  {
    icon: FaCloudArrowUp,
    date: "2026-01-20",
    title: "Submission Deadline",
    description: "All project submissions must be finalized and uploaded.",
  },
  {
    icon: FaCheckToSlot,
    date: "2026-03-08",
    title: "Voting Starts",
    description:
      "Public and jury voting period opens for selected submissions.",
  },
  {
    icon: FaCheckToSlot,
    date: "2026-03-18",
    title: "Voting Ends",
    description: "The voting period concludes. Final votes are tallied.",
  },
  {
    icon: FaTrophy,
    date: "2026-04-10",
    title: "Winner Announcement",
    description: "The winners are officially announced and celebrated.",
  },
];

const formatDate = (dateString) => {
  const options = { month: "short", day: "numeric" };
  return new Date(dateString).toLocaleDateString("en-US", {
    ...options,
    timeZone: "UTC",
  });
};

export default function CompetitionTimeline() {
  const [events, setEvents] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const now = new Date();
    const todayUTC = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
    );
    const startDate = new Date(timelineEvents[0].date);
    const endDate = new Date(timelineEvents[timelineEvents.length - 1].date);

    const totalDuration = endDate.getTime() - startDate.getTime();
    const elapsedDuration = todayUTC.getTime() - startDate.getTime();
    let currentProgress = 0;
    if (totalDuration > 0) {
      currentProgress = Math.max(
        0,
        Math.min(1, elapsedDuration / totalDuration)
      );
    }
    setProgress(currentProgress);

    const activeIndex = timelineEvents.findIndex(
      (event) => new Date(event.date).getTime() >= todayUTC.getTime()
    );
    const eventsWithStatus = timelineEvents.map((event, index) => {
      if (activeIndex === -1) return { ...event, status: "completed" };
      if (index < activeIndex) return { ...event, status: "completed" };
      if (index === activeIndex) return { ...event, status: "active" };
      return { ...event, status: "upcoming" };
    });
    setEvents(eventsWithStatus);
  }, []);

  const getStatusStyles = (status) => {
    switch (status) {
      case "completed":
        return {
          dot: "bg-green-600",
          text: "text-green-800",
          line: "bg-green-600",
        };
      case "active":
        return {
          dot: "bg-blue-600",
          text: "text-blue-800",
          line: "bg-gray-300",
        };
      default:
        return {
          dot: "bg-gray-400",
          text: "text-gray-500",
          line: "bg-gray-300",
        };
    }
  };

  return (
    <div className="bg-[#eaffda] w-full sm:px-6 lg:px-8 font-sans">
      <div className="w-full py-20 px-8 md:px-24 mx-auto max-w-screen-xl overflow-hidden">
        <h2 className="text-2xl font-bold text-left mb-4">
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
                      className={`absolute left-5 top-5 h-full w-0.5 ${styles.line}`}
                    ></div>
                  )}
                  <div
                    className={`absolute left-5 top-5 -translate-x-1/2 w-5 h-5 rounded-full z-10 ${styles.dot}`}
                  ></div>
                  <div className="pl-4">
                    <p className={`font-bold text-lg ${styles.text}`}>
                      {formatDate(event.date)}
                    </p>
                    <h3 className="font-semibold text-gray-800 mt-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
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
          <div className="relative pt-10 pb-16">
            <div className="relative w-full px-6">
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-0.5 bg-gray-300"></div>
              <div
                className="absolute top-1/2 -translate-y-1/2 left-0 h-0.5 bg-green-600 transition-all duration-500 ease-out"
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
                      <div
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full ${styles.dot} transition-transform duration-300 group-hover:scale-125`}
                      >
                        <div className="absolute bottom-full mb-4 w-48 p-3 bg-white rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -translate-x-1/2 left-1/2 z-20">
                          <p className="font-bold text-gray-800 text-sm">
                            {event.title}
                          </p>
                          <p className="text-xs text-gray-600">
                            {event.description}
                          </p>
                          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-white"></div>
                        </div>
                      </div>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-full px-1 mb-4">
                        <p className={`font-bold text-base ${styles.text}`}>
                          {formatDate(event.date)}
                        </p>
                      </div>
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-full px-1 mt-4">
                        <p className="text-sm text-gray-600">{event.title}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* --- RELOCATED DEADLINE NOTE (Visible on all devices) --- */}
        <div className="flex justify-center items-center gap-2 text-center text-sm text-gray-500 italic mt-8 border-t border-gray-300 pt-8">
          <FaClock />
          <span>
            All the Deadlines are scheduled at 11:59 pm Indian Standard Time
            (IST)
          </span>
        </div>
      </div>
    </div>
  );
}
