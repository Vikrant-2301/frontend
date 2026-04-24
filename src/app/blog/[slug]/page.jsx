// src/app/blog/[slug]/page.jsx
import { notFound } from "next/navigation";
import { format } from "date-fns";
import BlogPostClient from "@/components/blog/BlogPostClient";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

const fetchPublicBlogBySlug = async (slug) => {
  const res = await fetch(`${API_BASE_URL}/blogs/${slug}`, {
    next: { revalidate: 3600 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch blog post");
  return res.json();
};

const fetchPublicBlogs = async () => {
  const res = await fetch(`${API_BASE_URL}/blogs`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
};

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
    if (scoredPosts.length > 0)
      return scoredPosts.map((p) => p.post).slice(0, 3);
  }
  return allOtherPosts.slice(0, 3);
};

const calculateReadingTime = (htmlContent) => {
  if (!htmlContent) return "1 min read";
  const text = htmlContent.replace(/<[^>]+>/g, "");
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
};

export async function generateMetadata({ params }) {
  const post = await fetchPublicBlogBySlug(params.slug);
  if (!post) return { title: "Not Found" };

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";

  return {
    title: post.title,
    description: post.metaDescription,
    keywords: post.tags,
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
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
      description: post.metaDescription,
      images: [post.featuredImage],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = params;
  const [post, allBlogs] = await Promise.all([
    fetchPublicBlogBySlug(slug),
    fetchPublicBlogs(),
  ]);

  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post, allBlogs);
  const readingTime = calculateReadingTime(post.content);
  const authorName = post.author?.name || "DiscoverArch Team";
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";

  // --- JSON-LD STRUCTURED DATA ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: [post.featuredImage],
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    description: post.metaDescription,
    author: {
      "@type": "Person",
      name: authorName,
      url: `${siteUrl}/author/${post.author?._id || "team"}`,
    },
    publisher: {
      "@type": "Organization",
      name: "DiscoverArch",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostClient
        post={post}
        relatedPosts={relatedPosts}
        readingTime={readingTime}
        authorName={authorName}
      />
    </>
  );
}
