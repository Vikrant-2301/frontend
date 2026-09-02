// src/components/blog/RelatedPosts.jsx
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { ArrowUpRight, Clock } from "lucide-react";

const getAuthorName = (author) => author?.name || "DiscoverArch Editorial";
const getInitials = (name) => (name ? name.slice(0, 2).toUpperCase() : "DA");
const getReadTime = (content) => {
  const text = (content || "").replace(/<[^>]+>/g, "");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};

export const RelatedPosts = ({ posts }) => {
  if (!posts || posts.length === 0) return null;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => {
        const authorName = getAuthorName(post.author);
        const readTime = getReadTime(post.content);
        return (
          <Link
            key={post._id || post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
          >
            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {post.tags?.[0] && (
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                  {post.tags[0]}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 mb-2.5 uppercase tracking-wider">
                <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <Clock size={10} className="text-blue-500" />
                <span>{readTime}</span>
              </div>

              <h4 className="text-sm font-extrabold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 mb-3 flex-1">
                {post.title}
              </h4>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[9px] font-bold">
                    {getInitials(authorName)}
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 truncate max-w-[100px]">{authorName}</span>
                </div>
                <span className="text-[10px] font-black text-blue-600 flex items-center gap-0.5 uppercase tracking-wider group-hover:translate-x-0.5 transition-transform">
                  Read <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
