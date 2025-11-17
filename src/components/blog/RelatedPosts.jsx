// src/components/blog/RelatedPosts.jsx
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";

// --- MODIFIED HELPER ---
const getAuthorName = (author) => {
  if (!author) return "DiscoverArch Team";
  // The author object is now from the Author model
  return author.name || "DiscoverArch Team";
};
// --- END HELPER ---

export const RelatedPosts = ({ posts }) => {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-800">Related Posts</h3>
      {posts.map((post) => (
        <Link
          key={post._id}
          href={`/blog/${post.slug}`}
          className="group flex items-center gap-4 p-2 -ml-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className="flex-shrink-0 w-20 h-20 relative rounded-md overflow-hidden">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 overflow-hidden">
            <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-2">
              {post.title}
            </h4>
            <p className="text-xs text-gray-500 mt-1 truncate">
              by {getAuthorName(post.author)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {format(new Date(post.createdAt), "MMM dd, yyyy")}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};
