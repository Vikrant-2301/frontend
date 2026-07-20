"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Video Data ─────────────────────────────────────────── */
const videos = [
  {
    id: "0pBNVyynDiA",
    title: "Working of a Good Design",
    author: "Ar. Sangeet Sharma",
    category: "Masterclass",
    type: "Webinar",
    description:
      "A deep-dive masterclass on the principles that separate mediocre design from truly compelling architecture.",
  },
  {
    id: "OCSXf1m_WH8",
    title: "DiscoverArch – Social Hub Jury",
    author: "Jury Panel",
    category: "Competition",
    type: "Jury",
    description:
      "The official jury session for the DiscoverArch Social Hub competition — critique, discourse, and declaration of winners.",
  },
  {
    id: "FjyCjKqhZIU",
    title: "IGBC Green Building 101",
    author: "Ar. Jit Kumar Gupta",
    category: "Sustainability",
    type: "Webinar",
    description:
      "An expert-led session on IGBC green building standards, sustainable design strategies, and climate-conscious architecture.",
  },
  {
    id: "AiDVEtDid58",
    title: "Library Design 101",
    author: "Ar. Manu Chaudhary",
    category: "Design 101",
    type: "Webinar",
    description:
      "From spatial typology to reading flows — everything a student must know when approaching a library design project.",
  },
  {
    id: "Sp7hdeecmVM",
    title: "JURY ARCHITOPIA",
    author: "Grand Jury",
    category: "Competition",
    type: "Jury",
    description:
      "Grand jury deliberations for ARCHITOPIA — witnessing the best student projects evaluated by award-winning practitioners.",
  },
  {
    id: "C48VcMrG3dQ",
    title: "Residence Design 101",
    author: "Dr. Venu Shree",
    category: "Design 101",
    type: "Webinar",
    description:
      "A comprehensive walkthrough of residential design principles, spatial planning, and client-centric thinking.",
  },
  {
    id: "LM4p8NeNr4c",
    title: "DiscoverArch Jury Session",
    author: "Jury Panel",
    category: "Competition",
    type: "Jury",
    description:
      "Live jury session featuring leading architects evaluating and critiquing student competition entries.",
  },
  {
    id: "wX-lTYJA9us",
    title: "DiscoverArch Jury Session",
    author: "Jury Panel",
    category: "Competition",
    type: "Jury",
    description:
      "Live jury session featuring leading architects evaluating and critiquing student competition entries.",
  },
];

const juryCount = videos.filter((v) => v.type === "Jury").length;
const webinarCount = videos.filter((v) => v.type === "Webinar").length;

