"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaInstagram, FaYoutube } from "react-icons/fa";

export default function RegistrationPopup({ onClose }) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    const showTime = new Date("2025-07-12T01:30:00Z");
    const now = new Date();
    if (now >= showTime) setShouldShow(true);
  }, []);

  if (!shouldShow) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-gray-200 animate-popup flex flex-col justify-between max-h-[90vh] overflow-hidden">
        {/* Top Glow Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-400 animate-glow rounded-t-2xl" />

        {/* Main Content */}
        <div className="p-6 md:p-8 flex flex-col gap-6 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
              🎓 Final Jury Completed
            </h2>
          </div>

          {/* Info */}
          <div className="text-sm md:text-base text-gray-700 space-y-2 leading-relaxed">
            <p>
              Thank you to all teams and jury members for participating in{" "}
              <strong>The Social Hub</strong>.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Results Announcement:</strong>{" "}
                <span className="inline-block text-xs font-medium bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  30th July 2025
                </span>
              </li>
            </ul>
          </div>

          {/* Embedded Video */}
          <div className="w-full rounded-lg overflow-hidden border shadow-md aspect-video">
            <iframe
              src="https://www.youtube.com/embed/OCSXf1m_WH8"
              title="DiscoverArch Jury - The Social Hub"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t pt-4">
            <div className="flex gap-3">
              <a
                href="https://instagram.com/discoverarch"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg text-sm font-medium transition"
              >
                <FaInstagram />
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@discoverarch"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition"
              >
                <FaYoutube />
                YouTube
              </a>
            </div>
            <Link
              href="/contact"
              className="text-sm text-blue-600 hover:text-blue-800 underline"
            >
              Contact Us
            </Link>
          </div>

          {/* Email Info */}
          <p className="text-xs text-center text-gray-500">
            Or email us at{" "}
            <a
              href="mailto:contact.discoverarch@gmail.com"
              className="text-blue-600 underline"
            >
              contact.discoverarch@gmail.com
            </a>
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl text-gray-400 hover:text-gray-700 transition"
          aria-label="Close popup"
        >
          &times;
        </button>

        {/* Animations */}
        <style jsx>{`
          @keyframes popup {
            from {
              transform: scale(0.95);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }

          .animate-popup {
            animation: popup 0.25s ease-out forwards;
          }

          @keyframes glowPulse {
            0%,
            100% {
              box-shadow: 0 0 6px #6366f1, 0 0 12px #ec4899, 0 0 16px #fde047;
            }
            50% {
              box-shadow: 0 0 10px #6366f1, 0 0 16px #ec4899, 0 0 22px #fde047;
            }
          }

          .animate-glow {
            animation: glowPulse 2.5s ease-in-out infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
