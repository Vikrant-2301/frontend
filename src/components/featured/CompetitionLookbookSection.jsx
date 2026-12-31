"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  RotateCcw,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

/**
 * Safely parse one or multiple student names (array, comma-separated, "&", or "and").
 */
function parseNames(studentName) {
  if (!studentName) return [];
  if (Array.isArray(studentName)) {
    return studentName.map((s) => String(s).trim()).filter(Boolean);
  }
  return String(studentName)
    .split(/,|&|\band\b/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

function getAwardDot(heading = "") {
  const h = heading.toLowerCase();
  if (h.includes("first") || h.includes("1st")) return "bg-amber-400";
  if (h.includes("second") || h.includes("2nd")) return "bg-slate-400";
  if (h.includes("third") || h.includes("3rd")) return "bg-orange-400";
  if (h.includes("public choice")) return "bg-emerald-500";
  return "bg-blue-500";
}

/* ── Bulletproof Full-Screen Architectural Sheet Lightbox Viewer ──────────── */
function FullScreenSheetViewer({
  post,
  competitionTitle,
  competitionYear,
  competitionSlug,
  onClose,
}) {
  const images = React.useMemo(() => {
    const arr = Array.isArray(post?.imgSrc) ? post.imgSrc : post?.imgSrc ? [post.imgSrc] : [];
    return arr.filter(Boolean);
  }, [post]);

  const [sheetIdx, setSheetIdx] = React.useState(0);
  const [zoom, setZoom] = React.useState(1);
  const touchStartX = React.useRef(null);

  const names = parseNames(post?.studentName);

  const prev = React.useCallback(() => {
    setZoom(1);
    setSheetIdx((i) => (i - 1 + images.length) % Math.max(1, images.length));
  }, [images.length]);

  const next = React.useCallback(() => {
    setZoom(1);
    setSheetIdx((i) => (i + 1) % Math.max(1, images.length));
  }, [images.length]);

  // Preload adjacent sheets for instantaneous switching
  React.useEffect(() => {
    if (typeof window === "undefined" || images.length <= 1) return;
    [images[(sheetIdx + 1) % images.length], images[(sheetIdx - 1 + images.length) % images.length]].forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [images, sheetIdx]);

  React.useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && images.length > 1) prev();
      if (e.key === "ArrowRight" && images.length > 1) next();
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
      if (e.key === "-") setZoom((z) => Math.max(1, +(z - 0.5).toFixed(2)));
      if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, prev, next, images.length]);

  const handleTouchStart = (e) => {
    if (zoom > 1) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (zoom > 1 || touchStartX.current === null || images.length <= 1) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (dx > 50) prev();
    else if (dx < -50) next();
  };

  if (!post || !images.length) return null;

  const currentSrc = images[sheetIdx] || images[0];
  const detailHref =
    competitionSlug && post.slug ? `/featured/${competitionSlug}/${post.slug}` : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-label={post.heading || "Portfolio Sheets"}
      className="fixed inset-0 z-[200] flex flex-col w-screen h-[100dvh] text-white overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 85% 65% at 50% 25%, #0c1a3d 0%, #03091b 58%, #01040c 100%)",
      }}
    >
      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Crisp Single Top Bar (never collides with page navbar or cuts off headings) */}
      <header className="relative z-20 flex items-center justify-between gap-3 px-4 sm:px-6 h-16 border-b border-white/10 bg-[#02091a]/92 backdrop-blur-xl flex-shrink-0">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300 truncate">
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${getAwardDot(post.heading)}`} />
              {post.heading || `${competitionTitle} ${competitionYear}`}
            </span>
            <span className="text-[10px] font-mono text-slate-400 flex-shrink-0">
              {sheetIdx + 1} / {images.length}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-white truncate">
            {names.join(" · ")}
            {post.college && (
              <span className="hidden sm:inline text-slate-400 font-normal">
                {" "}
                — {post.college}
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* Zoom Controls */}
          <div className="hidden sm:flex items-center gap-0.5 rounded-full border border-white/15 bg-white/[0.06] px-1.5 py-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(2)))}
              aria-label="Zoom out"
              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono tabular-nums px-1.5 text-slate-200 min-w-[42px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)))}
              aria-label="Zoom in"
              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full-screen viewer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#02091a] hover:bg-blue-100 px-3.5 sm:px-4 py-2 text-xs font-bold shadow-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2.4} />
            <span>Close</span>
          </button>
        </div>
      </header>

      {/* Main Responsive Stage (always fits perfectly between header & bottom strip) */}
      <div
        className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-2 sm:px-14 py-3 sm:py-5 overflow-auto"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => {
          if (e.target === e.currentTarget && zoom === 1) onClose();
        }}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={prev}
            aria-label="Previous sheet"
            className="hidden sm:flex absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/15 bg-[#02091a]/80 hover:bg-white hover:text-[#02091a] items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div
          className={`flex items-center justify-center ${
            zoom === 1 ? "w-full h-full" : "p-6"
          }`}
          onDoubleClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
        >
          <img
            key={currentSrc}
            src={currentSrc}
            alt={`${post.heading} - ${names.join(", ")} (Sheet ${sheetIdx + 1})`}
            draggable={false}
            className={`rounded-lg shadow-[0_24px_80px_rgba(0,0,0,0.65)] select-none transition-all duration-200 ${
              zoom === 1
                ? "max-w-full max-h-full w-auto h-auto object-contain cursor-zoom-in"
                : "max-w-none cursor-zoom-out"
            }`}
            style={
              zoom > 1
                ? {
                    width: `${zoom * 100}%`,
                    height: "auto",
                  }
                : undefined
            }
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={next}
            aria-label="Next sheet"
            className="hidden sm:flex absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/15 bg-[#02091a]/80 hover:bg-white hover:text-[#02091a] items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip + Mobile Nav */}
      <footer className="relative z-20 flex flex-col gap-2 px-4 py-3 border-t border-white/10 bg-[#02091a]/92 backdrop-blur-xl flex-shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-0.5">
            {images.map((src, i) => {
              const active = i === sheetIdx;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setSheetIdx(i);
                  }}
                  className={`relative h-12 sm:h-14 w-16 sm:w-24 rounded-lg overflow-hidden border transition-all flex-shrink-0 cursor-pointer ${
                    active
                      ? "border-blue-400 ring-2 ring-blue-400/50 scale-105 opacity-100"
                      : "border-white/15 opacity-50 hover:opacity-90"
                  }`}
                >
                  <img
                    src={src}
                    alt={`Sheet ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}

        <div className="flex sm:hidden items-center justify-between gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={images.length <= 1}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <span className="text-[11px] font-mono text-slate-300 tabular-nums">
            {sheetIdx + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={next}
            disabled={images.length <= 1}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-35 cursor-pointer"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </motion.div>
  );
}

