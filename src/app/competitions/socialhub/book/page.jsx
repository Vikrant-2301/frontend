"use client";
// src/app/competitions/socialhub/book/page.jsx
// Premium book showcase page for The Social Hub publication.
// Shows book-type projects (with page numbers) and QR-only projects (with scannable QR codes).

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  QrCode,
  ExternalLink,
  ChevronDown,
  Sparkles,
  BookMarked,
} from "lucide-react";
import BookQRCode from "@/components/competitions/socialhub/BookQRCode";
import {
  bookMeta,
  bookOnlyProjects,
  qrOnlyProjects,
  getProjectUrl,
} from "@/data/socialhubBookData";

// ─── Animation variants ────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ─── Section Tab Component ─────────────────────────────────────────────────
function SectionTab({ active, onClick, icon: Icon, label, count }) {
  return (
    <button
      onClick={onClick}
      className={`group flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
        active
          ? "bg-white text-slate-900 shadow-lg shadow-black/20"
          : "text-slate-400 hover:text-white hover:bg-white/10"
      }`}
    >
      <Icon className={`w-4 h-4 ${active ? "text-amber-500" : "text-slate-500 group-hover:text-slate-300"}`} />
      {label}
      <span
        className={`text-xs px-2 py-0.5 rounded-full ${
          active ? "bg-amber-100 text-amber-700" : "bg-white/10 text-slate-500"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

// ─── Book Project Card ─────────────────────────────────────────────────────
function BookProjectCard({ project, index }) {
  const medalColors = {
    "1st Prize": { bg: "from-amber-500/20 to-yellow-500/10", border: "border-amber-500/30", text: "text-amber-400", badge: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
    "2nd Prize": { bg: "from-slate-400/20 to-slate-500/10", border: "border-slate-400/30", text: "text-slate-300", badge: "bg-slate-500/20 text-slate-300 border-slate-500/30" },
    "3rd Prize": { bg: "from-orange-700/20 to-orange-800/10", border: "border-orange-700/30", text: "text-orange-400", badge: "bg-orange-700/20 text-orange-300 border-orange-700/30" },
  };
  const colors = medalColors[project.label] ?? medalColors["1st Prize"];

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className={`relative group rounded-3xl border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-sm overflow-hidden hover:scale-[1.02] transition-transform duration-500`}
    >
      {/* Book page corner decoration */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
        <div className={`absolute top-0 right-0 w-0 h-0 border-solid border-t-[64px] border-r-[64px] ${colors.badge.includes("amber") ? "border-t-amber-500/20" : colors.badge.includes("slate") ? "border-t-slate-500/20" : "border-t-orange-700/20"} border-r-transparent`} />
        <span className={`absolute top-2 right-2 text-[9px] font-bold ${colors.text}`}>
          p.{project.bookPage}
        </span>
      </div>

      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={project.imgSrc}
          alt={project.heading}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Badge */}
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest border rounded-full mb-3 ${colors.badge}`}>
          <BookMarked className="w-3 h-3" />
          {project.label} · Page {project.bookPage}
        </span>

        <h3 className="text-lg font-bold text-white mb-1 leading-tight">
          {project.studentName}
        </h3>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">{project.college}</p>
        <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">{project.description}</p>

        {/* View link */}
        <Link
          href={`/featured/socialhub/${project.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors group/link"
        >
          View full project
          <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}

// ─── QR Project Card ───────────────────────────────────────────────────────
function QRProjectCard({ project, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="group relative cursor-pointer"
      onClick={() => setFlipped((v) => !v)}
      style={{ perspective: 1000 }}
    >
      <div
        className="relative w-full transition-all duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front: Project info */}
        <div
          className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Image */}
          <div className="relative h-40 w-full overflow-hidden">
            <Image
              src={project.imgSrc}
              alt={project.heading}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            {/* QR hint */}
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <QrCode className="w-4 h-4 text-teal-400" />
            </div>
          </div>

          {/* Info */}
          <div className="p-5">
            <span className="inline-block px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-teal-500/15 text-teal-400 border border-teal-500/20 rounded-full mb-2">
              {project.label} · View Online
            </span>
            <p className="text-sm font-semibold text-white leading-tight mb-1 line-clamp-2">
              {project.studentName}
            </p>
            <p className="text-xs text-slate-500 line-clamp-1">{project.college}</p>
            <p className="mt-3 text-[11px] text-teal-400/70 italic">
              Tap to reveal QR code →
            </p>
          </div>
        </div>

        {/* Back: QR Code */}
        <div
          className="absolute inset-0 rounded-3xl border border-teal-500/20 bg-slate-50 flex items-center justify-center p-4"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <BookQRCode
            url={getProjectUrl(project.slug)}
            projectName={project.heading}
            studentName={project.studentName}
            college={project.college}
            label={project.label}
            showDownload={true}
            size={160}
          />
          <button
            onClick={(e) => { e.stopPropagation(); setFlipped(false); }}
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-600 text-xs font-bold transition-colors"
          >
            ✕
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function SocialHubBookPage() {
  const [activeTab, setActiveTab] = useState("book");
  const contentRef = useRef(null);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-amber-500/30 selection:text-amber-200">

      {/* ── Ambient background ─────────────────────────────────────────── */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-15%] left-[-10%] w-[55%] h-[55%] rounded-full bg-amber-900/10 blur-[160px]" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[55%] h-[55%] rounded-full bg-teal-900/8 blur-[160px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] rounded-full bg-stone-800/20 blur-[120px]" />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* ── Navigation ─────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full z-50 px-6 py-5 flex items-center justify-between">
        <Link
          href="/competitions/socialhub"
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300 group font-light text-sm"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          The Social Hub
        </Link>
        <Link
          href="/featured/socialhub"
          className="inline-flex items-center gap-2 text-xs text-white/30 hover:text-white/60 transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          View All Winners
        </Link>
      </nav>

      <main className="relative z-10">

        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">

          {/* Decorative top line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-40 bg-gradient-to-b from-transparent via-amber-500/50 to-transparent"
          />

          {/* Eyebrow */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-amber-500/50" />
            <span className="text-amber-500/80 tracking-[0.3em] uppercase text-xs font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              DiscoverArch Publication
            </span>
            <div className="h-px w-12 bg-amber-500/50" />
          </motion.div>

          {/* Book cover image — editorial style */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="relative w-full max-w-xs mx-auto mb-10"
          >
            {/* Book 3D illusion */}
            <div className="relative mx-auto" style={{ width: 220, height: 300 }}>
              {/* Book spine (left side) */}
              <div
                className="absolute left-0 top-2 bottom-2 w-5 rounded-l-sm"
                style={{
                  background: "linear-gradient(180deg, #78350f, #451a03)",
                  boxShadow: "-2px 0 8px rgba(0,0,0,0.5)",
                  transform: "perspective(400px) rotateY(40deg)",
                  transformOrigin: "left center",
                }}
              />
              {/* Book cover */}
              <div
                className="absolute left-5 top-0 right-0 bottom-0 rounded-r-lg overflow-hidden border border-white/10"
                style={{
                  background: "linear-gradient(160deg, #1c1408 0%, #0a0a0a 100%)",
                  boxShadow: "8px 8px 32px rgba(0,0,0,0.7), 0 0 60px rgba(212,175,55,0.05)",
                }}
              >
                {/* Cover image */}
                <div className="absolute inset-0">
                  <Image
                    src={bookMeta.fallbackCoverImage}
                    alt="The Social Hub Book Cover"
                    fill
                    className="object-cover opacity-30"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
                </div>
                {/* Cover text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-8 h-8 rounded-full border border-amber-500/50 flex items-center justify-center mb-3">
                    <BookOpen className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-[8px] tracking-[0.25em] uppercase text-amber-400/80 mb-1">DiscoverArch</p>
                  <h3 className="text-sm font-bold text-white leading-tight mb-1">The Social Hub</h3>
                  <p className="text-[8px] text-white/40 leading-tight">Selected Works 2025</p>
                  <div className="mt-auto pt-4">
                    <div className="h-px w-full bg-amber-500/20 mb-2" />
                    <p className="text-[7px] text-white/20 tracking-widest uppercase">Limited Edition</p>
                  </div>
                </div>
              </div>
              {/* Bottom shadow */}
              <div
                className="absolute -bottom-4 left-5 right-0 h-4 rounded-b-sm opacity-40 blur-sm"
                style={{ background: "rgba(0,0,0,0.6)" }}
              />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4 leading-none"
          >
            The Social Hub
            <span className="block text-2xl md:text-3xl font-light text-amber-400/80 mt-2 tracking-normal">
              Published Works
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="text-base md:text-lg text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed mb-10"
          >
            {bookMeta.description}
          </motion.p>

          {/* Stats row */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center gap-8 mb-12"
          >
            {[
              { value: bookOnlyProjects.length, label: "In the Book" },
              { value: qrOnlyProjects.length, label: "Online via QR" },
              { value: bookMeta.totalPages, label: "Pages" },
              { value: bookMeta.publishedYear, label: "Year" },
            ].map(({ value, label }) => (
              <motion.div key={label} variants={fadeUp} className="text-center">
                <p className="text-3xl font-bold text-white">{value}</p>
                <p className="text-xs text-zinc-500 tracking-wider uppercase mt-1">{label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll CTA */}
          <motion.button
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            onClick={scrollToContent}
            className="group flex flex-col items-center gap-2 text-zinc-500 hover:text-white transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Explore Projects</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </motion.button>
        </section>

        {/* ── Content Section ─────────────────────────────────────────────── */}
        <section ref={contentRef} className="relative px-4 pb-32">
          <div className="max-w-7xl mx-auto">

            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                Selected Works
              </h2>
              <p className="text-zinc-500 max-w-xl mx-auto text-sm leading-relaxed">
                Prize-winning projects are featured in the physical book. Special mention projects are accessible via QR code — scan with your phone to explore the full project online.
              </p>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full w-fit mx-auto mb-12"
            >
              <SectionTab
                active={activeTab === "book"}
                onClick={() => setActiveTab("book")}
                icon={BookOpen}
                label="In the Book"
                count={bookOnlyProjects.length}
              />
              <SectionTab
                active={activeTab === "qr"}
                onClick={() => setActiveTab("qr")}
                icon={QrCode}
                label="Scan via QR"
                count={qrOnlyProjects.length}
              />
              <SectionTab
                active={activeTab === "all"}
                onClick={() => setActiveTab("all")}
                icon={Sparkles}
                label="All Projects"
                count={bookOnlyProjects.length + qrOnlyProjects.length}
              />
            </motion.div>

            {/* ── Book Projects Grid ─────────────────────────────────────── */}
            <AnimatePresence mode="wait">
              {(activeTab === "book" || activeTab === "all") && (
                <motion.div
                  key="book-section"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {activeTab === "all" && (
                    <div className="flex items-center gap-4 mb-8">
                      <div className="h-px flex-1 bg-white/10" />
                      <span className="text-xs text-amber-400/70 tracking-widest uppercase font-semibold flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3" /> In the Physical Book
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                  )}
                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
                  >
                    {bookOnlyProjects.map((project, i) => (
                      <BookProjectCard key={project.slug} project={project} index={i} />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── QR Projects Grid ───────────────────────────────────────── */}
            <AnimatePresence mode="wait">
              {(activeTab === "qr" || activeTab === "all") && (
                <motion.div
                  key="qr-section"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {activeTab === "all" && (
                    <div className="flex items-center gap-4 mb-8">
                      <div className="h-px flex-1 bg-white/10" />
                      <span className="text-xs text-teal-400/70 tracking-widest uppercase font-semibold flex items-center gap-1.5">
                        <QrCode className="w-3 h-3" /> View Online via QR Code
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                  )}

                  {activeTab === "qr" && (
                    <div className="flex items-center gap-3 mb-8 p-4 rounded-2xl bg-teal-500/5 border border-teal-500/20 max-w-lg mx-auto">
                      <QrCode className="w-5 h-5 text-teal-400 flex-shrink-0" />
                      <p className="text-sm text-teal-300/80">
                        <strong className="font-semibold text-teal-300">Tap any card</strong> to flip it and reveal the scannable QR code linking to the full project page.
                      </p>
                    </div>
                  )}

                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
                  >
                    {qrOnlyProjects.map((project, i) => (
                      <QRProjectCard key={project.slug} project={project} index={i} />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── About the Book ─────────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-24 relative rounded-3xl border border-amber-500/15 bg-gradient-to-br from-amber-950/20 to-stone-950/40 p-10 md:p-16 text-center overflow-hidden"
            >
              {/* Ambient glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
              <div className="absolute inset-0 pointer-events-none opacity-5"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(212,175,55,0.5) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              <div className="relative">
                <BookOpen className="w-10 h-10 text-amber-400/60 mx-auto mb-6" />
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
                  About the Publication
                </h3>
                <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-8">
                  The Social Hub book is a limited-edition publication by DiscoverArch, celebrating exceptional student architectural work. The book features full-page showcases of prize-winning projects, while special mention works are included through QR codes that link to a rich, full-screen online experience.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500">
                  <span>Publisher: <strong className="text-zinc-300">{bookMeta.publisher}</strong></span>
                  <span className="w-px h-4 bg-white/10" />
                  <span>Year: <strong className="text-zinc-300">{bookMeta.publishedYear}</strong></span>
                  <span className="w-px h-4 bg-white/10" />
                  <span>Edition: <strong className="text-zinc-300">{bookMeta.edition}</strong></span>
                  <span className="w-px h-4 bg-white/10" />
                  <span>Pages: <strong className="text-zinc-300">{bookMeta.totalPages}+</strong></span>
                </div>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/featured/socialhub"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-amber-50 hover:scale-105 transition-all duration-300 text-sm"
                  >
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Explore All Winners Online
                  </Link>
                  <Link
                    href="/competitions/socialhub"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/15 font-semibold rounded-full hover:bg-white/15 transition-all duration-300 text-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Competition
                  </Link>
                </div>
              </div>
            </motion.div>

          </div>
        </section>
      </main>
    </div>
  );
}
