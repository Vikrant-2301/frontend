"use client";
import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { toPng } from "html-to-image";
import {
  CheckCircleIcon,
  ClipboardDocumentIcon,
  ClipboardDocumentCheckIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";

const RegistrationSuccess = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <p className="text-xl font-semibold text-gray-600">
            Loading your registration details...
          </p>
        </div>
      }
    >
      <RegistrationSuccessContent />
    </Suspense>
  );
};

const RegistrationSuccessContent = () => {
  const [teamId, setTeamId] = useState("");
  const [projectTitle, setProjectTitle] = useState("Student Project Awards 2025");
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const ticketRef = useRef(null);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const paymentId = searchParams.get("paymentid");
    const titleParam = searchParams.get("projecttitle");

    if (titleParam) {
      setProjectTitle(decodeURIComponent(titleParam).replace(/\+/g, " "));
    }

    const formatTeamId = (id) => {
      if (!id) return "ARCHI_XYZ123";
      const cleanedId = id.replace(/^(pay_|free_reg_)/, "");
      return `ARCHI_${cleanedId.toUpperCase()}`;
    };

    setTeamId(formatTeamId(paymentId));
  }, []);

  const formattedDateTime = new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const handleCopy = () => {
    if (!teamId) return;
    navigator.clipboard.writeText(teamId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  // --- NEW BULLETPROOF DOWNLOAD FUNCTION ---
  const handleDownload = async () => {
    const elementToCapture = ticketRef.current;
    if (!elementToCapture) return;

    setIsDownloading(true);

    // 1. Create a wrapper and clone the element to isolate it
    const wrapper = document.createElement('div');
    // Position it off-screen
    wrapper.style.position = 'absolute';
    wrapper.style.left = '-9999px';
    wrapper.style.top = '0';
    // Set a fixed width to ensure the layout is correct
    wrapper.style.width = `${elementToCapture.offsetWidth}px`;

    const clone = elementToCapture.cloneNode(true);
    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    try {
      // 2. Run toPng on the CLONED element
      const dataUrl = await toPng(clone, {
        cacheBust: true,
        pixelRatio: 2.5,
      });

      // 3. Trigger the download
      const link = document.createElement("a");
      link.download = `DiscoverArch-Pass-${teamId}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to download image", err);
    } finally {
      // 4. IMPORTANT: Clean up by removing the wrapper from the DOM
      document.body.removeChild(wrapper);
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 px-4 py-12 font-sans">
      <div className="w-full max-w-xl text-center">
        <CheckCircleIcon className="w-12 h-12 sm:w-14 sm:h-14 text-green-500 mx-auto" />
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-3">
          Registration Complete!
        </h1>
        <p className="text-slate-600 mt-1.5 text-base">
          Thank you for joining. Please save your unique Archi Code below.
        </p>

        <div
          ref={ticketRef}
          className="bg-white rounded-2xl shadow-lg border border-slate-200/80 mt-6 text-left overflow-hidden"
        >
          <div className="p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-800">
                  {projectTitle}
                </h2>
                <p className="text-sm text-slate-500">DiscoverArch Competition</p>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 7L12 12M12 12L22 7M12 12V22M12 2V12L7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                DiscoverArch
              </div>
            </div>

            <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
              <label htmlFor="archiCode" className="text-xs font-medium text-slate-600">
                Your Unique Archi Code
              </label>
              <div className="flex items-center gap-2 sm:gap-4 mt-1">
                <input
                  id="archiCode"
                  type="text"
                  readOnly
                  value={teamId}
                  className="w-full p-0 bg-transparent text-lg sm:text-xl md:text-2xl font-bold text-blue-900 font-mono tracking-tight sm:tracking-wide border-none focus:ring-0"
                />
                <button
                  onClick={handleCopy}
                  title="Copy Code"
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition flex-shrink-0"
                >
                  {isCopied ? (
                    <ClipboardDocumentCheckIcon className="w-5 h-5 text-green-500" />
                  ) : (
                    <ClipboardDocumentIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-50/70 border-t-2 border-dashed border-slate-300 px-5 sm:px-6 py-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-500 gap-1">
              <p>
                <strong>Registered On:</strong> {formattedDateTime}
              </p>
              <p>
                Status:{" "}
                <span className="font-semibold text-green-600 bg-green-100 py-0.5 px-2 rounded-full">
                  Registered
                </span>
              </p>
            </div>
          </div>
        </div>
        
        {isCopied && (
          <p className="text-green-600 text-sm mt-2 text-center transition-opacity duration-300">
            Copied to clipboard!
          </p>
        )}

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-black transition-all disabled:bg-slate-400 disabled:cursor-not-allowed text-sm"
          >
            <ArrowDownTrayIcon className="w-5 h-5" />
            {isDownloading ? "Downloading..." : "Download Pass (.png)"}
          </button>

          <Link href="/" className="w-full">
            <button className="w-full px-5 py-3 bg-white text-slate-800 font-semibold rounded-lg border border-slate-300 shadow-sm hover:bg-slate-100 transition-all text-sm">
              Go to Homepage
            </button>
          </Link>
        </div>

        <p className="text-slate-500 mt-6 text-xs max-w-md mx-auto">
          A confirmation email has been sent. If you don't see it,
          check your spam folder or contact us at{" "}
          <a
            href="mailto:contact.discoverarch@gmail.com"
            className="text-blue-700 font-semibold hover:underline"
          >
            contact.discoverarch@gmail.com
          </a>.
        </p>
      </div>
    </div>
  );
};

export default RegistrationSuccess;