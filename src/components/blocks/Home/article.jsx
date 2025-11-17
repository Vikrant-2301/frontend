// src/components/blocks/Home/article.jsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { format, formatDistanceToNow } from "date-fns";
import { Loader2, ArrowRight } from "lucide-react";

// API function
const fetchPublicBlogs = async () => {
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
  const res = await fetch(`${API_BASE_URL}/blogs`);
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
};

// --- MODIFIED HELPER ---
const getAuthorName = (author) => {
  if (!author) return "DiscoverArch Team";
  // The author object is now from the Author model
  return author.name || "DiscoverArch Team";
};
// --- END HELPER ---

const ArticleCard = ({ post }) => {
  const postDate = new Date(post.createdAt);
  const timeAgo = formatDistanceToNow(postDate, { addSuffix: true });
  const authorName = getAuthorName(post.author);

  return (
    <div className="bg-white m-3 my-10 shadow-lg rounded-3xl relative min-w-[320px] max-w-[320px] flex flex-col group">
      <div className="relative w-full h-48 overflow-hidden rounded-t-3xl">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded-full uppercase">
            {post.tags?.[0] || "Article"}
          </span>
          <span className="text-xs text-gray-500">{timeAgo}</span>
        </div>

        <h3 className="text-lg font-bold text-black group-hover:text-blue-700 transition-colors flex-grow">
          {post.title}
        </h3>

        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
          <div>
            <h4 className="text-sm font-semibold text-gray-800 truncate">
              {authorName}
            </h4>
            <h5 className="text-xs text-gray-500">
              {format(postDate, "MMMM dd, yyyy")}
            </h5>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="p-2 rounded-full bg-gray-100 group-hover:bg-blue-600 group-hover:text-white text-gray-500 transition-all"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

const Articles = ({ className }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPublicBlogs();
        setPosts(data.slice(0, 4)); // Get latest 4 posts
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  return (
    <div className={`bg-slate-50 py-20 ${className}`} id="blog-section">
      <div className="mx-auto max-w-7xl sm:py-4 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-blue-600 text-lg font-semibold tracking-wider uppercase">
            Blog
          </h3>
          <h3 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-2">
            Our Latest Posts
          </h3>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
          </div>
        ) : (
          <div className="flex w-full overflow-x-auto hide-scrollbar pb-6 -mb-6">
            <div className="flex flex-nowrap px-4">
              {posts.map((post) => (
                <ArticleCard key={post._id} post={post} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Articles;
