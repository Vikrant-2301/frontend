// src/app/blog/[slug]/page.jsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import {
  Calendar,
  User,
  ArrowLeft,
  Heart,
  Share2,
  Eye,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
// --- FIX: Remove server-side auth imports ---
// import { headers } from "next/headers";
// import { jwtVerify } from "jose";

import { ShareButtons } from "@/components/blog/ShareButtons";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { SaveButton } from "@/components/blog/SaveButton";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
// --- FIX: Remove JWT_SECRET ---
// const JWT_SECRET = new TextEncoder().encode(
//   process.env.JWT_SECRET || "your-fallback-secret-key"
// );

// --- API Functions ---
const fetchPublicBlogBySlug = async (slug) => {
  const res = await fetch(`${API_BASE_URL}/blogs/${slug}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch blog post");
  return res.json();
};

const fetchPublicBlogs = async () => {
  const res = await fetch(`${API_BASE_URL}/blogs`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
};

// --- MODIFIED Helper: Get Related Posts ---
const getRelatedPosts = (post, allBlogs) => {
  if (!post || allBlogs.length <= 1) return [];

  const allOtherPosts = allBlogs.filter((p) => p.slug !== post.slug);
  const postTags = new Set(post.tags || []);

  if (postTags.size > 0) {
    const scoredPosts = allOtherPosts
      .map((p) => {
        const commonTags = (p.tags || []).filter((tag) => postTags.has(tag));
        return { post: p, score: commonTags.length };
      })
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score);

    const relatedByTag = scoredPosts.map((p) => p.post);

    if (relatedByTag.length > 0) {
      return relatedByTag.slice(0, 3);
    }
  }

  return allOtherPosts.slice(0, 3);
};
// --- END MODIFIED Helper ---

// --- FIX: Removed getUserIdFromCookie helper ---

// --- NEW: Helper for Reading Time ---
const calculateReadingTime = (htmlContent) => {
  if (!htmlContent) return "1 min read";
  const text = htmlContent.replace(/<[^>]+>/g, ""); // Strip HTML
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / 200); // Avg. reading speed
  return `${minutes} min read`;
};
// --- END: Helper ---

// --- Dynamic Metadata for SEO ---
export async function generateMetadata({ params }) {
  const post = await fetchPublicBlogBySlug(params.slug);
  if (!post) return { title: "Not Found" };
  return {
    title: post.title,
    description: post.metaDescription || "Read this article on DiscoverArch",
    keywords: [post.title, ...(post.tags || [])],
    alternates: {
      canonical: `${
        process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org"
      }/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription || "...",
      type: "article",
      publishedTime: post.createdAt,
      authors: [post.author?.name || "DiscoverArch"],
      images: [
        { url: post.featuredImage, width: 1200, height: 630, alt: post.title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription || "...",
      images: [post.featuredImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

// --- The Page Component (Server Component) ---
export default async function BlogPostPage({ params }) {
  const { slug } = params;

  // --- FIX: Removed userId from Promise.all ---
  const [postData, allBlogs] = await Promise.all([
    fetchPublicBlogBySlug(slug),
    fetchPublicBlogs(),
  ]);

  const post = postData;
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post, allBlogs);
  const readingTime = calculateReadingTime(post.content);

  // --- FIX: Removed userHasLiked logic. It's now handled on the client. ---

  const authorName = post.author?.name || "DiscoverArch Team";

  return (
    <div className="bg-white min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
          >
            <ArrowLeft size={16} />
            Back to all posts
          </Link>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <article className="lg:col-span-8">
            <div className="flex flex-wrap gap-2 mb-3">
              {post.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1 rounded-full uppercase tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
              {post.title}
            </h1>

            {/* --- UPDATED METADATA BAR --- */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-gray-500 mb-8 text-sm">
              <div className="flex items-center gap-2" title="Author">
                <User size={16} />
                <span className="font-medium">{authorName}</span>
              </div>
              <div className="flex items-center gap-2" title="Publish Date">
                <Calendar size={16} />
                <span className="font-medium">
                  {format(new Date(post.createdAt), "MMMM dd, yyyy")}
                </span>
              </div>
              <div className="flex items-center gap-2" title="Reading Time">
                <Clock size={16} />
                <span className="font-medium">{readingTime}</span>
              </div>
              <div className="flex items-center gap-x-4">
                <div className="flex items-center gap-1.5" title="Views">
                  <Eye size={16} />
                  <span className="font-medium">{post.viewCount || 0}</span>
                </div>
                <div className="flex items-center gap-1.5" title="Likes">
                  <Heart size={16} />
                  <span className="font-medium">{post.likeCount || 0}</span>
                </div>
                <div className="flex items-center gap-1.5" title="Shares">
                  <Share2 size={16} />
                  <span className="font-medium">{post.shareCount || 0}</span>
                </div>
              </div>
            </div>
            {/* --- END UPDATED METADATA --- */}

            <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg mb-10 border border-gray-100">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div
              className="prose prose-lg lg:prose-xl max-w-none prose-img:rounded-lg prose-img:shadow-md"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <AuthorCard author={post.author} />
          </article>

          <aside className="lg:col-span-4 mt-12 lg:mt-0">
            <div className="sticky top-28 space-y-8">
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex justify-between items-start">
                  <ShareButtons
                    title={post.title}
                    postId={post._id}
                    initialLikeCount={post.likeCount}
                    likes={post.likes}
                  />
                  {/* Add the SaveButton component */}
                  <SaveButton postId={post._id} />
                </div>
                {/* --- MODIFICATION END --- */}
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <RelatedPosts posts={relatedPosts} />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
