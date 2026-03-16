import BlogListClient from "@/components/blog/BlogListClient";

// --- FIX: Add this line to resolve the "Dynamic server usage" error ---
// This tells Next.js: "Don't try to build this statically. Render it on the server every time."
export const dynamic = "force-dynamic";

export const metadata = {
  title: "The Journal | DiscoverArch",
  description:
    "Curated perspectives on architecture, design & the future of built environments. Explore our latest stories, competitions, and architectural resources.",
  openGraph: {
    title: "The Journal | DiscoverArch",
    description: "Read the latest stories and design trends.",
    url: "/blog",
    type: "website",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/blog`,
  },
};

const fetchBlogs = async () => {
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

  try {
    const res = await fetch(`${API_BASE_URL}/blogs`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Failed to fetch blogs:", res.status, res.statusText);
      return [];
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
};

export default async function BlogPage() {
  const blogs = await fetchBlogs();

  return <BlogListClient initialBlogs={blogs} />;
}
