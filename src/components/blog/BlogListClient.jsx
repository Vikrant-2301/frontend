"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search, ArrowUpRight, Mail, Linkedin, Instagram, Youtube,
  Frown, Loader2, CheckCircle, Clock, BookOpen, TrendingUp,
  ArrowRight, Tag, Users, Layers,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { useDebounce } from "@/hooks/useDebounce";

const getAuthorName = (a) => a?.name || "DiscoverArch Team";
const getInitials = (n) => (n ? n.slice(0, 2).toUpperCase() : "DA");
const getReadTime = (c) => {
  const w = ((c || "").replace(/<[^>]+>/g, "").trim().split(/\s+/).length);
  return `${Math.max(1, Math.ceil(w / 200))} min`;
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

/* ── Featured Card ───────────────────────────────────────────────── */
const FeaturedCard = ({ post }) => {
  const authorName = getAuthorName(post.author);
  const readTime = getReadTime(post.content);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 group"
    >
      {/* Landscape image — full width, fixed height */}
      <Link href={`/blog/${post.slug}`} className="block relative w-full h-[300px] md:h-[420px] rounded-2xl overflow-hidden bg-slate-900 shadow-lg">
        <Image
          src={post.featuredImage} alt={post.title} fill
          className="object-cover object-center transition-transform duration-[2s] group-hover:scale-105 opacity-90"
          priority
        />
        {/* gradient overlay bottom-up */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
        {/* Featured badge */}
        <div className="absolute top-5 left-5 flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-white text-slate-900 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" /> Featured
          </span>
          {post.tags?.slice(0, 2).map((tag) => (
            <span key={tag} className="bg-white/15 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest backdrop-blur-md border border-white/20">
              {tag}
            </span>
          ))}
        </div>
        {/* Text inside image (bottom) */}
        <div className="absolute bottom-0 inset-x-0 p-5 md:p-8">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-2 drop-shadow-sm group-hover:text-blue-200 transition-colors" style={{ letterSpacing: "-0.02em" }}>
            {post.title}
          </h2>
          {post.metaDescription && (
            <p className="text-white/70 text-sm line-clamp-2 hidden md:block mb-4 max-w-2xl">{post.metaDescription}</p>
          )}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shrink-0">
                {getInitials(authorName)}
              </div>
              <div>
                <span className="block text-sm font-bold text-white/90">{authorName}</span>
                <span className="flex items-center gap-1 text-xs text-white/55">
                  <Clock size={10} /> {readTime} read · {format(new Date(post.createdAt), "MMM d, yyyy")}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full group-hover:bg-blue-600 group-hover:border-blue-600 transition-all">
              Read <ArrowRight size={13} />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

/* ── Blog Card (Grid) ────────────────────────────────────────────── */
const BlogCard = ({ post }) => {
  const authorName = getAuthorName(post.author);
  const readTime = getReadTime(post.content);
  return (
    <motion.div variants={fadeUp} className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
        <Image src={post.featuredImage} alt={post.title} fill className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {post.tags?.[0] && (
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-700 shadow-sm">
            {post.tags[0]}
          </div>
        )}
      </Link>
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 mb-3 uppercase tracking-wider">
          <span>{format(new Date(post.createdAt), "MMM dd, yyyy")}</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <Clock size={10} /> <span>{readTime} read</span>
        </div>
        <Link href={`/blog/${post.slug}`} className="block mb-3 flex-1">
          <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors line-clamp-3" style={{ letterSpacing: "-0.01em" }}>
            {post.title}
          </h3>
        </Link>
        {post.metaDescription && (
          <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">{post.metaDescription}</p>
        )}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-[9px] font-bold">
              {getInitials(authorName)}
            </div>
            <span className="text-xs font-semibold text-slate-600 truncate max-w-[100px]">{authorName}</span>
          </div>
          <Link href={`/blog/${post.slug}`} className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors">
            Read <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Newsletter Widget ───────────────────────────────────────────── */
const NewsletterWidget = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const handleSubmit = async (e) => {
    e.preventDefault(); if (!email) return; setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      if (!res.ok) throw new Error(); setStatus("success"); setEmail("");
    } catch { setStatus("error"); }
  };
  return (
    <div className="rounded-2xl p-5 mb-5 relative overflow-hidden" style={{ background: "linear-gradient(135deg,#0c1445 0%,#1a2f72 50%,#1e40af 100%)" }}>
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="relative z-10">
        <div className="w-9 h-9 bg-white/10 border border-white/15 rounded-xl flex items-center justify-center mb-3 text-blue-300"><Mail size={16} /></div>
        <h3 className="text-white font-bold text-sm mb-1">Architectural Digest</h3>
        <p className="text-blue-200/70 text-xs leading-relaxed mb-4">Weekly design trends & competition updates. No spam.</p>
        {status === "success" ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-500/20 border border-green-400/30 text-green-300 p-3 rounded-xl flex items-center gap-2">
            <CheckCircle size={14} /> <span className="text-xs font-semibold">You're subscribed!</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" disabled={status === "loading"}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/12 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-400/60 transition-all text-xs" required />
            <button type="submit" disabled={status === "loading"}
              className="w-full py-2.5 bg-white text-slate-900 font-bold rounded-xl text-xs hover:bg-blue-50 transition-colors flex justify-center items-center gap-2 disabled:opacity-70">
              {status === "loading" && <Loader2 className="animate-spin w-3 h-3" />} Subscribe Free
            </button>
            {status === "error" && <p className="text-xs text-red-400 text-center">Error. Try again.</p>}
          </form>
        )}
      </div>
    </div>
  );
};

/* ── Tags Widget ─────────────────────────────────────────────────── */
const TagsWidget = ({ categories, selected, onSelect }) => (
  <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 mb-5">
    <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 mb-3 pb-3 border-b border-slate-100">
      <Tag size={11} className="text-blue-600" /> Browse Topics
    </h3>
    <div className="flex flex-wrap gap-1.5">
      {categories.slice(0, 15).map((cat) => {
        const isActive = selected === cat;
        return (
          <button key={cat} onClick={() => onSelect(cat)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${isActive ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-800"}`}>
            {cat === "all" ? "All" : cat}
          </button>
        );
      })}
    </div>
  </div>
);

/* ── Trending Widget ─────────────────────────────────────────────── */
const TrendingWidget = ({ posts }) => (
  <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 mb-5">
    <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 mb-4 pb-3 border-b border-slate-100">
      <TrendingUp size={11} className="text-blue-600" /> Trending Now
    </h3>
    <div className="space-y-4">
      {posts.slice(0, 4).map((post, i) => (
        <Link href={`/blog/${post.slug}`} key={post._id} className="group flex gap-3 items-start">
          <span className="text-2xl font-black text-slate-100 group-hover:text-blue-500 transition-colors leading-none shrink-0 w-7">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 text-xs leading-snug group-hover:text-blue-700 transition-colors line-clamp-2 mb-1">{post.title}</h4>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{getAuthorName(post.author)}</p>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

/* ── Socials Widget ──────────────────────────────────────────────── */
const SocialsWidget = () => (
  <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 mb-5">
    <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 mb-3 pb-3 border-b border-slate-100">
      <Users size={11} className="text-blue-600" /> Follow Us
    </h3>
    <div className="grid grid-cols-2 gap-2">
      {[
        { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/discoverarch/", bg: "#0A66C2" },
        { icon: Instagram, label: "Instagram", href: "https://instagram.com/discoverarch", bg: "#E4405F" },
        { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@discoverarch", bg: "#FF0000" },
        { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/+919839101119", bg: "#25D366" },
      ].map((item) => (
        <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-slate-500 text-xs font-semibold transition-all duration-300"
          onMouseEnter={(e) => { e.currentTarget.style.background = item.bg; e.currentTarget.style.borderColor = item.bg; e.currentTarget.style.color = "white"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = ""; e.currentTarget.style.borderColor = ""; e.currentTarget.style.color = ""; }}>
          <item.icon size={13} /> {item.label}
        </a>
      ))}
    </div>
  </div>
);

/* ── Main Component ──────────────────────────────────────────────── */
export default function BlogListClient({ initialBlogs }) {
  const [allBlogs] = useState(initialBlogs || []);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const debouncedSearch = useDebounce(searchTerm, 300);

  const categories = useMemo(() => {
    const tags = allBlogs.flatMap((p) => p.tags || []);
    return ["all", ...new Set(tags.map((t) => t.toLowerCase()))];
  }, [allBlogs]);

  const trendingPosts = useMemo(() => [...allBlogs].sort(() => 0.5 - Math.random()).slice(0, 4), [allBlogs]);

  const filteredBlogs = useMemo(() => {
    return allBlogs
      .filter((post) => {
        const catMatch = selectedCategory === "all" || post.tags?.map((t) => t.toLowerCase()).includes(selectedCategory);
        const q = debouncedSearch.toLowerCase();
        const searchMatch = !q || post.title.toLowerCase().includes(q) ||
          (post.metaDescription || "").toLowerCase().includes(q) ||
          getAuthorName(post.author).toLowerCase().includes(q);
        return catMatch && searchMatch;
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [allBlogs, selectedCategory, debouncedSearch]);

  const isFiltered = searchTerm !== "" || selectedCategory !== "all";
  const featuredPost = !isFiltered && filteredBlogs[0];
  const gridPosts = isFiltered ? filteredBlogs : filteredBlogs.slice(1);

  return (
    <div className="bg-[#F8F9FB] min-h-screen text-slate-900">

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <div className="relative pt-28 pb-14 md:pt-36 md:pb-18 bg-white border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[180px] bg-blue-400/10 blur-3xl rounded-full pointer-events-none" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div initial="initial" animate="animate" variants={stagger} className="max-w-2xl mx-auto text-center">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest mb-5 border border-blue-100">
              <BookOpen size={12} /> The DiscoverArch Journal
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 leading-tight" style={{ letterSpacing: "-0.025em" }}>
              Editorial &amp; <span className="text-blue-600">Perspectives</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-base text-slate-500 max-w-lg mx-auto leading-relaxed mb-7">
              Curated intelligence on architecture, design trends, and the future of built environments.
            </motion.p>
                        {/* Search */}
            <motion.div variants={fadeUp} className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 z-10" />
              <input type="text" placeholder="Search articles, topics, authors..."
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-12 bg-white border border-slate-200 shadow-sm pl-11 pr-5 rounded-full text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all text-sm" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Category Bar ───────────────────────────────────────────── */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto hide-scrollbar">
            {categories.slice(0, 14).map((cat) => {
              const count = cat === "all" ? allBlogs.length : allBlogs.filter((p) => p.tags?.map((t) => t.toLowerCase()).includes(cat)).length;
              const isActive = selectedCategory === cat;
              return (
                <button key={cat} onClick={() => setSelectedCategory(cat)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap flex-shrink-0 border ${isActive ? "bg-slate-900 text-white border-slate-900 shadow" : "bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-800"}`}>
                  {cat === "all" ? "All Topics" : cat}
                  <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-black ${isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-400"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Main Content ───────────────────────────────────────────── */}
      <div className="container mx-auto px-4 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          {/* Feed */}
          <main className="w-full lg:w-[64%] xl:w-[67%] min-w-0">
            {filteredBlogs.length === 0 ? (
              <div className="py-24 text-center bg-white rounded-2xl border border-slate-200 shadow-sm">
                <Frown className="mx-auto w-12 h-12 text-slate-200 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No stories found</h3>
                <p className="text-slate-500 mb-6 text-sm">Try adjusting your search or filters.</p>
                <button onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}
                  className="px-6 py-2.5 rounded-full border border-slate-300 text-slate-700 text-sm font-bold hover:border-slate-900 hover:text-slate-900 transition-all">
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                {featuredPost && <FeaturedCard post={featuredPost} />}
                <div className="flex items-center gap-4 mb-7">
                  <h2 className="text-xs font-black text-slate-900 uppercase tracking-widest whitespace-nowrap">
                    {isFiltered ? "Results" : "Latest Stories"}
                  </h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                  <span className="text-[10px] font-bold text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-200">
                    {gridPosts.length} {gridPosts.length === 1 ? "article" : "articles"}
                  </span>
                </div>
                <motion.div initial="initial" animate="animate" variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {gridPosts.map((post) => <BlogCard key={post._id} post={post} />)}
                </motion.div>
              </>
            )}
          </main>

          {/* Sidebar */}
          <aside className="w-full lg:w-[36%] xl:w-[33%] min-w-0">
            <div className="sticky top-28">
              
              <TagsWidget categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
              {trendingPosts.length > 0 && <TrendingWidget posts={trendingPosts} />}
              <SocialsWidget />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
