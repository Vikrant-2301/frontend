import BlogListClient from "@/components/blog/BlogListClient"; // Adjust path if needed

// 1. Metadata for the main blog page (Critical for SEO)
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
    canonical: "/blog",
  },
};

// 2. Server-Side Data Fetching
// This runs on the server every time a user (or Googlebot) visits.
const fetchBlogs = async () => {
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

  try {
    // 'no-store' ensures we always get fresh data.
    // You can change to { next: { revalidate: 3600 } } to cache for 1 hour if you want faster speeds.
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

// 3. The Page Component
export default async function BlogPage() {
  // Fetch data immediately
  const blogs = await fetchBlogs();

  // Pass data to the Client Component
  return <BlogListClient initialBlogs={blogs} />;
}
