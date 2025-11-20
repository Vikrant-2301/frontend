"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ArrowUpRight,
  TrendingUp,
  Mail,
  Star,
  Linkedin,
  Instagram,
  Youtube,
  ChevronRight,
  Frown,
  Loader2,
  CheckCircle,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useDebounce } from "@/hooks/useDebounce";

// --- 1. API & Helpers ---
const fetchPublicBlogs = async () => {
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
  const res = await fetch(`${API_BASE_URL}/blogs`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
};

const getAuthorName = (author) => author?.name || "DiscoverArch Team";
const getInitials = (name) => (name ? name.slice(0, 2).toUpperCase() : "DA");
const getReadTime = (content) => {
  const text = content || "";
  const words = text.trim().split(/\s+/).length;
  const time = Math.ceil(words / 200);
  return `${time} min`;
};

// --- 2. Components ---

// Skeleton Loader
const BlogSkeleton = () => (
  <div className="space-y-4 mb-10">
    <div className="aspect-[16/9] w-full bg-slate-200 rounded-2xl animate-pulse" />
    <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse" />
    <div className="h-3 w-1/2 bg-slate-200 rounded animate-pulse" />
  </div>
);

// Standard List Card (Horizontal layout for main feed)
const BlogCard = ({ post }) => {
  const authorName = getAuthorName(post.author);
  const readTime = getReadTime(post.content);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group flex flex-col md:flex-row gap-6 mb-12 items-start pb-12 border-b border-slate-100 last:border-0"
    >
      {/* Image */}
      <Link
        href={`/blog/${post.slug}`}
        className="w-full md:w-5/12 shrink-0 overflow-hidden rounded-2xl relative aspect-[4/3]"
      >
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col h-full pt-1">
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
          <span>{post.tags?.[0] || "Design"}</span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500 font-medium normal-case tracking-normal">
            {readTime} read
          </span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors">
            {post.title}
          </h3>
        </Link>

        <p className="text-slate-500 text-base leading-relaxed line-clamp-2 mb-5">
          {post.metaDescription}
        </p>

        <div className="flex items-center gap-3 mt-auto">
          <Avatar className="h-8 w-8 border border-slate-100">
            <AvatarImage src={`https://avatar.vercel.sh/${authorName}`} />
            <AvatarFallback className="text-xs bg-slate-100 text-slate-600">
              {getInitials(authorName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">
              {authorName}
            </span>
            <span className="text-[10px] text-slate-400 font-medium">
              {format(new Date(post.createdAt), "MMM d, yyyy")}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Featured Hero Card (Big Top Card)
const FeaturedCard = ({ post }) => {
  const authorName = getAuthorName(post.author);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mb-20 group relative overflow-hidden rounded-[2rem] shadow-2xl"
    >
      <Link
        href={`/blog/${post.slug}`}
        className="block relative h-[500px] md:h-[600px]"
      >
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-90" />

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col items-start">
          <span className="bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 shadow-lg">
            Featured Story
          </span>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight max-w-5xl mb-6 drop-shadow-sm group-hover:text-blue-200 transition-colors">
            {post.title}
          </h2>

          <div className="flex items-center gap-4 text-white/80">
            <Avatar className="h-10 w-10 border-2 border-white/20">
              <AvatarImage src={`https://avatar.vercel.sh/${authorName}`} />
              <AvatarFallback className="bg-white/10 text-white">
                {getInitials(authorName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white">{authorName}</span>
              <span className="text-xs text-white/60">
                {format(new Date(post.createdAt), "MMMM dd, yyyy")}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// --- 3. Sidebar Widgets ---

const SidebarWidget = ({ title, children, icon: Icon, className }) => (
  <div
    className={`bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-8 ${className}`}
  >
    <h3 className="font-bold text-slate-900 mb-6 text-xs uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 pb-4">
      {Icon && <Icon size={14} className="text-blue-600" />}
      {title}
    </h3>
    {children}
  </div>
);

const TrendingWidget = ({ posts }) => (
  <SidebarWidget title="Trending Now" icon={TrendingUp}>
    <div className="space-y-6">
      {posts.slice(0, 4).map((post, index) => (
        <Link
          href={`/blog/${post.slug}`}
          key={post._id}
          className="group flex gap-4 items-start"
        >
          <span className="text-3xl font-black text-slate-100 group-hover:text-blue-600 transition-colors leading-none -mt-1">
            0{index + 1}
          </span>
          <div>
            <h4 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
              {post.title}
            </h4>
            <p className="text-[10px] uppercase tracking-wide text-slate-400 mt-2 font-medium">
              {getAuthorName(post.author)}
            </p>
          </div>
        </Link>
      ))}
    </div>
  </SidebarWidget>
);

// --- UPDATED: Functional Newsletter Widget ---
const NewsletterWidget = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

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

      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setEmail("");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-8 text-white mb-8 relative overflow-hidden shadow-xl">
      <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />

      <div className="relative z-10">
        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-6 text-blue-300">
          <Mail size={20} />
        </div>
        <h3 className="text-xl font-bold mb-2">Architectural Digest</h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Get the latest design trends, competition updates, and resources
          delivered to your inbox weekly.
        </p>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-500/20 border border-green-500/30 text-green-200 p-4 rounded-xl flex items-center gap-3"
          >
            <CheckCircle size={20} />
            <span className="text-sm font-medium">You're subscribed!</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              disabled={status === "loading"}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:bg-white/10 focus:border-blue-500 transition-all text-sm"
              required
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl text-sm hover:bg-blue-50 transition-colors disabled:opacity-70 flex justify-center items-center gap-2"
            >
              {status === "loading" && (
                <Loader2 className="animate-spin w-4 h-4" />
              )}
              Subscribe Free
            </button>
            {status === "error" && (
              <p className="text-xs text-red-400 text-center mt-2">
                Something went wrong. Try again.
              </p>
            )}
          </form>
        )}

        <p className="text-[10px] text-slate-500 mt-4 text-center uppercase tracking-wider">
          No spam, unsubscribe anytime.
        </p>
      </div>
    </div>
  );
};

// --- UPDATED: Student Project Awards Widget ---
const CompetitionPromoWidget = () => (
  <SidebarWidget title="Featured Competition" icon={Star}>
    <div className="rounded-xl overflow-hidden relative h-56 mb-5 group cursor-pointer">
      <Image
        src="/assets/ui/comp.png"
        alt="Student Project Awards 2025"
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
      <div className="absolute bottom-0 left-0 p-5 w-full">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold bg-green-500 text-white px-2 py-0.5 rounded uppercase tracking-wide">
            Open Now
          </span>
        </div>
        <h4 className="font-bold text-white text-lg leading-tight">
          Student Project Awards 2025
        </h4>
      </div>
    </div>
    <Button
      asChild
      className="w-full font-bold bg-slate-900 hover:bg-blue-700 transition-colors rounded-xl h-12"
    >
      <Link href="/competitions/student-project-awards-2025">
        View Brief & Register <ArrowUpRight className="w-4 h-4 ml-2" />
      </Link>
    </Button>
  </SidebarWidget>
);

// --- UPDATED: Real Social Links ---
const SocialsWidget = () => (
  <div className="flex gap-3 mb-10">
    {[
      {
        icon: Linkedin,
        href: "https://www.linkedin.com/company/discoverarch/",
        label: "LinkedIn",
      },
      {
        icon: Instagram,
        href: "https://instagram.com/discoverarch",
        label: "Instagram",
      },
      {
        icon: Youtube,
        href: "https://www.youtube.com/@discoverarch",
        label: "YouTube",
      },
      {
        icon: FaWhatsapp,
        href: "https://wa.me/+919839101119",
        label: "WhatsApp",
      },
    ].map((Item, i) => (
      <a
        key={i}
        href={Item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={Item.label}
        className="flex-1 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-600 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
      >
        <Item.icon size={20} />
      </a>
    ))}
  </div>
);

// --- 4. Main Page Layout ---

export default function BlogListPage() {
  const [allBlogs, setAllBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        setLoading(true);
        const data = await fetchPublicBlogs();
        setAllBlogs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, []);

  const categories = useMemo(() => {
    const allTags = allBlogs.flatMap((post) => post.tags || []);
    return ["all", ...new Set(allTags.map((tag) => tag.toLowerCase()))];
  }, [allBlogs]);

  const trendingPosts = useMemo(() => {
    return [...allBlogs].sort(() => 0.5 - Math.random()).slice(0, 4);
  }, [allBlogs]);

  const trendingAuthors = useMemo(() => {
    const authors = allBlogs.map((b) => getAuthorName(b.author));
    return [...new Set(authors)].slice(0, 5);
  }, [allBlogs]);

  const filteredBlogs = useMemo(() => {
    return allBlogs
      .filter((post) => {
        const categoryMatch =
          selectedCategory === "all" ||
          post.tags?.map((tag) => tag.toLowerCase()).includes(selectedCategory);
        const authorName = getAuthorName(post.author);
        const searchMatch =
          debouncedSearchTerm === "" ||
          post.title
            .toLowerCase()
            .includes(debouncedSearchTerm.toLowerCase()) ||
          post.metaDescription
            .toLowerCase()
            .includes(debouncedSearchTerm.toLowerCase()) ||
          authorName.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
        return categoryMatch && searchMatch;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [allBlogs, selectedCategory, debouncedSearchTerm]);

  return (
    <div className="bg-[#FAFBFC] min-h-screen font-sans text-slate-900 selection:bg-blue-100">
      <div className="container mx-auto px-4 lg:px-8 pt-32 pb-20">
        {/* --- Header --- */}
        <header className="flex flex-col md:flex-row justify-between items-end border-b border-slate-200 pb-8 mb-14 gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900">
              The Journal<span className="text-blue-600">.</span>
            </h1>
            <p className="mt-4 text-slate-500 text-xl max-w-lg leading-relaxed">
              Curated perspectives on architecture, design & the future of built
              environments.
            </p>
          </div>
          <div className="relative w-full md:w-96 group">
            <div className="absolute inset-0 bg-blue-100 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-14 bg-white border-slate-200 rounded-2xl shadow-sm focus:border-blue-500 focus:ring-0 transition-all text-base relative z-10"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-20" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* --- LEFT CONTENT (8 cols) --- */}
          <main className="lg:col-span-8">
            {loading ? (
              <>
                <div className="w-full h-[500px] bg-slate-200 rounded-[2rem] animate-pulse mb-12" />
                {[1, 2, 3].map((n) => (
                  <BlogSkeleton key={n} />
                ))}
              </>
            ) : error ? (
              <div className="p-12 bg-red-50 text-red-600 rounded-2xl text-center border border-red-100">
                <p className="font-bold">Unable to load content</p>
                <p className="text-sm opacity-80 mt-1">{error}</p>
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="text-center py-32 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <Frown className="mx-auto w-16 h-16 text-slate-200 mb-4" />
                <h3 className="text-2xl font-bold text-slate-900">
                  No stories found
                </h3>
                <p className="text-slate-500 mt-2 mb-6">
                  Try adjusting your search or category filters.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <>
                {/* Hero Article (First one) */}
                {searchTerm === "" &&
                  selectedCategory === "all" &&
                  filteredBlogs.length > 0 && (
                    <FeaturedCard post={filteredBlogs[0]} />
                  )}

                {/* Latest Stories Header */}
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Latest Stories
                  </h3>
                  <div className="h-px flex-1 bg-slate-200 ml-6 opacity-50" />
                </div>

                {/* Standard Feed */}
                <div className="flex flex-col">
                  {(searchTerm === "" && selectedCategory === "all"
                    ? filteredBlogs.slice(1)
                    : filteredBlogs
                  ).map((post) => (
                    <BlogCard key={post._id} post={post} />
                  ))}
                </div>

                {/* Load More Button (Visual only) */}
                <div className="mt-12 text-center">
                  <Button
                    variant="outline"
                    className="h-14 px-10 rounded-full border-slate-300 text-slate-600 hover:text-slate-900 hover:border-slate-900 transition-all text-base font-medium"
                  >
                    Load More Articles
                  </Button>
                </div>
              </>
            )}
          </main>

          {/* --- RIGHT SIDEBAR (4 cols) - STICKY --- */}
          <aside className="lg:col-span-4 sticky top-28 space-y-10">
            {/* 1. Newsletter (High Priority) */}
            <NewsletterWidget />

            {/* 2. Socials */}
            <SocialsWidget />

            {/* 3. Topics Cloud */}
            <SidebarWidget title="Explore Topics">
              <div className="flex flex-wrap gap-2">
                {categories.slice(0, 12).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border ${
                      selectedCategory === cat
                        ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/20"
                        : "bg-slate-50 text-slate-600 border-slate-100 hover:border-blue-200 hover:bg-white hover:text-blue-600"
                    }`}
                  >
                    {cat === "all" ? "All Topics" : cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </SidebarWidget>

            {/* 4. Trending Posts */}
            {trendingPosts.length > 0 && (
              <TrendingWidget posts={trendingPosts} />
            )}

            {/* 5. Competition Ad */}
            <CompetitionPromoWidget />

            {/* 6. Authors */}
            <SidebarWidget title="Top Contributors" icon={Search}>
              <ul className="space-y-5">
                {trendingAuthors.map((authorName, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between group cursor-pointer p-2 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10 border border-slate-200">
                        <AvatarImage
                          src={`https://avatar.vercel.sh/${authorName}`}
                        />
                        <AvatarFallback className="text-xs">
                          {getInitials(authorName)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors block">
                          {authorName}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                          Editor
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      size={16}
                      className="text-slate-300 group-hover:text-blue-600 transition-colors"
                    />
                  </li>
                ))}
              </ul>
            </SidebarWidget>
          </aside>
        </div>
      </div>
    </div>
  );
}
