"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { FaInstagram, FaYoutube, FaCalendarPlus } from "react-icons/fa";

export default function RegistrationPopup({ onClose }) {
  const containerRef = useRef(null);
  const [shouldShow, setShouldShow] = useState(false);

  // Show popup from 29 June 2025, 1:30 AM UTC (7:00 AM IST)
  useEffect(() => {
    const showTime = new Date("2025-06-29T01:30:00Z");
    const now = new Date();
    if (now >= showTime) {
      setShouldShow(true);
    }
  }, []);

  useEffect(() => {
    if (!shouldShow) return;

    document.body.style.overflow = "hidden";

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [shouldShow, onClose]);

  const onAnyInteraction = () => {
    onClose();
  };

  const addToCalendar = () => {
    const title = "DiscoverArch - The Social Hub Jury";
    const description = "Join us on YouTube for The Social Hub final jury.";
    const location = "https://www.youtube.com/@discoverarch";
    const start = "20250712T110000Z";
    const end = "20250712T130000Z";

    const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${start}/${end}&details=${encodeURIComponent(
      description
    )}&location=${encodeURIComponent(location)}&sf=true&output=xml`;

    window.open(calendarUrl, "_blank", "noopener,noreferrer");
    onAnyInteraction();
  };

  if (!shouldShow) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-2 sm:px-6 py-4 sm:py-8">
      <div
        ref={containerRef}
        className="relative w-full max-w-4xl animate-pop rounded-2xl bg-white shadow-2xl overflow-hidden"
      >
        {/* Glowing Top Border */}
        <div className="h-2 w-full bg-gradient-to-r from-blue-500 via-pink-500 to-yellow-500 animate-glow" />

        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Left Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-red-700 bg-red-100 px-3 py-1 rounded-full uppercase tracking-wide">
                Submissions Closed
              </span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-800">
                Thank You for Participating!
              </h2>
              <p className="text-gray-600 text-sm italic mt-1">
                We appreciate all the amazing submissions! 💡 We’re looking
                forward to reviewing your creative ideas.
              </p>
            </div>

            <div>
              <p className="text-sm sm:text-base text-gray-700 font-medium">
                Final Jury Date:
              </p>
              <p className="text-lg sm:text-xl font-bold text-blue-600">
                12th July 2025
              </p>
            </div>

            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>
                Shortlisted participants will receive an email after the
                preliminary jury.
              </li>
              <li>Selected students will present their work to the jury.</li>
              <li>
                Jury will be live on{" "}
                <a
                  href="https://www.youtube.com/@discoverarch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                  onClick={onAnyInteraction}
                >
                  our YouTube channel
                </a>
                .
              </li>
            </ul>

            <button
              onClick={addToCalendar}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-md bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 text-sm font-medium shadow-sm transition mt-2"
            >
              <FaCalendarPlus /> Add to Google Calendar
            </button>
          </div>

          {/* Right Section */}
          <div className="flex flex-col justify-center gap-4 sm:pl-4">
            <a
              href="https://instagram.com/discoverarch"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-pink-500 to-yellow-500 px-4 py-3 text-white font-semibold shadow-md hover:from-pink-600 hover:to-yellow-600 transition"
              onClick={onAnyInteraction}
            >
              <FaInstagram size={18} /> Follow us on Instagram
            </a>
            <a
              href="https://www.youtube.com/@discoverarch"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-red-500 to-orange-500 px-4 py-3 text-white font-semibold shadow-md hover:from-red-600 hover:to-orange-600 transition"
              onClick={onAnyInteraction}
            >
              <FaYoutube size={18} /> Subscribe on YouTube
            </a>

            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-md border border-blue-500 px-4 py-3 text-blue-600 font-medium hover:bg-blue-50 transition"
              onClick={onAnyInteraction}
            >
              Contact Us
            </Link>

            <p className="text-xs text-center text-gray-500 mt-2">
              Or email us at{" "}
              <a
                href="mailto:contact.discoverarch@gmail.com"
                className="text-blue-600 underline"
                onClick={onAnyInteraction}
              >
                contact.discoverarch@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-xl font-bold text-gray-400 hover:text-gray-600"
        >
          &times;
        </button>

        {/* Styles */}
        <style jsx>{`
          @keyframes pop {
            0% {
              transform: scale(0.95);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }

          .animate-pop {
            animation: pop 0.35s ease-out forwards;
          }

          @keyframes glowPulse {
            0%,
            100% {
              box-shadow: 0 0 8px 2px rgba(59, 130, 246, 0.4),
                0 0 12px 4px rgba(236, 72, 153, 0.3),
                0 0 20px 6px rgba(253, 224, 71, 0.2);
            }
            50% {
              box-shadow: 0 0 12px 4px rgba(59, 130, 246, 0.6),
                0 0 16px 6px rgba(236, 72, 153, 0.4),
                0 0 24px 8px rgba(253, 224, 71, 0.3);
            }
          }

          .animate-glow {
            animation: glowPulse 2.8s ease-in-out infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
