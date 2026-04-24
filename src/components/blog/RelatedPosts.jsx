// src/components/blog/RelatedPosts.jsx
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { ArrowUpRight, Clock } from "lucide-react";

const getAuthorName = (author) => author?.name || "DiscoverArch Team";
const getInitials = (name) => (name ? name.slice(0, 2).toUpperCase() : "DA");
const getReadTime = (content) => {
  const text = (content || "").replace(/<[^>]+>/g, "");
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min`;
};

export const RelatedPosts = ({ posts }) => {
  if (!posts || posts.length === 0) return null;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {posts.map((post) => {
        const authorName = getAuthorName(post.author);
        const readTime = getReadTime(post.content);
        return (
          <Link
            key={post._id}
            href={`/blog/${post.slug}`}
            className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-400 flex flex-col"
          >
            {/* Image */}
            <div className="relative h-40 overflow-hidden bg-slate-100 shrink-0">
              <Image
                src={post.featuredImage} alt={post.title} fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {post.tags?.[0] && (
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-blue-700 shadow-sm">
                  {post.tags[0]}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 mb-2.5 uppercase tracking-wider">
                <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
                <span className="w-0.5 h-0.5 rounded-full bg-slate-300" />
                <Clock size={10} />
                <span>{readTime} read</span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors line-clamp-3 mb-3 flex-1" style={{ letterSpacing: "-0.01em" }}>
                {post.title}
              </h4>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-[8px] font-bold">
                    {getInitials(authorName)}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 truncate max-w-[80px]">{authorName}</span>
                </div>
                <span className="text-[10px] font-black text-blue-600 flex items-center gap-0.5 uppercase tracking-wider">
                  Read <ArrowUpRight size={11} />
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
