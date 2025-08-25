"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaTrophy,
  FaCertificate,
  FaAward,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

export default function ModernResultsPopup({ onClose }) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      {/* Main Card Container */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up grid md:grid-cols-5">
        {/* === Left Column: Visual/Branding (Visible on MD screens and up) === */}
        <div className="hidden md:flex md:col-span-2 flex-col justify-center items-center bg-gradient-to-br from-gray-900 to-slate-800 p-10 text-center relative overflow-hidden">
          {/* Subtle background pattern */}
          <div
            className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:24px_24px]"
            style={{
              maskImage:
                "radial-gradient(ellipse at center, white 20%, transparent 70%)",
            }}
          ></div>

          <FaAward className="relative text-7xl text-amber-400 drop-shadow-[0_4px_10px_rgba(251,191,36,0.4)] mb-5" />
          <h3 className="relative text-3xl font-semibold text-white leading-tight z-10">
            Excellence Rewarded
          </h3>
          <p className="relative text-slate-300 mt-2 text-sm z-10">
            The results for <span className="italic">The Social Hub</span> are
            here.
          </p>
        </div>

        {/* === Right Column: Content/Actions === */}
        <div className="col-span-5 md:col-span-3 p-6 sm:p-10 flex flex-col justify-center">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 h-9 w-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-800 transition-all"
            aria-label="Close popup"
          >
            <FaTimes />
          </button>

          <div className="animate-reveal" style={{ animationDelay: "200ms" }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Results are Live!
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              A huge thank you to all participants for their incredible work. We
              are excited to announce the winners and provide certificates for
              all contributors.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {/* Card 1: View Winners */}
            <Link
              href="/featured"
              onClick={handleClose}
              className="group flex items-center justify-between p-5 bg-white rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50 transition-all animate-reveal"
              style={{ animationDelay: "350ms" }}
            >
              <div className="flex items-center gap-4">
                <FaTrophy className="text-2xl text-teal-500" />
                <div>
                  <h4 className="font-semibold text-slate-800">
                    View Winning Projects
                  </h4>
                  <p className="text-sm text-slate-500">
                    A showcase of talent on our featured page.
                  </p>
                </div>
              </div>
              <FaChevronRight className="text-slate-400 group-hover:text-teal-600 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Card 2: Download Certificate */}
            <Link
              href="/competitions/get-certificate"
              onClick={handleClose}
              className="group flex items-center justify-between p-5 bg-white rounded-xl border border-slate-200 hover:border-amber-500 hover:bg-amber-50 transition-all animate-reveal"
              style={{ animationDelay: "500ms" }}
            >
              <div className="flex items-center gap-4">
                <FaCertificate className="text-2xl text-amber-500" />
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Download Certificate
                  </h4>
                  <p className="text-sm text-slate-500">
                    Your contribution recognized.
                  </p>
                </div>
              </div>
              <FaChevronRight className="text-slate-400 group-hover:text-amber-600 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div
            className="mt-8 text-center text-xs text-slate-500 animate-reveal"
            style={{ animationDelay: "600ms" }}
          >
            Need help?{" "}
            <Link
              href="/contact"
              className="font-medium text-teal-700 hover:underline"
            >
              Contact our team
            </Link>
          </div>
        </div>
      </div>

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
            transform: translateY(30px) scale(0.97);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        @keyframes reveal {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-reveal {
          animation: reveal 0.5s ease-out forwards;
          opacity: 0; /* Start hidden */
          animation-fill-mode: forwards; /* Stay visible after animation */
        }
      `}</style>
    </div>
  );
}
