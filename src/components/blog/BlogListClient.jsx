"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search, ArrowUpRight, Mail, Linkedin, Instagram, Youtube,
  Frown, Loader2, CheckCircle, Clock, BookOpen, TrendingUp,
  ArrowRight, Tag, Users, Layers, LayoutGrid, List, SlidersHorizontal,
  Sparkles, Compass, Bookmark, Share2, ChevronRight, X, Feather,
  Building2, Globe2, Eye, Award, Check
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { format, formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { useDebounce } from "@/hooks/useDebounce";
import { SaveButton } from "@/components/blog/SaveButton";

/* ─── Helpers ─────────────────────────────────────────────────────── */
const getAuthorName = (a) => a?.name || "DiscoverArch Editorial";
const getAuthorAvatar = (a) => a?.image || `https://avatar.vercel.sh/${a?.name || "editorial"}`;
const getInitials = (n) => (n ? n.slice(0, 2).toUpperCase() : "DA");

const getReadTimeMinutes = (c) => {
  const w = ((c || "").replace(/<[^>]+>/g, "").trim().split(/\s+/).filter(Boolean).length);
  return Math.max(1, Math.ceil(w / 200));
};

const getReadTimeString = (c) => `${getReadTimeMinutes(c)} min read`;

/* ─── Animation Variants ─────────────────────────────────────────── */
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

/* ─── Top Cover Story / Hero Post ────────────────────────────────── */
function CoverStorySpotlight({ post }) {
  if (!post) return null;
  const authorName = getAuthorName(post.author);
  const readTime = getReadTimeString(post.content);
  const primaryTag = post.tags?.[0] || "Architecture";

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14"
    >
      {/* Magazine Cover Container */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-[#0B132B] to-[#1C2541] border border-slate-800 shadow-[0_20px_50px_rgba(11,19,43,0.28)] group">
        
        {/* Subtle architectural grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Ambient background blur glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-8 md:p-10 lg:p-12 items-center">
          
          {/* Left: Cinematic Image Showcase */}
          <div className="lg:col-span-7">
            <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-800 shadow-2xl">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                priority
                className="object-cover object-center transition-transform duration-1200 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
              
              {/* Floating Top Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-600 text-white shadow-lg backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Cover Story
                </span>
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/20 text-white backdrop-blur-md border border-white/25">
                  {primaryTag}
                </span>
              </div>

              {/* Bottom Image Micro-pill */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/80 text-xs font-medium backdrop-blur-md bg-black/40 px-3.5 py-2 rounded-xl border border-white/10">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold">
                  <Clock size={12} className="text-blue-400" /> {readTime}
                </span>
                <span className="text-[11px] text-white/60">
                  {format(new Date(post.createdAt), "MMMM d, yyyy")}
                </span>
              </div>
            </Link>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Edition tag */}
              <div className="flex items-center gap-2 text-blue-400 text-[11px] font-black uppercase tracking-[0.25em] mb-4">
                <span className="w-6 h-px bg-blue-400" />
                Featured Intelligence
              </div>

              {/* Post Title */}
              <Link href={`/blog/${post.slug}`} className="block group/title">
                <h2 className="text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-extrabold text-white leading-[1.18] mb-4 tracking-tight group-hover/title:text-blue-300 transition-colors">
                  {post.title}
                </h2>
              </Link>

              {/* Post Excerpt */}
              {post.metaDescription && (
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed line-clamp-3 mb-6 font-light">
                  {post.metaDescription}
                </p>
              )}

              {/* Tags Cloud */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10 text-slate-300 border border-white/10"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Meta & Actions */}
            <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 mt-auto">
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-gradient-to-tr from-blue-600 to-indigo-600 border border-blue-400/40 shrink-0 flex items-center justify-center text-white text-xs font-bold">
                  {getInitials(authorName)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">{authorName}</h4>
                  <p className="text-[11px] text-slate-400 font-medium">DiscoverArch Editorial</p>
                </div>
              </div>

              {/* Read Action Button */}
              <div className="flex items-center gap-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/30 group/btn"
                >
                  Read Story
                  <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </motion.section>
  );
}

/* ─── Trending Editorial Strip / Quick Highlights ────────────────── */
function TrendingEditorialStrip({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="mb-14">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-600">
            <TrendingUp size={13} />
          </div>
          <h3 className="text-xs font-black uppercase tracking-[0.22em] text-slate-800">
            Trending Perspectives
          </h3>
        </div>
        <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
          Top Architectural Reads
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {posts.map((post, idx) => {
          const readTime = getReadTimeString(post.content);
          return (
            <Link
              key={post._id || post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle top accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-black text-slate-200 group-hover:text-blue-600 transition-colors duration-300 leading-none">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                    {post.tags?.[0] || "Article"}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug mb-2">
                  {post.title}
                </h4>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-4 text-[11px] text-slate-400 font-medium">
                <span className="flex items-center gap-1">
                  <Clock size={11} /> {readTime}
                </span>
                <span className="font-bold text-blue-600 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  Explore <ArrowUpRight size={11} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Magazine Grid Card ─────────────────────────────────────────── */
function MagazineGridCard({ post }) {
  const authorName = getAuthorName(post.author);
  const readTime = getReadTimeString(post.content);
  const primaryTag = post.tags?.[0] || "Architecture";

  return (
    <motion.article
      variants={fadeInUp}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-400 overflow-hidden"
    >
      {/* Cover Image Frame */}
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Top Tag Badge */}
        <div className="absolute top-3.5 left-3.5">
          <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-white/95 backdrop-blur-md text-slate-900 shadow-sm border border-white/60">
            {primaryTag}
          </span>
        </div>

        {/* Read Time Tag */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 text-white backdrop-blur-md border border-white/10">
            <Clock size={10} /> {readTime}
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6">
        
        {/* Meta Bar */}
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400 mb-3 uppercase tracking-wider">
          <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-1 text-slate-500">
            <Clock size={11} className="text-blue-500" /> {readTime}
          </span>
        </div>

        {/* Title */}
        <Link href={`/blog/${post.slug}`} className="block mb-2.5 flex-1 group/title">
          <h3 className="text-lg font-extrabold text-slate-900 leading-snug group-hover/title:text-blue-600 transition-colors line-clamp-2" style={{ letterSpacing: "-0.015em" }}>
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        {post.metaDescription && (
          <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-5 font-normal">
            {post.metaDescription}
          </p>
        )}

        {/* Card Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
          {/* Author */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0 shadow-sm">
              {getInitials(authorName)}
            </div>
            <span className="text-xs font-bold text-slate-700 truncate max-w-[120px]">
              {authorName}
            </span>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <SaveButton postId={post._id} />
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 hover:bg-blue-600 text-slate-600 hover:text-white transition-all duration-200"
              title="Read article"
            >
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

      </div>
    </motion.article>
  );
}

/* ─── Curator's Editorial List Row ───────────────────────────────── */
function EditorialListRow({ post }) {
  const authorName = getAuthorName(post.author);
  const readTime = getReadTimeString(post.content);
  const primaryTag = post.tags?.[0] || "Architecture";

  return (
    <motion.article
      variants={fadeInUp}
      className="group flex flex-col sm:flex-row gap-6 p-5 sm:p-6 bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] hover:border-blue-200 transition-all duration-300"
    >
      {/* Thumbnail */}
      <Link href={`/blog/${post.slug}`} className="relative w-full sm:w-64 md:w-72 aspect-[16/10] sm:aspect-auto sm:h-auto rounded-xl overflow-hidden bg-slate-100 shrink-0">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 300px"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-white/95 text-slate-900 backdrop-blur-md shadow-sm">
            {primaryTag}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            <span>{format(new Date(post.createdAt), "MMMM d, yyyy")}</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="flex items-center gap-1 text-slate-500">
              <Clock size={11} className="text-blue-500" /> {readTime}
            </span>
          </div>

          <Link href={`/blog/${post.slug}`} className="block mb-2 group/title">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover/title:text-blue-600 transition-colors leading-snug tracking-tight">
              {post.title}
            </h3>
          </Link>

          {post.metaDescription && (
            <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 sm:line-clamp-3 mb-4">
              {post.metaDescription}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[9px] font-bold">
              {getInitials(authorName)}
            </div>
            <span className="text-xs font-bold text-slate-700">{authorName}</span>
          </div>

          <div className="flex items-center gap-3">
            <SaveButton postId={post._id} />
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white font-bold text-xs transition-all duration-200"
            >
              Read Full Story <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Luxury Newsletter & Digest Banner ──────────────────────────── */
function ArchitecturalDigestNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="my-20 relative rounded-3xl overflow-hidden bg-[#070D1F] border border-slate-800 text-white p-8 sm:p-12 md:p-16 shadow-[0_24px_60px_rgba(7,13,31,0.4)]">
      {/* Blueprint background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Glow Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-[10px] font-black uppercase tracking-[0.25em] mb-5">
          <Mail size={12} /> The DiscoverArch Digest
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
          Architectural Intelligence, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-300 bg-clip-text text-transparent">
            Delivered Every Week.
          </span>
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-8 font-light">
          Join 15,000+ architects, educators, and design thinkers. Curated essays, design breakdowns, and competition releases directly to your inbox.
        </p>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-sm font-bold shadow-lg"
          >
            <CheckCircle size={18} className="text-emerald-400" />
            <span>Welcome aboard! You have been subscribed to The Digest.</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                disabled={status === "loading"}
                className="w-full h-12 px-4 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30 transition-all text-sm"
                required
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="h-12 px-7 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-blue-600/30 disabled:opacity-70"
            >
              {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : "Subscribe Free"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="text-xs text-rose-400 mt-3 font-medium">An error occurred. Please try again.</p>
        )}

        <p className="text-[11px] text-slate-500 mt-4">
          No spam, ever. Unsubscribe at any time with a single click.
        </p>
      </div>
    </section>
  );
}

/* ─── Contributor Invitation Banner ──────────────────────────────── */
function ContributorCallout() {
  return (
    <div className="mb-20 rounded-3xl bg-gradient-to-r from-slate-100 via-white to-blue-50/50 border border-slate-200/80 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-600/20">
          <Feather size={22} />
        </div>
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">
            Write for The DiscoverArch Journal
          </h3>
          <p className="text-sm text-slate-500 max-w-xl leading-relaxed font-normal">
            Are you an architect, educator, researcher, or student with an architectural perspective to share? Publish your research and thought pieces across our global platform.
          </p>
        </div>
      </div>
      <Link
        href="/contact"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shrink-0 shadow-sm"
      >
        Submit Your Article <ArrowRight size={13} />
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN BLOG LIST CLIENT COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export default function BlogListClient({ initialBlogs }) {
  const [allBlogs] = useState(initialBlogs || []);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [readTimeFilter, setReadTimeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  
  const searchInputRef = useRef(null);
  const debouncedSearch = useDebounce(searchTerm, 250);

  /* ── Keyboard shortcut `/` to focus search ── */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  /* ── Category extraction ── */
  const categories = useMemo(() => {
    const tags = allBlogs.flatMap((p) => p.tags || []);
    const unique = [...new Set(tags.map((t) => t.toLowerCase().trim()))].filter(Boolean);
    return ["all", ...unique];
  }, [allBlogs]);

  /* ── Total Read Time Metric ── */
  const totalReadTime = useMemo(() => {
    return allBlogs.reduce((acc, p) => acc + getReadTimeMinutes(p.content), 0);
  }, [allBlogs]);

  /* ── Trending Highlight Posts ── */
  const trendingPosts = useMemo(() => {
    return [...allBlogs].slice(0, 4);
  }, [allBlogs]);

  /* ── Filtered & Sorted Blogs ── */
  const filteredBlogs = useMemo(() => {
    return allBlogs
      .filter((post) => {
        // Category match
        const catMatch =
          selectedCategory === "all" ||
          post.tags?.some((t) => t.toLowerCase() === selectedCategory.toLowerCase());

        // Search match
        const q = debouncedSearch.toLowerCase().trim();
        const searchMatch =
          !q ||
          post.title?.toLowerCase().includes(q) ||
          (post.metaDescription || "").toLowerCase().includes(q) ||
          getAuthorName(post.author).toLowerCase().includes(q) ||
          post.tags?.some((t) => t.toLowerCase().includes(q));

        // Read time filter
        const readMins = getReadTimeMinutes(post.content);
        let readMatch = true;
        if (readTimeFilter === "quick") readMatch = readMins < 5;
        else if (readTimeFilter === "medium") readMatch = readMins >= 5 && readMins <= 10;
        else if (readTimeFilter === "deep") readMatch = readMins > 10;

        return catMatch && searchMatch && readMatch;
      })
      .sort((a, b) => {
        if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
        if (sortBy === "title") return a.title.localeCompare(b.title);
        // Default newest
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }, [allBlogs, selectedCategory, debouncedSearch, readTimeFilter, sortBy]);

  const isFiltering = searchTerm !== "" || selectedCategory !== "all" || readTimeFilter !== "all";
  
  // When no filters are active, top story becomes cover story
  const coverStory = !isFiltering && filteredBlogs.length > 0 ? filteredBlogs[0] : null;
  const feedPosts = !isFiltering && coverStory ? filteredBlogs.slice(1) : filteredBlogs;

  return (
    <div className="bg-[#F8F9FC] min-h-screen text-slate-900 selection:bg-blue-600 selection:text-white">
      
      {/* ══ CINEMATIC HERO SECTION ══════════════════════════════════ */}
      <header className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-white border-b border-slate-200/80 overflow-hidden">
        
        {/* Architectural grid background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: "linear-gradient(rgba(15,23,42,1) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,1) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-blue-500/10 blur-[90px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            
            {/* Issue Edition Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/5 backdrop-blur-md border border-slate-200/80 mb-6 shadow-sm"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-800">
                The DiscoverArch Journal
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-[10px] font-bold tracking-widest text-slate-500">
                Editorial &amp; Perspectives
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] mb-5"
            >
              Architectural <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent">Intelligence</span> &amp; Perspectives
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-9 font-normal"
            >
              Curated intelligence on architecture, design philosophy, spatial discourse, and the evolving future of built environments.
            </motion.p>

            {/* ── Search & Discovery Input ── */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative max-w-xl mx-auto"
            >
              <div className="relative flex items-center shadow-lg shadow-slate-200/50 rounded-2xl">
                <Search className="absolute left-4 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search articles, design movements, authors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-14 bg-white border border-slate-200 pl-11 pr-24 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all text-sm font-medium"
                />
                
                {/* Clear / Shortcut indicator */}
                <div className="absolute right-3.5 flex items-center gap-1.5">
                  {searchTerm ? (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
                      title="Clear search"
                    >
                      <X size={13} />
                    </button>
                  ) : (
                    <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 text-[10px] font-bold text-slate-400 bg-slate-100 rounded-md border border-slate-200">
                      /
                    </kbd>
                  )}
                </div>
              </div>

              {/* Live search match counter */}
              {searchTerm && (
                <p className="text-xs text-slate-500 mt-2.5 font-medium text-left px-2">
                  Found <strong className="text-blue-600">{filteredBlogs.length}</strong> matching articles for "{searchTerm}"
                </p>
              )}
            </motion.div>

            {/* ── Live Stats Capsules ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mt-10 pt-8 border-t border-slate-100"
            >
              {[
                { value: `${allBlogs.length}`, label: "Articles Published" },
                { value: `${Math.max(1, categories.length - 1)}`, label: "Topics Covered" },
                { value: `${totalReadTime}m`, label: "Reading Material" },
                { value: "15k+", label: "Design Readers" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-2 rounded-xl bg-slate-50/60 border border-slate-100">
                  <span className="block text-lg sm:text-xl font-black text-slate-900 leading-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </header>

      {/* ══ STICKY INTERACTIVE CONTROLS BAR ═════════════════════════ */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-3">
            
            {/* Category Ribbon */}
            <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar w-full md:w-auto py-1">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                const count =
                  cat === "all"
                    ? allBlogs.length
                    : allBlogs.filter((p) => p.tags?.some((t) => t.toLowerCase() === cat)).length;

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all whitespace-nowrap flex-shrink-0 border ${
                      isActive
                        ? "bg-slate-900 text-white border-slate-900 shadow-md"
                        : "bg-white text-slate-600 border-slate-200/90 hover:border-slate-400 hover:text-slate-900"
                    }`}
                  >
                    <span>{cat === "all" ? "All Topics" : cat}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[9px] font-black ${
                        isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Tools: Read Time + Sort + View Mode Switcher */}
            <div className="flex items-center gap-2.5 w-full md:w-auto justify-between md:justify-end shrink-0">
              
              {/* Read Time Filter */}
              <select
                value={readTimeFilter}
                onChange={(e) => setReadTimeFilter(e.target.value)}
                className="text-[11px] font-bold uppercase tracking-wider bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-400"
              >
                <option value="all">Any Duration</option>
                <option value="quick">Quick (&lt; 5 min)</option>
                <option value="medium">Standard (5-10 min)</option>
                <option value="deep">Deep Dive (10+ min)</option>
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-[11px] font-bold uppercase tracking-wider bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-400"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Alphabetical</option>
              </select>

              {/* View Switcher (Grid vs List) */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200 shrink-0">
                <button
                  onClick={() => setViewMode("grid")}
                  title="Grid View"
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === "grid" ? "bg-white text-blue-600 shadow-sm" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  title="Editorial List View"
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === "list" ? "bg-white text-blue-600 shadow-sm" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <List size={15} />
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* ══ MAIN CONTENT FEED ═══════════════════════════════════════ */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Top Cover Story (Shown when not filtering) */}
        {coverStory && <CoverStorySpotlight post={coverStory} />}

        {/* Trending Stories Rail (Shown when not filtering) */}
        {!isFiltering && trendingPosts.length > 0 && (
          <TrendingEditorialStrip posts={trendingPosts} />
        )}

        {/* Feed Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <h2 className="text-base sm:text-lg font-black uppercase tracking-wider text-slate-900">
              {isFiltering ? "Filtered Perspectives" : "Latest Perspectives & Stories"}
            </h2>
            <span className="text-[10px] font-bold text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
              {filteredBlogs.length} {filteredBlogs.length === 1 ? "Story" : "Stories"}
            </span>
          </div>

          {isFiltering && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setReadTimeFilter("all");
              }}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors"
            >
              Reset Filters <X size={12} />
            </button>
          )}
        </div>

        {/* Feed List / Grid */}
        {filteredBlogs.length === 0 ? (
          /* Empty State */
          <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 shadow-sm max-w-2xl mx-auto p-8">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 mx-auto mb-4">
              <Compass size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Stories Match Your Criteria</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto mb-6 leading-relaxed">
              We couldn't find any architectural articles matching your current search or topic filters.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setReadTimeFilter("all");
                }}
                className="px-6 py-2.5 rounded-full bg-slate-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-blue-600 transition-colors shadow-sm"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        ) : viewMode === "grid" ? (
          /* ── GRID MODE ── */
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {feedPosts.map((post) => (
              <MagazineGridCard key={post._id || post.slug} post={post} />
            ))}
          </motion.div>
        ) : (
          /* ── LIST MODE ── */
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-5 max-w-5xl mx-auto"
          >
            {feedPosts.map((post) => (
              <EditorialListRow key={post._id || post.slug} post={post} />
            ))}
          </motion.div>
        )}

        {/* ══ LUXURY NEWSLETTER & DIGEST SECTION ═════════════════════ */}
        <ArchitecturalDigestNewsletter />

        {/* ══ CONTRIBUTOR / WRITE FOR DISCOVERARCH INVITATION ═══════ */}
        <ContributorCallout />

      </main>

    </div>
  );
}
