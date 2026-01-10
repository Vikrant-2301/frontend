// src/app/blog/page.jsx
import BlogListClient from "@/components/blog/BlogListClient";

export const metadata = {
  title: "The Journal | DiscoverArch",
  description:
    "Curated perspectives on architecture, design & the future of built environments.",
  openGraph: {
    title: "The Journal | DiscoverArch",
    description: "Read the latest stories and design trends.",
  },
};

// Server-side fetch function
const fetchBlogs = async () => {
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

  try {
    const res = await fetch(`${API_BASE_URL}/blogs`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
};

export default async function BlogPage() {
  const blogs = await fetchBlogs();

  // Pass the server-fetched data to the client component
  return <BlogListClient initialBlogs={blogs} />;
}