/* ── Main Exhibition Archive Component ─────────────────────────────────────── */
export function CompetitionLookbookSection({
  posts = [],
  competitionTitle,
  competitionYear = "2025",
  competitionSlug,
  light = false,
}) {
  const [activeIndex, setActiveIndex] = React.useState(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!posts.length) return null;

  const activePost = activeIndex !== null ? posts[activeIndex] : null;

  return (
    <section className="relative z-10 w-full py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          className={`mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b ${
            light ? "border-slate-200/80" : "border-white/10"
          }`}
        >
          <div>
            <p
              className={`text-[10.5px] font-semibold uppercase tracking-[0.26em] mb-2 ${
                light ? "text-blue-700" : "text-blue-400"
              }`}
            >
              Official Winning Archive
            </p>
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight ${
                light ? "text-slate-900" : "text-white"
              }`}
            >
              Winning{" "}
              <span className="text-slate-400 font-normal">Portfolios</span>
            </h2>
          </div>
          <p className={`text-xs sm:text-sm ${light ? "text-slate-500" : "text-slate-400"}`}>
            Click any entry to view sheets in full screen
          </p>
        </div>

        {/* Clean Uncropped Gallery Grid — Zero badges overlapping artwork! */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => {
            const images = (Array.isArray(post.imgSrc) ? post.imgSrc : [post.imgSrc]).filter(Boolean);
            const coverImg = images[0];
            const names = parseNames(post.studentName);
            const isTeam = names.length > 1;
            const awardDot = getAwardDot(post.heading);

            return (
              <motion.article
                key={post.slug || idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col h-full rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                  light
                    ? "bg-white border-slate-200/90 shadow-[0_8px_24px_-16px_rgba(2,9,26,0.12)] hover:border-blue-300 hover:shadow-[0_20px_42px_-18px_rgba(37,99,235,0.18)]"
                    : "bg-white/[0.03] border-white/10 backdrop-blur-xl hover:border-blue-400/40"
                }`}
              >
                {/* Uncropped Exhibition Frame (Zero overlaid badges blocking poster text!) */}
                <div
                  className={`relative w-full aspect-[4/3] overflow-hidden p-3 flex items-center justify-center border-b ${
                    light
                      ? "bg-slate-100/75 border-slate-100"
                      : "bg-slate-900/70 border-white/10"
                  }`}
                >
                  {coverImg ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={coverImg}
                        alt={`${post.heading || "Winning Project"} — ${names.join(", ")}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">Preview unavailable</span>
                  )}

                  {/* Subtle hover fullscreen cue */}
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#02091a]/85 border border-white/15 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <Maximize2 className="w-3 h-3" /> Full screen
                  </span>
                </div>

                {/* Clean Structured Caption BELOW Artwork */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    {/* Award Pill + Sheet Count Row */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          light ? "text-slate-700" : "text-slate-300"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${awardDot}`} />
                        <span className="truncate">{post.heading || `Entry ${idx + 1}`}</span>
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border flex-shrink-0 ${
                          light
                            ? "bg-slate-50 border-slate-200 text-slate-500"
                            : "bg-white/[0.06] border-white/15 text-slate-300"
                        }`}
                      >
                        <Layers className="w-2.5 h-2.5" />
                        {images.length}
                      </span>
                    </div>

                    {/* Single or Multiple Team Member Names */}
                    <div>
                      {isTeam && (
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-medium mb-1 ${
                            light ? "text-blue-700" : "text-blue-400"
                          }`}
                        >
                          <Users className="w-3 h-3" /> Team of {names.length}
                        </span>
                      )}
                      <h3
                        className={`text-base font-semibold leading-snug tracking-tight ${
                          light ? "text-slate-900" : "text-white"
                        }`}
                      >
                        {names.join(", ") || post.heading || "Featured Entry"}
                      </h3>
                    </div>

                    {post.college && (
                      <p
                        className={`text-xs leading-relaxed ${
                          light ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        {post.college}
                      </p>
                    )}
                  </div>

                  {/* Clean Unified Action Footer */}
                  <div
                    className={`pt-3.5 border-t flex items-center justify-between gap-2 text-xs ${
                      light ? "border-slate-100" : "border-white/10"
                    }`}
                  >
                    <span
                      className={`font-medium truncate ${
                        light ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {competitionTitle} · {competitionYear}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold flex-shrink-0 transition-colors ${
                        light
                          ? "text-slate-900 group-hover:text-blue-700"
                          : "text-white group-hover:text-blue-300"
                      }`}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      View Project
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Sheet Lightbox Viewer portaled to document.body above navbar */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activePost && (
              <FullScreenSheetViewer
                post={activePost}
                competitionTitle={competitionTitle}
                competitionYear={competitionYear}
                competitionSlug={competitionSlug}
                onClose={() => setActiveIndex(null)}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

export default CompetitionLookbookSection;
