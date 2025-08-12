"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaInstagram, FaYoutube, FaTrophy, FaAward } from "react-icons/fa";

export default function RegistrationPopup({ onClose }) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Always show for demo; replace with time-based logic if needed
    setShouldShow(true);
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose();
  };

  if (!shouldShow) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in">
      {/* Main Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up grid md:grid-cols-12">
        {/* Left Column - Visual */}
        <div className="hidden md:flex md:col-span-5 flex-col justify-center items-center bg-gradient-to-br from-teal-700 to-teal-900 p-10 text-center">
          <FaTrophy className="text-7xl text-amber-400 drop-shadow-lg mb-5" />
          <h3 className="text-3xl font-semibold text-white leading-tight">
            Results Are Live
          </h3>
          <p className="text-cyan-100 mt-2 text-sm">
            Discover who shined in{" "}
            <span className="italic">The Social Hub</span>.
          </p>
        </div>

        {/* Right Column - Content */}
        <div className="col-span-12 md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-2xl text-slate-400 hover:text-teal-600 transition-colors"
            aria-label="Close popup"
          >
            &times;
          </button>

          {/* Header */}
          <h2 className="text-2xl sm:text-3xl font-bold text-teal-900 mb-4">
            Winners Announced!
          </h2>

          {/* Description */}
          <p className="text-base text-slate-700 mb-5 leading-relaxed">
            The official results for <strong>The Social Hub</strong> are now
            available on our Instagram page.
          </p>

          {/* Awards Section */}
          <div className="space-y-3 p-4 bg-teal-50 rounded-lg border border-teal-100">
            <p className="text-teal-800">
              <FaAward className="inline-block mr-2 text-amber-500" />
              <span className="font-medium">Winners:</span> Congratulations!
              Your work will be featured on our website soon.
            </p>
            <p className="text-teal-800">
              <FaAward className="inline-block mr-2 text-amber-500" />
              <span className="font-medium">All Participants:</span> Thank you
              for your outstanding efforts. Certificates will be sent via email
              shortly.
            </p>
          </div>

          {/* Note */}
          <p className="text-sm text-slate-600 mt-4">
            Keep an eye on your inbox for further updates from our team.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-slate-200">
            <a
              href="https://instagram.com/discoverarch"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-base font-medium transition-all shadow hover:shadow-lg hover:-translate-y-0.5"
            >
              <FaInstagram />
              View on Instagram
            </a>
            <a
              href="https://www.youtube.com/@discoverarch"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-teal-700 rounded-lg text-base font-medium transition-all border border-slate-300 hover:border-teal-400 hover:text-teal-600 hover:bg-teal-50"
            >
              <FaYoutube />
              Watch on YouTube
            </a>
          </div>

          {/* Contact Info */}
          <div className="mt-4 text-center text-xs text-slate-500">
            Need help?{" "}
            <Link
              href="/contact"
              className="text-teal-700 hover:underline font-medium"
            >
              Contact Us
            </Link>{" "}
            or email{" "}
            <a
              href="mailto:contact.discoverarch@gmail.com"
              className="text-teal-700 hover:underline font-medium"
            >
              contact.discoverarch@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }

        @keyframes slide-up {
          from {
            transform: translateY(20px) scale(0.98);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </div>
  );
}
