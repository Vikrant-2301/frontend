"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function RegistrationPopup({ onClose }) {
  const deadline = new Date("2025-06-15T23:59:59");
  const [timeLeft, setTimeLeft] = useState(null);
  const containerRef = useRef(null);

  const getTimeLeft = () => {
    const now = new Date();
    const diff = deadline - now;
    if (diff <= 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds };
  };

  useEffect(() => {
    setTimeLeft(getTimeLeft());

    const timer = setInterval(() => {
      const newTimeLeft = getTimeLeft();
      setTimeLeft(newTimeLeft);
      if (!newTimeLeft) clearInterval(timer);
    }, 1000);

    document.body.style.overflow = "hidden";

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      clearInterval(timer);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, []);

  if (!timeLeft) return null;

  const handleSubmitNow = () => {
    onClose();
    window.open(
      "https://docs.google.com/forms/d/e/1FAIpQLSddhb7eXAt__0KT8hli3-_NNqnupjeqVQx3uqHct7EbNbk9Tg/viewform?usp=header",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 sm:px-6">
      <div
        ref={containerRef}
        className="relative w-full max-w-md animate-pop rounded-xl bg-white p-6 sm:p-8 shadow-2xl transition-all duration-300 ease-in-out"
      >
        <button
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 text-xl font-semibold text-gray-400 hover:text-gray-600"
        >
          &times;
        </button>

        {/* Badge */}
        <div className="flex justify-center">
          <span className="text-sm font-semibold text-red-700 bg-red-100 px-3 py-1 rounded-full uppercase tracking-wide mb-2">
            🔥 Closing Soon
          </span>
        </div>

        <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-800 mb-3">
          Final Hours to Join <br />{" "}
          <span className="text-blue-600">The Social Hub</span>
        </h2>

        <p className="text-center text-sm sm:text-base font-medium text-red-600 mb-6 animate-pulse">
          Registration closes in{" "}
          <span className="font-bold text-black">
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m{" "}
            {timeLeft.seconds}s
          </span>
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-2">
          <Link href="/register" legacyBehavior>
            <a
              onClick={onClose}
              className="w-full text-center rounded-md bg-gradient-to-r from-red-500 to-orange-500 px-4 py-2 font-bold text-white shadow-lg hover:from-red-600 hover:to-orange-600 transition"
            >
              Register Now
            </a>
          </Link>

          <button
            onClick={handleSubmitNow}
            className="w-full rounded-md border border-gray-300 px-4 py-2 font-semibold text-gray-700 hover:bg-gray-100 transition"
          >
            Submit Work
          </button>
        </div>

        <p className="text-xs text-center text-gray-400 mt-2">
          Don’t miss your chance. Time is running out!
        </p>
      </div>

      <style jsx>{`
        @keyframes pop {
          0% {
            transform: scale(0.9);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-pop {
          animation: pop 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
