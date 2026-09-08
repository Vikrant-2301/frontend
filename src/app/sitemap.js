export const revalidate = 3600; // Re-generate sitemap every 1 hour

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";

  // 1. Core & Pillar Routes with Priority
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "daily" },
    { path: "/competitions", priority: 0.9, changeFrequency: "daily" },
    { path: "/competitions/student-project-awards-2025", priority: 0.9, changeFrequency: "weekly" },
    { path: "/competitions/socialhub-2", priority: 0.9, changeFrequency: "weekly" },
    { path: "/competitions/socialhub", priority: 0.8, changeFrequency: "monthly" },
    { path: "/competitions/architopia-2", priority: 0.9, changeFrequency: "weekly" },
    { path: "/competitions/architopia", priority: 0.8, changeFrequency: "monthly" },
    { path: "/competitions/archiveda", priority: 0.8, changeFrequency: "monthly" },
    { path: "/featured", priority: 0.9, changeFrequency: "weekly" },
    { path: "/featured/student-project-awards-2025", priority: 0.8, changeFrequency: "monthly" },
    { path: "/featured/socialhub", priority: 0.8, changeFrequency: "monthly" },
    { path: "/featured/archiveda", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.9, changeFrequency: "daily" },
    { path: "/products", priority: 0.8, changeFrequency: "weekly" },
    { path: "/gallery", priority: 0.8, changeFrequency: "weekly" },
    { path: "/tools", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/jury-panel", priority: 0.7, changeFrequency: "monthly" },
    { path: "/team", priority: 0.7, changeFrequency: "monthly" },
    { path: "/career", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    { path: "/wallpapers", priority: 0.6, changeFrequency: "monthly" },
    { path: "/terms-conditions", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/refund-policy", priority: 0.3, changeFrequency: "yearly" },
  ];

  const staticEntries = routes.map((item) => ({
    url: `${siteUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  // 2. Dynamic Blog Routes
  let blogEntries = [];
  try {
    const api = process.env.NODE_ENV === "development"
      ? "http://localhost:8000/api/v1"
      : "https://backend-09d7.onrender.com/api/v1";

    // Fetch blogs (Cached for 1 hour via 'revalidate' at top)
    const res = await fetch(`${api}/blogs`, { next: { revalidate: 3600 } });

    if (res.ok) {
      const blogs = await res.json();
      blogEntries = blogs.map((b) => ({
        url: `${siteUrl}/blog/${b.slug}`,
        lastModified: new Date(b.updatedAt || b.createdAt || new Date()),
        changeFrequency: 'monthly', // Blogs don't change often after posting
        priority: 0.7,
      }));
    }
  } catch (error) {
    console.error("Sitemap generation error:", error);
  }

  return [...staticEntries, ...blogEntries];
}