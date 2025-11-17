export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org";
  const staticRoutes = [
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

  const entries = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  try {
    const api = process.env.NODE_ENV === "development"
      ? "http://localhost:8000/api/v1"
      : "https://backend-09d7.onrender.com/api/v1";
    const res = await fetch(`${api}/blogs`, { cache: "no-store" });
    if (res.ok) {
      const blogs = await res.json();
      for (const b of blogs) {
        entries.push({
          url: `${siteUrl}/blog/${b.slug}`,
          lastModified: new Date(b.updatedAt || b.createdAt || new Date()),
        });
      }
    }
  } catch (_) {}

  return entries;
}