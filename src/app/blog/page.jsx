// src/app/blog/page.jsx
"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Loader2,
  Calendar,
  User,
  Search,
  Frown,
  Linkedin,
  Heart,
  Share2,
  Eye,
} from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebounce } from "@/hooks/useDebounce";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

// --- Fetch Blogs ---
const fetchPublicBlogs = async () => {
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
  // --- FIX: Added { cache: 'no-store' } to ensure fresh data ---
  const res = await fetch(`${API_BASE_URL}/blogs`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
};

// --- MODIFIED HELPER ---
const getAuthorName = (author) => {
  if (!author) return "DiscoverArch Team";
  // The author object is now from the Author model
  return author.name || "DiscoverArch Team";
};

const getInitials = (name) => {
  if (!name) return "DA";
  const names = name.split(" ");
  return names.length > 1
    ? `${names[0][0]}${names[names.length - 1][0]}`
    : name.slice(0, 2);
};
// --- END HELPER ---

// --- New "Unique" Blog Card ---
const BlogCard = ({ post }) => {
  const authorName = getAuthorName(post.author);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="mb-8 break-inside-avoid"
    >
      <Link
        href={`/blog/${post.slug}`}
        className="group block h-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-xl"
      >
        <div className="relative w-full aspect-[16/10] overflow-hidden">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-5 flex flex-col">
          <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
            <div className="flex items-center gap-2">
              <User size={14} />
              <span className="truncate">{authorName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} />
              {/* --- FIX: Changed "yyyY" to "yyyy" --- */}
              <span>{format(new Date(post.createdAt), "MMM dd, yyyy")}</span>
            </div>
          </div>
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition line-clamp-2">
            {post.title}
          </h3>
          <p className="mt-2 text-sm text-gray-600 line-clamp-3">
            {post.metaDescription}
          </p>
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
            <div className="flex flex-wrap gap-2">
              {post.tags?.slice(0, 1).map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded-full capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <div className="flex items-center gap-1" title="Views">
                <Eye size={16} />
                <span className="text-xs">{post.viewCount || 0}</span>
              </div>
              <div className="flex items-center gap-1" title="Likes">
                <Heart size={16} />
                <span className="text-xs">{post.likeCount || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// --- Sidebar Components ---
const PopularTopics = ({ categories, selectedCategory, onSelectCategory }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
    <h3 className="font-semibold text-gray-900 mb-4 text-lg">Popular Topics</h3>
    <div className="flex flex-wrap gap-2">
      {categories.slice(0, 7).map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
            selectedCategory === cat
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {cat === "all" ? (
            "All Topics"
          ) : (
            <span className="capitalize">{cat}</span>
          )}
        </button>
      ))}
    </div>
  </div>
);

const TrendingAuthors = ({ authors }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-900 mb-4 text-lg">
        Trending Authors
      </h3>
      <ul className="space-y-4">
        {authors.map((authorName, index) => (
          <li key={index} className="flex items-center gap-3 group">
            <Avatar className="h-10 w-10">
              <AvatarImage src={`https://avatar.vercel.sh/${authorName}`} />
              <AvatarFallback>{getInitials(authorName)}</AvatarFallback>
            </Avatar>
            <div>
              <span className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition truncate">
                {authorName}
              </span>
              <p className="text-xs text-gray-500">Community Writer</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// --- Main Blog Page ---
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

  const trendingAuthors = useMemo(() => {
    const authors = allBlogs.map((b) => getAuthorName(b.author));
    return [...new Set(authors)].slice(0, 4);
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
    <div className="bg-slate-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <header className="text-center pt-8 pb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight"
          >
            DiscoverArch Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 max-w-2xl mx-auto text-lg text-gray-600"
          >
            Insights, articles, and updates from the world of architecture and
            design.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <main className="lg:col-span-8 xl:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative mb-8"
            >
              <Input
                id="search"
                type="text"
                placeholder="Search articles, authors, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 text-base rounded-xl shadow-sm border-gray-200 bg-white"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            </motion.div>

            {loading ? (
              <div className="text-center py-20">
                <Loader2 className="mx-auto w-12 h-12 animate-spin text-blue-600" />
              </div>
            ) : error ? (
              <p className="text-center text-red-600">{error}</p>
            ) : filteredBlogs.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100"
              >
                <Frown className="mx-auto w-12 h-12 text-gray-400" />
                <h2 className="mt-4 text-2xl font-semibold text-gray-800">
                  No Posts Found
                </h2>
                <p className="mt-2 text-gray-500">
                  Try searching for another keyword or category.
                </p>
              </motion.div>
            ) : (
              <motion.div
                className="w-full md:columns-2 lg:columns-2 xl:columns-3 gap-8"
                layout
              >
                <AnimatePresence>
                  {filteredBlogs.map((post) => (
                    <BlogCard key={post._id} post={post} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </main>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-4 xl:col-span-3"
          >
            <div className="sticky top-28 space-y-8">
              <PopularTopics
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
              <TrendingAuthors authors={trendingAuthors} />
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-gray-700 text-center">
                <Linkedin className="w-8 h-8 mb-3 text-blue-700" />
                <span className="text-sm font-semibold">
                  Follow DiscoverArch on LinkedIn
                </span>
                <p className="text-xs text-gray-500 mt-1">
                  For daily insights and updates.
                </p>
                <Button asChild size="sm" className="mt-4 w-full">
                  <a
                    href="https://www.linkedin.com/company/discoverarch/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Follow
                  </a>
                </Button>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
