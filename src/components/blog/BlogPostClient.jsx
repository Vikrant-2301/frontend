"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Clock, Calendar, BookOpen, ChevronRight, ArrowUp,
  Minus, Plus, Printer, AlignLeft, Eye,
} from "lucide-react";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { SaveButton } from "@/components/blog/SaveButton";
import "katex/dist/katex.min.css";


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
      { rootMargin: "-10% 0px -75% 0px" }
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
      <h4 className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 mb-3 pb-3 border-b border-slate-100">
        <BookOpen size={11} className="text-blue-600" /> In This Article
      </h4>
      <nav className="space-y-0.5">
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
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
              }}
              className={`flex items-center gap-2 py-1.5 px-2 rounded-lg text-xs transition-all leading-snug
                ${isH3 ? "ml-3" : ""} ${isH4 ? "ml-5" : ""}
                ${isActive ? "text-blue-700 bg-blue-50 font-semibold" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`}
            >
              <span className={`w-[3px] h-3.5 rounded-full flex-shrink-0 transition-all ${isActive ? "bg-blue-600" : "bg-transparent"}`} />
              <span className="line-clamp-2">{h.text}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

/* ─── Scroll to Top (Bottom LEFT — avoids WhatsApp) ──────────────── */
function ScrollToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const r = 18; const circ = 2 * Math.PI * r;

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setProgress(Math.min(scrollTop / (scrollHeight - clientHeight), 1));
      setVisible(scrollTop > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-8 left-8 z-50 w-12 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-full shadow-lg hover:shadow-xl hover:border-blue-300 transition-all duration-300"
        >
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r={r} fill="none" stroke="#e2e8f0" strokeWidth="2.5" />
            <circle cx="24" cy="24" r={r} fill="none" stroke="#2563eb" strokeWidth="2.5"
              strokeDasharray={circ} strokeDashoffset={circ * (1 - progress)}
              strokeLinecap="round" className="transition-all duration-100" />
          </svg>
          <ArrowUp size={14} className="text-slate-700 relative z-10" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ContentInjector removed — logic merged into main useEffect below

/* ─── Font Size Control ───────────────────────────────────────────── */
function FontSizeControl({ size, setSize }) {
  return (
    <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
      <button onClick={() => setSize(s => Math.max(14, s - 1))} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-slate-500 text-xs font-bold">A-</button>
      <span className="text-[10px] font-black text-slate-400 w-5 text-center">{size}</span>
      <button onClick={() => setSize(s => Math.min(22, s + 1))} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-slate-500 text-xs font-bold">A+</button>
    </div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────────── */
export default function BlogPostClient({ post, relatedPosts, readingTime, authorName }) {
  const contentRef = useRef(null);
  const [headings, setHeadings] = useState([]);
  const [fontSize, setFontSize] = useState(17);
  const [readPct, setReadPct] = useState(0);

  // ── Single async effect: inject HTML first, THEN extract headings ──
  useEffect(() => {
    if (!contentRef.current || !post.content) return;
    const el = contentRef.current;

    const processAndBuild = async () => {
      // 1. Process KaTeX in the raw HTML string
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

      // 2. Inject processed HTML into the DOM
      el.innerHTML = processed;

      // 3. Render any remaining .ql-formula spans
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

      // 4. NOW extract headings — content is fully in the DOM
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

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setReadPct(Math.round(Math.min((scrollTop / (scrollHeight - clientHeight)) * 100, 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sidebar width constant for right-margin offset
  const SIDEBAR_W = 320;

  return (
    <>

      {/* ══ CINEMATIC HERO ══════════════════════════════════════════ */}
      <div className="relative pt-16">
        <div className="relative w-full h-[55vh] md:h-[65vh] overflow-hidden bg-slate-900">
          <Image src={post.featuredImage} alt={post.title} fill className="object-cover object-center opacity-55" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-slate-900/20" />

          <div className="absolute inset-0 flex flex-col justify-end">
            <div className="px-6 md:px-12 lg:px-16 pb-10 md:pb-14 max-w-4xl">
              {/* Breadcrumb */}
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                className="flex items-center gap-2 text-white/50 text-xs mb-4">
                <Link href="/blog" className="flex items-center gap-1.5 hover:text-white transition-colors group">
                  <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" /> The Journal
                </Link>
                <ChevronRight size={11} />
                <span className="text-white/30 truncate max-w-[180px]">{post.title}</span>
              </motion.div>

              {/* Tags */}
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-wrap gap-2 mb-4">
                {post.tags?.map((tag) => (
                  <span key={tag} className="text-[10px] font-black px-3 py-1 rounded-full bg-white/12 text-white/80 uppercase tracking-widest border border-white/15 backdrop-blur-sm">{tag}</span>
                ))}
              </motion.div>

              {/* Title */}
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-2xl md:text-3xl lg:text-[2rem] font-extrabold text-white leading-[1.2] mb-5 max-w-2xl" style={{ letterSpacing: "-0.02em" }}>
                {post.title}
              </motion.h1>

              {/* Meta */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap items-center gap-4 text-xs text-white/60">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">{authorName.slice(0, 1)}</div>
                  <span className="font-semibold text-white/85">{authorName}</span>
                </div>
                <span className="w-px h-3.5 bg-white/20" />
                <div className="flex items-center gap-1.5"><Calendar size={11} />{format(new Date(post.createdAt), "MMMM d, yyyy")}</div>
                <span className="w-px h-3.5 bg-white/20" />
                <div className="flex items-center gap-1.5"><Clock size={11} />{readingTime}</div>
                <span className="w-px h-3.5 bg-white/20" />
                <div className="flex items-center gap-1.5"><Eye size={11} />{readPct}% read</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ READER CONTROLS BAR ════════════════════════════════════ */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-16 z-30 shadow-sm">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center justify-between py-2.5 px-5 xl:px-8 2xl:px-12">
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-2 px-2.5 py-1 bg-slate-50 rounded-lg border border-slate-100">
                <AlignLeft size={12} className="text-blue-600" />
                <span className="font-medium text-slate-600">{readingTime}</span>
              </div>
              <span className="hidden sm:inline text-slate-400 font-medium">{readPct}% complete</span>
            </div>
            <div className="flex items-center gap-3">
              <FontSizeControl size={fontSize} setSize={setFontSize} />
              <div className="w-px h-4 bg-slate-200" />
              <button onClick={() => window.print()} title="Print article"
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm">
                <Printer size={13} />
              </button>
            </div>
          </div>
          {/* Reading progress mini-bar */}
          <div className="h-[3px] bg-slate-100/50 w-full relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 transition-all duration-200 rounded-r-full shadow-[0_0_10px_rgba(79,70,229,0.5)]" style={{ width: `${readPct}%` }} />
          </div>
        </div>
      </div>

      {/* ══ CONTENT AREA — 3 Columns ════ */}
      <div className="bg-[#F8F9FB] min-h-screen pb-32 relative">
        <div className="max-w-[1600px] mx-auto flex flex-col xl:flex-row relative justify-center gap-6 2xl:gap-10 px-5 xl:px-8 2xl:px-12 pt-10">

          {/* ── LEFT SIDEBAR (TOC) ─────────────────────────────────── */}
          <div className="hidden xl:block w-[240px] 2xl:w-[260px] shrink-0">
            <div className="sticky top-[120px] py-2">
              <TableOfContents headings={headings} />
            </div>
          </div>
          
          {/* ── ARTICLE CONTENT ─────── */}
          <div className="flex-1 min-w-0 w-full max-w-[1000px] bg-white shadow-[0_8px_40px_-12px_rgba(0,0,0,0.05)] border border-slate-200/60 rounded-3xl overflow-hidden">
            <div className="px-6 sm:px-10 md:px-12 lg:px-14 xl:px-16 pt-12 pb-24 mx-auto">
              {/* On smaller screens: show sidebar content inline */}
              <div className="xl:hidden mb-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <ShareButtons title={post.title} postId={post._id} initialLikeCount={post.likeCount} likes={post.likes} />
                  <SaveButton postId={post._id} />
                </div>
                {headings.length > 0 && <div className="mt-3 pt-3 border-t border-slate-100"><TableOfContents headings={headings} /></div>}
              </div>

              {/* Lead quote */}
              {post.metaDescription && (
                <p className="text-base md:text-lg text-slate-500 leading-relaxed mb-10 pl-5 border-l-4 border-blue-600 italic" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                  {post.metaDescription}
                </p>
              )}

              {/* Article body */}
              <div ref={contentRef} className="prose-blog max-w-none" style={{ fontSize: `${fontSize}px` }} />

              {/* Tags */}
              {post.tags?.length > 0 && (
                <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-black px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 uppercase tracking-widest border border-blue-100">{tag}</span>
                  ))}
                </div>
              )}

              {/* Author */}
              <div className="mt-12"><AuthorCard author={post.author} /></div>

              {/* Related posts on smaller screens */}
              {relatedPosts.length > 0 && (
                <div className="mt-14 xl:hidden">
                  <div className="flex items-center gap-4 mb-6">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest whitespace-nowrap">You May Also Like</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                  </div>
                  <RelatedPosts posts={relatedPosts} />
                </div>
              )}
            </div>
          </div>

          {/* ── STICKY RIGHT SIDEBAR ─────────────────────────────────── */}
          <div className="hidden xl:block w-[280px] 2xl:w-[300px] shrink-0">
            <div className="sticky top-[120px] py-2 flex flex-col gap-6">

            {/* Share + Save */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <ShareButtons
                  title={post.title}
                  postId={post._id}
                  initialLikeCount={post.likeCount}
                  likes={post.likes}
                />
                <SaveButton postId={post._id} />
              </div>
            </div>

            <div className="h-px bg-slate-100" />

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 mb-3 pb-3 border-b border-slate-100">Related Posts</h4>
                <div className="space-y-4">
                  {relatedPosts.map((rp) => (
                    <Link key={rp._id} href={`/blog/${rp.slug}`} className="group flex gap-3 items-start">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
                        <Image src={rp.featuredImage} alt={rp.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="56px" />
                      </div>
                      <div className="min-w-0 flex-1">
                        {rp.tags?.[0] && (
                          <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 mb-0.5 block">{rp.tags[0]}</span>
                        )}
                        <h5 className="text-xs font-semibold text-slate-800 group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
                          {rp.title}
                        </h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">{format(new Date(rp.createdAt), "MMM d, yyyy")}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="h-px bg-slate-100" />

            {/* CTA */}
            <div className="rounded-2xl p-4 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg,#0c1445 0%,#1e3a8a 60%,#2563eb 100%)" }}>
              <div className="absolute -top-5 -right-5 w-20 h-20 bg-blue-400 rounded-full blur-3xl opacity-20 pointer-events-none" />
              <div className="relative z-10">
                <p className="text-lg mb-1.5">📐</p>
                <h4 className="font-bold text-xs mb-1">Enjoyed this article?</h4>
                <p className="text-blue-200/70 text-[10px] leading-relaxed mb-3">Explore more architecture guides &amp; design resources.</p>
                <Link href="/blog" className="block text-center py-2 bg-white text-slate-900 font-bold rounded-xl text-xs hover:bg-blue-50 transition-colors">
                  Browse All Articles →
                </Link>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>

      <ScrollToTop />
    </>
  );
}
