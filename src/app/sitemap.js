export const revalidate = 3600; // Re-generate sitemap every 1 hour

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org";
  
  // 1. Static Routes with Priority
  const routes = [
    "",
    "/about",
    "/contact",
    "/career",
    "/competitions",
    "/featured",
    "/gallery",
    "/tools",
    "/blog",
  ];

  const staticEntries = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === "" ? 1.0 : 0.8, // Home is 1.0, others 0.8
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