/* ─── Animation helpers ─────────────────────────────────── */
function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideWords({ text, className }) {
  return (
    <motion.h1
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{
        visible: { transition: { staggerChildren: 0.06, delayChildren: 0 } },
      }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

function Label({ text, dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-[10px] font-bold tracking-[0.26em] uppercase ${
          dark ? "text-blue-400" : "text-blue-700"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

/* ─── Video Card ─────────────────────────────────────────── */
function VideoCard({ video, index, onClick, dark = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(video.id)}
      className="group cursor-pointer"
    >
      <div
        className={`rounded-2xl border overflow-hidden transition-all duration-500 hover:border-blue-500/40 hover:shadow-[0_8px_40px_rgba(37,99,235,0.12)] ${
          dark
            ? "border-white/7 bg-white/3"
            : "border-slate-100 bg-white shadow-sm hover:shadow-blue-100/60"
        }`}
        style={
          dark
            ? { borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.025)", backdropFilter: "blur(20px)" }
            : {}
        }
      >
        {/* Thumbnail */}
        <div className="relative overflow-hidden" style={{ height: "200px" }}>
          <img
            src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
            alt={video.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-70" />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-blue-600/90 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.5)] border border-white/20 scale-75 group-hover:scale-100 transition-transform duration-300">
              <svg className="w-5 h-5 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* Type badge */}
          <div className="absolute top-3 left-3 flex gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-[9px] font-bold tracking-[0.14em] uppercase backdrop-blur-sm border ${
                video.type === "Jury"
                  ? "text-amber-300 bg-amber-500/20 border-amber-500/30"
                  : "text-blue-300 bg-blue-500/20 border-blue-500/30"
              }`}
            >
              {video.type}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-[0.14em] uppercase text-white/70 bg-black/30 border border-white/10 backdrop-blur-sm">
              {video.category}
            </span>
          </div>

          {/* Streamed label */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-500/20 border border-red-500/30 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <span className="text-[9px] font-bold text-red-300 uppercase tracking-wider">Streamed</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3
            className={`text-base font-bold leading-snug mb-1.5 group-hover:text-blue-600 transition-colors duration-300 ${
              dark ? "text-white group-hover:text-blue-300" : "text-slate-900"
            }`}
          >
            {video.title}
          </h3>
          <p className={`text-[11px] mb-3 font-medium ${dark ? "text-blue-500" : "text-blue-700"}`}>
            {video.author}
          </p>
          <p className={`text-xs leading-relaxed line-clamp-2 ${dark ? "text-slate-400" : "text-slate-500"}`}>
            {video.description}
          </p>

          {/* Watch link */}
          <div
            className={`mt-4 flex items-center gap-1.5 text-xs font-semibold group-hover:gap-2.5 transition-all duration-300 ${
              dark ? "text-blue-400" : "text-blue-600"
            }`}
          >
            Watch Session
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTION A — HERO HEADER  (WHITE)
   ═══════════════════════════════════════════════════════════ */
function HeroHeader() {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Soft blue tint */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.55) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.3) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <FadeLine className="mb-8">
          <Label text="DiscoverArch Archive" />
        </FadeLine>

        {/* Two-col header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start pb-14 border-b border-slate-100">
          <SlideWords
            text="Juries, Webinars & Masterclasses — Live, Archived."
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <div className="space-y-5">
            <FadeLine delay={0.15} className="text-slate-500 text-sm md:text-base leading-relaxed">
              Every jury deliberation, every expert-led webinar, and every live masterclass — preserved and
              accessible here in our official archive. Revisit the critiques that shaped award-winning projects
              and the conversations that redefined architectural thinking.
            </FadeLine>
            <FadeLine delay={0.25} className="text-slate-400 text-sm leading-relaxed">
              From design principles to competition verdicts, this is the institutional memory of the
              DiscoverArch community.
            </FadeLine>
          </div>
        </div>

        {/* Stat bento */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-6">
          {/* Large dark quote card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-5 flex flex-col justify-center p-7 rounded-2xl"
            style={{ background: "#02091a", minHeight: "160px" }}
          >
            <div className="text-5xl font-serif opacity-20 text-blue-400 leading-none mb-3 select-none">&ldquo;</div>
            <p className="text-sm text-white/75 leading-relaxed font-light">
              Great critique is the mirror that turns a good student into a great architect.
              Every jury session is a masterclass in itself.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <div className="w-4 h-px bg-blue-600" />
              <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-blue-500">DiscoverArch</span>
            </div>
          </motion.div>

          {/* Stat cells */}
          <div className="md:col-span-4 grid grid-rows-3 gap-3">
            {[
              { n: `${videos.length}`, l: "Sessions Archived" },
              { n: `${juryCount}`, l: "Jury Sessions" },
              { n: `${webinarCount}`, l: "Webinars & Masterclasses" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.08 * i }}
                className="flex items-center justify-between px-5 rounded-xl border border-slate-100 bg-white"
              >
                <span className="text-2xl font-bold text-slate-900">{s.n}</span>
                <span className="text-[10px] text-slate-400 text-right max-w-[100px] leading-tight">{s.l}</span>
              </motion.div>
            ))}
          </div>

          {/* Category strip */}
          <div className="md:col-span-3 grid grid-rows-2 gap-3">
            {[
              { icon: "⚖️", v: "Jury Sessions", d: "Official competition evaluations." },
              { icon: "🎙️", v: "Webinars", d: "Live talks by practicing architects." },
            ].map((item, i) => (
              <motion.div
                key={item.v}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 * i }}
                className="p-5 rounded-xl border border-slate-100 bg-slate-50 flex flex-col gap-2"
              >
                <span className="text-lg">{item.icon}</span>
                <p className="text-sm font-semibold text-slate-800">{item.v}</p>
                <p className="text-[11px] text-slate-400 leading-relaxed">{item.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTION B — JURY SESSIONS  (DARK navy)
   ═══════════════════════════════════════════════════════════ */
function JurySessions({ onPlay }) {
  const juries = videos.filter((v) => v.type === "Jury");
  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#02091a" }}>
      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-12 border-b"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <div>
            <FadeLine className="mb-5">
              <Label text="Competition Archive" dark />
            </FadeLine>
            <SlideWords
              text="Jury Sessions"
              className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-white leading-[1.15]"
            />
          </div>
          <FadeLine delay={0.2} className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
            Watch how world-class architects evaluate and critique student competition entries — a masterclass
            in design thinking every time.
          </FadeLine>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {juries.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} onClick={onPlay} dark />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTION C — WEBINARS & MASTERCLASSES  (WHITE)
   ═══════════════════════════════════════════════════════════ */
function Webinars({ onPlay }) {
  const webinars = videos.filter((v) => v.type === "Webinar");
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.5) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-12 border-b border-slate-100">
          <div>
            <FadeLine className="mb-5">
              <Label text="Learning Archive" />
            </FadeLine>
            <SlideWords
              text="Webinars & Masterclasses"
              className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
            />
          </div>
          <FadeLine delay={0.2} className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0">
            Expert-led sessions on architecture, design thinking, sustainability, and professional practice —
            directly from practicing architects.
          </FadeLine>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {webinars.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} onClick={onPlay} dark={false} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Cinema Modal ───────────────────────────────────────── */
function VideoModal({ videoId, onClose }) {
  return (
    <AnimatePresence>
      {videoId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-8"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-200 group border border-white/10"
          >
            <svg
              className="w-6 h-6 group-hover:rotate-90 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.2)] ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title="Video Player"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main Export ────────────────────────────────────────── */
export default function Gallery() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <>
      <HeroHeader />
      <JurySessions onPlay={setSelectedVideo} />
      <Webinars onPlay={setSelectedVideo} />

      {/* Footer CTA — dark */}
      <section className="relative py-16 overflow-hidden" style={{ background: "#02091a" }}>
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.4),transparent)" }}
        />
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <FadeLine>
            <p className="text-[9px] font-bold tracking-[0.38em] uppercase text-slate-500 mb-4">
              Full YouTube Channel
            </p>
            <a
              href="https://www.youtube.com/@discoverarch"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-white/60 hover:text-white transition-colors duration-300"
            >
              <span className="uppercase tracking-widest text-xs font-bold">View Full Archive on YouTube</span>
              <div className="w-8 h-8 rounded-full border border-neutral-700 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-black transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </a>
          </FadeLine>
        </div>
      </section>

      <VideoModal videoId={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </>
  );
}
