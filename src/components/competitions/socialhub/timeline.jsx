"use client";
import { useState, useEffect } from "react";
import { FaInfoCircle } from "react-icons/fa";

const timelineSteps = [
  {
    label: "Competition Start",
    date: new Date("2025-03-10"),
    id: "start",
    description: "The competition officially starts.",
  },
  {
    label: "Early Registration End",
    date: new Date("2025-04-15"),
    id: "earlyRegEnd",
    description: "Last day for early registration.",
  },
  {
    label: "Standard Registration End",
    date: new Date("2025-06-01"),
    id: "standardRegEnd",
    description: "Last day for standard registration.",
  },
  {
    label: "Late Registration End",
    date: new Date("2025-06-15"),
    id: "lateRegEnd",
    description: "Last day for late registration.",
  },
  {
    label: "Submission",
    date: new Date("2025-06-25"),
    id: "submission",
    description: "Deadline for project submission.",
  },
  {
    label: "Result",
    date: new Date("2025-07-30"),
    id: "result",
    description: "Announcement of results.",
  },
];

export default function TimelineBar() {
  const [currentProgress, setCurrentProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      const now = new Date();
      const startDate = timelineSteps[0].date;
      const endDate = timelineSteps[timelineSteps.length - 1].date;

      // Calculate the percentage of progress
      const progress = Math.min(
        Math.max((now - startDate) / (endDate - startDate), 0),
        1
      );
      setCurrentProgress(progress);
    };

    calculateProgress();
    const interval = setInterval(calculateProgress, 60000); // Recalculate every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-20 px-8 md:px-24 mx-auto max-w-screen-xl overflow-hidden">
      {/* Heading */}
      <h2 className="text-2xl font-bold text-left mb-4">
        Competition Timeline
      </h2>

      {/* Progress bar */}
      <div className="relative w-full h-4 bg-gray-300 rounded-full mb-4">
        <div
          className="absolute top-0 left-0 h-4 bg-blue-900 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${currentProgress * 100}%` }}
        ></div>
      </div>

      {/* Timeline points */}
      <div className="flex justify-between mt-2 flex-wrap gap-6 md:flex-nowrap">
        {timelineSteps.map((step, index) => {
          const isPast = new Date() > step.date;
          const isCurrent =
            new Date().toDateString() === step.date.toDateString();
          return (
            <div
              key={step.id}
              className={`relative text-center flex flex-col items-center group ${
                isPast ? "text-gray-500" : "text-black"
              } ${isCurrent ? "text-blue-900 font-bold" : ""}`}
            >
              {/* Label with Icon */}
              <div className="flex items-center space-x-2">
                <span
                  className={`text-xs md:text-sm md:block ${
                    isCurrent ? "text-blue-900 font-bold" : "text-black"
                  } md:whitespace-nowrap md:max-w-none md:overflow-visible md:text-ellipsis hidden`}
                  style={{
                    maxWidth: "200px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {step.label}
                </span>

                {/* Info Icon */}
                <div
                  className={`w-4 h-4 flex items-center justify-center rounded-full border-2 group-hover:border-blue-900 group-hover:bg-white transition-colors duration-300`}
                >
                  <FaInfoCircle
                    className={`text-base ${
                      isCurrent ? "text-blue-900" : "text-gray-700"
                    }`}
                  />
                </div>
              </div>

              {/* Tooltip */}
              <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 p-2 w-48 bg-white text-black border border-gray-300 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <p className="text-xs md:text-sm">{step.description}</p>
                <p className="text-xs md:text-sm font-semibold">
                  {step.date.toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
