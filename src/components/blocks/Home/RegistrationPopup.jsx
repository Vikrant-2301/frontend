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

    // Lock scroll when popup mounts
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

      // Restore scroll when popup unmounts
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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 sm:px-6">
      <div
        ref={containerRef}
        className="relative w-full max-w-md rounded-xl bg-white p-6 sm:p-8 shadow-2xl transition-all duration-300 ease-in-out"
      >
        <button
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 text-xl font-semibold text-gray-400 hover:text-gray-600"
        >
          &times;
        </button>

        <h2 className="text-center text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
          The Social Hub: Reimagining Community Spaces
        </h2>

        <p className="text-center text-sm sm:text-base font-medium text-blue-600 mb-6">
          Registration closes in{" "}
          <span className="font-semibold">
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m{" "}
            {timeLeft.seconds}s
          </span>
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <Link href="/register" legacyBehavior>
            <a
              onClick={onClose}
              className="w-full text-center rounded-md bg-blue-600 px-4 py-2 font-medium text-white shadow hover:bg-blue-700 transition"
            >
              Register Now
            </a>
          </Link>

          <button
            onClick={handleSubmitNow}
            className="w-full rounded-md border border-gray-300 px-4 py-2 font-medium text-gray-700 shadow-sm hover:bg-gray-100 transition"
          >
            Submit Now
          </button>
        </div>
      </div>
    </div>
  );
}
