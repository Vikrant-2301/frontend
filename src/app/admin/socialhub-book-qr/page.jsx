"use client";
// src/app/admin/socialhub-book-qr/page.jsx
// Admin-only page that renders ALL Social Hub QR codes in a print-friendly grid.
// Use browser Print (Ctrl+P) to generate a PDF or print the page.
// Each QR card links to: https://www.discoverarch.org/featured/socialhub/[slug]

import { useRef } from "react";
import { Printer, Download, ArrowLeft } from "lucide-react";
import Link from "next/link";
import BookQRCode from "@/components/competitions/socialhub/BookQRCode";
import { bookProjects, getProjectUrl, bookMeta } from "@/data/socialhubBookData";

export default function AdminSocialHubQRPage() {
  const printRef = useRef(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">

      {/* ── Screen-only header ─────────────────────────────────────────── */}
      <div className="print:hidden sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Link
            href="/competitions/socialhub/book"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Book Page
          </Link>
          <div className="w-px h-5 bg-slate-200" />
          <div>
            <h1 className="text-base font-bold text-slate-900">QR Code Admin — Social Hub</h1>
            <p className="text-xs text-slate-400">{bookProjects.length} total projects · {bookProjects.filter(p => p.type === "qr").length} QR-only · {bookProjects.filter(p => p.type === "book").length} in book</p>
          </div>
        </div>
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-slate-700 transition-all duration-200 shadow-md"
        >
          <Printer className="w-4 h-4" />
          Print / Export PDF
        </button>
      </div>

      {/* ── Print area ─────────────────────────────────────────────────── */}
      <div ref={printRef} className="p-8">

        {/* Print header */}
        <div className="mb-10 pb-6 border-b border-slate-200 print:mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-1">DiscoverArch Publication — Admin Reference</p>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {bookMeta.title} — QR Code Directory
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl">
            This document contains all QR codes for The Social Hub publication. Each QR code links to the full project page on discoverarch.org. Print this page and insert QR cards into the relevant sections of the physical book.
          </p>
          <div className="mt-3 flex gap-6 text-xs text-slate-400">
            <span>Published: <strong className="text-slate-600">{bookMeta.publishedYear}</strong></span>
            <span>Publisher: <strong className="text-slate-600">{bookMeta.publisher}</strong></span>
            <span>Edition: <strong className="text-slate-600">{bookMeta.edition}</strong></span>
          </div>
        </div>

        {/* ── Book projects (shown for reference, marked as "IN BOOK") ── */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-slate-200" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-amber-600 px-2">
              Prize Winners — Featured in the Physical Book
            </h3>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 print:grid-cols-3">
            {bookProjects
              .filter((p) => p.type === "book")
              .map((project) => (
                <div
                  key={project.slug}
                  className="flex flex-col items-center p-5 bg-amber-50 border-2 border-amber-200 rounded-2xl"
                >
                  <span className="mb-3 inline-block px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-amber-700 bg-amber-100 border border-amber-300 rounded-full">
                    {project.label} · Book Page {project.bookPage}
                  </span>
                  <BookQRCode
                    url={getProjectUrl(project.slug)}
                    projectName={project.heading}
                    studentName={project.studentName}
                    college={project.college}
                    label={null}
                    showDownload={false}
                    size={140}
                  />
                  <div className="mt-3 text-center">
                    <p className="text-[10px] text-slate-400 break-all font-mono">{getProjectUrl(project.slug)}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* ── QR-only projects ──────────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-slate-200" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-teal-600 px-2">
              Special Mentions — QR Code Only
            </h3>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 print:grid-cols-4">
            {bookProjects
              .filter((p) => p.type === "qr")
              .map((project) => (
                <div
                  key={project.slug}
                  className="flex flex-col items-center p-5 bg-white border border-slate-200 rounded-2xl shadow-sm"
                >
                  <BookQRCode
                    url={getProjectUrl(project.slug)}
                    projectName={project.heading}
                    studentName={project.studentName}
                    college={project.college}
                    label={project.label}
                    showDownload={false}
                    size={140}
                  />
                  <div className="mt-3 text-center">
                    <p className="text-[9px] text-slate-400 break-all font-mono">{getProjectUrl(project.slug)}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Print footer */}
        <div className="mt-12 pt-6 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400">
            Generated by DiscoverArch Admin · {bookMeta.title} {bookMeta.publishedYear} · {bookProjects.length} projects total
          </p>
          <p className="text-[10px] text-slate-300 mt-1">Base URL: https://www.discoverarch.org/featured/socialhub/[slug]</p>
        </div>
      </div>

      {/* ── Print styles ────────────────────────────────────────────────── */}
      <style jsx global>{`
        @media print {
          @page {
            margin: 1cm;
            size: A4;
          }
          body {
            background: white !important;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
