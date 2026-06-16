"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Clock, Calendar, BookOpen, ChevronRight, ArrowUp,
  Printer, AlignLeft, Eye, Share2, TrendingUp, Layers, Compass,
} from "lucide-react";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { SaveButton } from "@/components/blog/SaveButton";
import "katex/dist/katex.min.css";

/* ─── constants ──────────────────────────────────────────────────── */
// Navbar ≈ 64px, controls bar ≈ 50px → total sticky height ≈ 114px
const STICKY_OFFSET = "top-[118px]";
// Controls bar sticky position (under navbar)
const CONTROLS_STICKY = "top-16";

/* ─── Divider Label ──────────────────────────────────────────────── */
function SidebarLabel({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      {Icon && (
        <div className="w-5 h-5 flex items-center justify-center rounded-md bg-blue-50 border border-blue-100">
          <Icon size={10} className="text-blue-600" />
        </div>
      )}
      <span className="text-[9px] font-black uppercase tracking-[0.22em] text-slate-400">{label}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-slate-200 to-transparent" />
    </div>
  );
}

/* ─── Sidebar Card ───────────────────────────────────────────────── */
function SidebarCard({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 p-5 ${className}`}
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.045), 0 1px 3px rgba(0,0,0,0.03)" }}
    >
      {children}
    </div>
  );
}

/* ─── Table of Contents ───────────────────────────────────────────── */
function TableOfContents({ headings }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!headings.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) { setActive(e.target.id); break; }
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <div>
      <SidebarLabel icon={BookOpen} label="In This Article" />
      <nav className="space-y-0.5 max-h-[calc(100vh-260px)] overflow-y-auto pr-1 blog-fixed-sidebar">
        {headings.map((h) => {
          const isActive = active === h.id;
          const isH3 = h.level === "h3";
          const isH4 = h.level === "h4";
          return (
            <a
              key={h.id}
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(h.id);
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: "smooth" });
              }}
              className={`
                group flex items-center gap-2.5 py-1.5 px-2.5 rounded-xl text-xs transition-all duration-200 leading-snug
                ${isH3 ? "ml-3.5" : ""}${isH4 ? "ml-6" : ""}
                ${isActive
                  ? "text-blue-700 bg-blue-50/90 font-semibold"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}
              `}
            >
              <span
                className={`rounded-full flex-shrink-0 transition-all duration-300 ${
                  isActive
                    ? "w-[3px] h-4 bg-gradient-to-b from-blue-500 to-indigo-600"
                    : "w-[3px] h-2.5 bg-slate-200 group-hover:bg-slate-400"
                }`}
              />
              <span className="line-clamp-2 leading-[1.4]">{h.text}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

/* ─── Scroll to Top ──────────────────────────────────────────────── */
function ScrollToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const r = 19;
  const circ = 2 * Math.PI * r;

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setProgress(Math.min(scrollTop / (scrollHeight - clientHeight), 1));
      setVisible(scrollTop > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-8 left-8 z-40 w-12 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-full shadow-[0_6px_28px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_32px_rgba(37,99,235,0.18)] hover:border-blue-300 transition-all duration-300 print:hidden group"
        >
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r={r} fill="none" stroke="#e2e8f0" strokeWidth="2" />
            <circle
              cx="24" cy="24" r={r} fill="none"
              stroke="url(#sGrad)" strokeWidth="2"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - progress)}
              strokeLinecap="round"
              className="transition-all duration-150"
            />
            <defs>
              <linearGradient id="sGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
          <ArrowUp size={13} className="text-slate-600 relative z-10 group-hover:text-blue-600 transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ─── Font Size Control ───────────────────────────────────────────── */
function FontSizeControl({ size, setSize }) {
  return (
    <div className="flex items-center gap-0.5 bg-slate-100 rounded-xl p-0.5">
      <button
        onClick={() => setSize(s => Math.max(14, s - 1))}
        className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-slate-500 text-[11px] font-bold hover:text-slate-800"
        title="Decrease font"
      >
        A−
      </button>
      <span className="text-[10px] font-black text-slate-400 w-5 text-center tabular-nums select-none">{size}</span>
      <button
        onClick={() => setSize(s => Math.min(22, s + 1))}
        className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-slate-500 text-[11px] font-bold hover:text-slate-800"
        title="Increase font"
      >
        A+
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export default function BlogPostClient({ post, relatedPosts, readingTime, authorName }) {
  const contentRef = useRef(null);
  const [headings, setHeadings] = useState([]);
  const [fontSize, setFontSize] = useState(17);
  const [readPct, setReadPct] = useState(0);

  /* ── Build content + extract headings ─────────────────────────── */
  useEffect(() => {
    if (!contentRef.current || !post.content) return;
    const el = contentRef.current;

    const processAndBuild = async () => {
      let processed = post.content;
      try {
        const katex = (await import("katex")).default;
        processed = processed.replace(/\$\$(.*?)\$\$/gs, (m, f) => {
          try { return katex.renderToString(f, { displayMode: true, throwOnError: false }); } catch { return m; }
        });
        processed = processed.replace(/\$([^\$]+?)\$/gs, (m, f) => {
          try { return katex.renderToString(f, { displayMode: false, throwOnError: false }); } catch { return m; }
        });
      } catch (_) {}

      el.innerHTML = processed;

      try {
        const katex = (await import("katex")).default;
        el.querySelectorAll(".ql-formula").forEach((span) => {
          const latex = span.getAttribute("data-value");
          if (!latex) return;
          try {
            const w = document.createElement("span");
            w.className = "katex-inline";
            w.innerHTML = katex.renderToString(latex, { throwOnError: false, displayMode: false });
            span.replaceWith(w);
          } catch (_) {}
        });
      } catch (_) {}

      /* Auto-detect image captions */
      el.querySelectorAll("img").forEach((img) => {
        const parent = img.parentElement;
        if (!parent) return;
        let nextNode = img.nextSibling;
        if (nextNode && nextNode.nodeName === "BR") nextNode = nextNode.nextSibling;
        if (nextNode && nextNode.nodeType === Node.TEXT_NODE && nextNode.textContent.trim().length > 0) {
          const wrapper = document.createElement("span");
          wrapper.className = "caption block w-full";
          while (nextNode) {
            const temp = nextNode.nextSibling;
            wrapper.appendChild(nextNode);
            nextNode = temp;
          }
          parent.appendChild(wrapper);
          return;
        }
        if (parent.tagName === "P" || parent.tagName === "DIV") {
          const nextEl = parent.nextElementSibling;
          if (nextEl && (nextEl.tagName === "P" || nextEl.tagName === "DIV")) {
            const text = nextEl.textContent.trim();
            if (text.length > 0 && text.length < 130 && !text.includes(". ") && !nextEl.querySelector("img")) {
              nextEl.classList.add("caption");
            }
          }
        }
      });

      /* Extract headings for TOC */
      const hEls = el.querySelectorAll("h2, h3, h4");
      const toc = [];
      hEls.forEach((h, i) => {
        const id = `heading-${i}`;
        h.id = id;
        toc.push({ id, text: h.textContent?.trim() || "", level: h.tagName.toLowerCase() });
      });
      setHeadings(toc);
    };

    processAndBuild();
  }, [post.content]);

  /* ── Reading progress ─────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setReadPct(Math.round(Math.min((scrollTop / (scrollHeight - clientHeight)) * 100, 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ══ PRINT WATERMARK ════════════════════════════════════════ */}
      <div className="hidden print:flex fixed inset-0 z-0 items-center justify-center pointer-events-none opacity-[0.035]">
        <span className="text-[100px] font-black tracking-[0.2em] uppercase text-slate-900 -rotate-45 whitespace-nowrap">
          DiscoverArch
        </span>
      </div>

      {/* ══ PRINT HEADER ═══════════════════════════════════════════ */}
      <div className="hidden print:block pt-8 pb-4 border-b border-slate-200 mb-8">
        <h1 className="text-3xl font-extrabold text-black mb-2">{post.title}</h1>
        <div className="text-sm text-slate-600 flex gap-4">
          <span>By {authorName}</span>
          <span>{format(new Date(post.createdAt), "MMMM d, yyyy")}</span>
        </div>
      </div>

      {/* ══ CINEMATIC HERO ═════════════════════════════════════════ */}
      <div className="relative pt-16 print:hidden">
        <div className="relative w-full h-[55vh] sm:h-[60vh] md:h-[66vh] overflow-hidden bg-slate-950">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            className="object-cover object-center opacity-48 scale-[1.02] transition-transform duration-8000"
            priority
          />
          {/* Depth gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/65 to-slate-900/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/35 via-transparent to-transparent" />
          {/* Architectural grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
              backgroundSize: "64px 64px",
              opacity: 0.025,
            }}
          />

          {/* Hero content */}
          <div className="absolute inset-0 flex flex-col justify-end">
            <div className="px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pb-8 sm:pb-12 md:pb-14 max-w-5xl">

              {/* Breadcrumb */}
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="flex items-center gap-1.5 text-white/45 text-xs mb-4"
                aria-label="breadcrumb"
              >
                <Link href="/blog" className="flex items-center gap-1.5 hover:text-white/75 transition-colors group">
                  <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" />
                  The Journal
                </Link>
                <ChevronRight size={11} className="opacity-40 shrink-0" />
                <span className="text-white/28 truncate max-w-[160px] sm:max-w-[260px]">{post.title}</span>
              </motion.nav>

              {/* Tags */}
              {post.tags?.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-wrap gap-1.5 mb-4"
                >
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[8px] sm:text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-[0.2em]"
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        color: "rgba(255,255,255,0.7)",
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>
              )}

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="text-xl sm:text-2xl md:text-[1.9rem] lg:text-[2.3rem] font-extrabold text-white leading-[1.18] mb-5 max-w-3xl"
                style={{ letterSpacing: "-0.024em" }}
              >
                {post.title}
              </motion.h1>

              {/* Meta */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.28 }}
                className="flex flex-wrap items-center gap-x-4 gap-y-2"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: "linear-gradient(135deg,#3b82f6,#4f46e5)", boxShadow: "0 0 0 2px rgba(255,255,255,0.12)" }}
                  >
                    {authorName.slice(0, 1)}
                  </div>
                  <span className="text-sm font-semibold text-white/88">{authorName}</span>
                </div>
                <span className="hidden sm:block w-px h-4 bg-white/15 shrink-0" />
                <div className="flex items-center gap-1.5 text-xs text-white/52">
                  <Calendar size={11} />
                  <span>{format(new Date(post.createdAt), "MMMM d, yyyy")}</span>
                </div>
                <span className="w-px h-4 bg-white/15 shrink-0" />
                <div className="flex items-center gap-1.5 text-xs text-white/52">
                  <Clock size={11} />
                  <span>{readingTime}</span>
                </div>
                <span className="hidden sm:block w-px h-4 bg-white/15 shrink-0" />
                <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/52">
                  <Eye size={11} />
                  <span>{readPct}% read</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ READER CONTROLS BAR ══════════════════════════════════════
           Sticks directly under the navbar (top-16)
      ══════════════════════════════════════════════════════════════ */}
      <div
        className={`bg-white/95 backdrop-blur-md border-b border-slate-200/70 sticky ${CONTROLS_STICKY} z-30 print:hidden`}
        style={{ boxShadow: "0 1px 0 rgba(0,0,0,0.03), 0 2px 12px rgba(0,0,0,0.04)" }}
      >
        <div className="max-w-[1680px] mx-auto">
          <div className="flex items-center justify-between px-4 sm:px-6 xl:px-10 2xl:px-14 py-2.5">
            {/* Left */}
            <div className="flex items-center gap-3 text-xs text-slate-500 min-w-0">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100 shrink-0">
                <AlignLeft size={11} className="text-blue-500 shrink-0" />
                <span className="font-semibold text-slate-600 whitespace-nowrap">{readingTime}</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 min-w-0">
                <div className="h-1.5 w-20 md:w-28 rounded-full bg-slate-100 overflow-hidden shrink-0">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"
                    style={{ width: `${readPct}%` }}
                  />
                </div>
                <span className="text-slate-400 font-medium tabular-nums shrink-0">{readPct}%</span>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <FontSizeControl size={fontSize} setSize={setFontSize} />
              <div className="w-px h-4 bg-slate-200" />
              <button
                onClick={() => window.print()}
                title="Print article"
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 hover:shadow-sm"
              >
                <Printer size={13} />
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-[2px] w-full bg-slate-100/80 relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full rounded-r-full transition-all duration-200"
              style={{
                width: `${readPct}%`,
                background: "linear-gradient(90deg, #3b82f6 0%, #6366f1 60%, #8b5cf6 100%)",
                boxShadow: readPct > 2 ? "0 0 8px rgba(99,102,241,0.4)" : "none",
              }}
            />
          </div>
        </div>
      </div>

      {/* ══ MAIN CONTENT ═══════════════════════════════════════════════
           bg slightly off-white so white cards pop
      ══════════════════════════════════════════════════════════════ */}
      <div className="bg-[#F4F5F9] min-h-screen pb-24 relative">
        {/*
          Three-column layout:
          - left  : TOC sidebar (~230px)
          - center: article card (flexible, max ~900px)
          - right : share/related/cta sidebar (~272px)

          On xl+ → flex-row   (3 columns)
          On < xl → flex-col  (stacked, article first, then mobile TOC inline)
        */}
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 xl:px-10 2xl:px-14">
          <div className="flex flex-col xl:flex-row justify-center gap-6 2xl:gap-8 pt-8 xl:pt-10">

            {/* ─── LEFT SIDEBAR (TOC) ─────────────────────────────── */}
            <aside
              aria-label="Table of contents"
              className="hidden xl:flex flex-col w-[220px] 2xl:w-[242px] shrink-0 print:hidden"
            >
              <div className={`sticky ${STICKY_OFFSET}`}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                >
                  {headings.length > 1 && (
                    <SidebarCard>
                      <TableOfContents headings={headings} />
                    </SidebarCard>
                  )}
                </motion.div>
              </div>
            </aside>

            {/* ─── ARTICLE ────────────────────────────────────────── */}
            <article className="flex-1 min-w-0 w-full max-w-[900px] mx-auto xl:mx-0">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-2xl xl:rounded-3xl border border-slate-200/60 overflow-hidden"
                style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.055), 0 1px 4px rgba(0,0,0,0.04)" }}
              >
                {/* Top gradient accent */}
                <div
                  className="h-[3px] w-full"
                  style={{ background: "linear-gradient(90deg, #2563eb 0%, #6366f1 55%, #3b82f6 100%)" }}
                />

                <div className="px-5 sm:px-8 md:px-10 lg:px-14 pt-10 sm:pt-12 pb-16 sm:pb-20">

                  {/* Mobile-only inline block: share + save + TOC */}
                  <div className="xl:hidden mb-8 print:hidden">
                    <SidebarCard>
                      {/* Share row */}
                      <SidebarLabel icon={Share2} label="Share this article" />
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <div className="flex-1">
                          <ShareButtons
                            title={post.title}
                            postId={post._id}
                            initialLikeCount={post.likeCount}
                            likes={post.likes}
                            compact
                          />
                        </div>
                        <SaveButton postId={post._id} />
                      </div>

                      {/* TOC */}
                      {headings.length > 1 && (
                        <div className="mt-5 pt-5 border-t border-slate-100">
                          <TableOfContents headings={headings} />
                        </div>
                      )}
                    </SidebarCard>
                  </div>

                  {/* Lead / meta description */}
                  {post.metaDescription && (
                    <div className="relative mb-10 pl-5 sm:pl-6">
                      <div
                        className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full"
                        style={{ background: "linear-gradient(180deg, #3b82f6 0%, #6366f1 100%)" }}
                      />
                      <p
                        className="text-sm sm:text-base md:text-[1.05rem] text-slate-500 leading-[1.85] italic"
                        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                      >
                        {post.metaDescription}
                      </p>
                    </div>
                  )}

                  {/* Article body */}
                  <div
                    ref={contentRef}
                    className="prose-blog max-w-none"
                    style={{ fontSize: `${fontSize}px` }}
                  />

                  {/* Tags footer */}
                  {post.tags?.length > 0 && (
                    <div className="mt-12 pt-6 border-t border-slate-100/80">
                      <p className="text-[8px] font-black uppercase tracking-[0.22em] text-slate-400 mb-2.5">Topics</p>
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.14em] bg-slate-50 text-slate-500 border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all duration-200 cursor-default"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Author card */}
                  <div className="mt-12">
                    <AuthorCard author={post.author} />
                  </div>

                  {/* Related posts — mobile only */}
                  {relatedPosts.length > 0 && (
                    <div className="mt-14 xl:hidden print:hidden">
                      <div className="flex items-center gap-3 mb-6">
                        <TrendingUp size={12} className="text-blue-500 shrink-0" />
                        <h3 className="text-[10px] font-black text-slate-700 uppercase tracking-[0.18em] whitespace-nowrap">
                          You May Also Like
                        </h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                      </div>
                      <RelatedPosts posts={relatedPosts} />
                    </div>
                  )}
                </div>
              </motion.div>
            </article>

            {/* ─── RIGHT SIDEBAR ────────────────────────────────── */}
            <aside
              aria-label="Article sidebar"
              className="hidden xl:flex flex-col w-[265px] 2xl:w-[288px] shrink-0 print:hidden"
            >
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className={`sticky ${STICKY_OFFSET} flex flex-col gap-5`}
              >

                {/* ── Share & Save card ── */}
                <SidebarCard>
                  <SidebarLabel icon={Share2} label="Share this article" />
                  <ShareButtons
                    title={post.title}
                    postId={post._id}
                    initialLikeCount={post.likeCount}
                    likes={post.likes}
                  />
                  {/* Save divider */}
                  <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-100">
                    <span className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-400 flex-1">Save for later</span>
                    <SaveButton postId={post._id} />
                  </div>
                </SidebarCard>

                {/* ── Related posts ── */}
                {relatedPosts.length > 0 && (
                  <SidebarCard>
                    <SidebarLabel icon={Layers} label="Related Articles" />
                    <div className="space-y-4">
                      {relatedPosts.map((rp) => (
                        <Link
                          key={rp._id}
                          href={`/blog/${rp.slug}`}
                          className="group flex gap-3 items-start"
                        >
                          <div className="relative w-[50px] h-[50px] rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200/60">
                            <Image
                              src={rp.featuredImage}
                              alt={rp.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              sizes="50px"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            {rp.tags?.[0] && (
                              <span className="text-[8px] font-black uppercase tracking-[0.18em] text-blue-500 mb-0.5 block">
                                {rp.tags[0]}
                              </span>
                            )}
                            <h5
                              className="text-[11px] font-semibold text-slate-700 group-hover:text-blue-700 transition-colors line-clamp-2 leading-[1.45] mb-0.5"
                              style={{ letterSpacing: "-0.004em" }}
                            >
                              {rp.title}
                            </h5>
                            <p className="text-[9px] text-slate-400 font-medium">
                              {format(new Date(rp.createdAt), "MMM d, yyyy")}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </SidebarCard>
                )}

                {/* ── CTA card ── */}
                <div
                  className="relative rounded-2xl p-5 text-white overflow-hidden"
                  style={{
                    background: "linear-gradient(145deg, #05102a 0%, #0d2460 52%, #173fae 100%)",
                  }}
                >
                  {/* Glows */}
                  <div
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(59,130,246,0.35) 0%, transparent 70%)" }}
                  />
                  <div
                    className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)" }}
                  />
                  {/* Top line accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[1.5px]"
                    style={{ background: "linear-gradient(90deg, transparent 0%, rgba(99,130,246,0.8) 50%, transparent 100%)" }}
                  />

                  <div className="relative z-10">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: "rgba(59,130,246,0.25)", border: "1px solid rgba(99,130,246,0.3)" }}
                    >
                      <Compass size={16} className="text-blue-300" />
                    </div>
                    <h4 className="font-bold text-[13px] mb-1.5 text-white leading-snug">
                      Enjoyed this article?
                    </h4>
                    <p className="text-blue-200/55 text-[11px] leading-relaxed mb-4">
                      Explore architecture guides, design breakdowns &amp; creative resources on DiscoverArch.
                    </p>
                    <Link
                      href="/blog"
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 group"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        color: "rgba(255,255,255,0.9)",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.18)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                    >
                      Browse All Articles
                      <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                  </div>
                </div>

              </motion.div>
            </aside>

          </div>
        </div>
      </div>

      <ScrollToTop />
    </>
  );
}
