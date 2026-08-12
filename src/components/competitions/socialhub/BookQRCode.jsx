"use client";
// src/components/competitions/socialhub/BookQRCode.jsx
// Renders a dynamic QR code for a project URL using the `qrcode` library.
// Supports downloading the QR as PNG.

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Download, ExternalLink } from "lucide-react";

/**
 * @param {string}  url           - The URL to encode into the QR code
 * @param {string}  projectName   - Display name shown below the QR
 * @param {string}  studentName   - Student(s) name
 * @param {string}  college       - College/institution name
 * @param {string}  label         - Badge label (e.g. "Special Mention")
 * @param {boolean} showDownload  - Whether to show a download button
 * @param {number}  size          - Canvas size in px (default 200)
 * @param {string}  className     - Extra class names for wrapper
 */
export default function BookQRCode({
  url,
  projectName,
  studentName,
  college,
  label,
  showDownload = true,
  size = 200,
  className = "",
}) {
  const canvasRef = useRef(null);
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url || !canvasRef.current) return;

    QRCode.toCanvas(canvasRef.current, url, {
      width: size,
      margin: 2,
      color: {
        dark: "#0f172a",  // slate-900
        light: "#f8fafc", // slate-50
      },
      errorCorrectionLevel: "H",
    })
      .then(() => setGenerated(true))
      .catch((err) => {
        console.error("QR generation error:", err);
        setError("Failed to generate QR code");
      });
  }, [url, size]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `qr-${projectName?.toLowerCase().replace(/\s+/g, "-") ?? "project"}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* QR Canvas */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="rounded-xl shadow-lg"
          style={{ width: size, height: size }}
        />
        {!generated && !error && (
          <div
            className="absolute inset-0 rounded-xl bg-slate-100 animate-pulse"
            style={{ width: size, height: size }}
          />
        )}
        {error && (
          <div
            className="absolute inset-0 rounded-xl bg-red-50 flex items-center justify-center text-red-400 text-xs text-center p-2"
            style={{ width: size, height: size }}
          >
            {error}
          </div>
        )}
      </div>

      {/* Label badge */}
      {label && (
        <span className="mt-3 inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-teal-700 bg-teal-50 border border-teal-200 rounded-full">
          {label}
        </span>
      )}

      {/* Project details */}
      {projectName && (
        <p className="mt-2 text-sm font-semibold text-slate-800 text-center leading-tight max-w-[200px]">
          {projectName}
        </p>
      )}
      {studentName && (
        <p className="mt-0.5 text-xs text-slate-500 text-center leading-tight max-w-[200px]">
          {studentName}
        </p>
      )}
      {college && (
        <p className="mt-0.5 text-[10px] text-slate-400 text-center leading-tight max-w-[200px]">
          {college}
        </p>
      )}

      {/* Scan prompt */}
      <p className="mt-2 text-[10px] text-slate-400 italic">Scan to view online</p>

      {/* Download button */}
      {showDownload && (
        <button
          onClick={handleDownload}
          disabled={!generated}
          className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Download className="w-3 h-3" />
          Download QR
        </button>
      )}

      {/* Open link button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-teal-600 hover:text-teal-800 transition-colors"
      >
        <ExternalLink className="w-3 h-3" />
        Open project page
      </a>
    </div>
  );
}
