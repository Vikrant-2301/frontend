export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // DISALLOW private/irrelevant paths to save crawl budget
      disallow: [
        "/admin/",
        "/dashboard/",
        "/profile/",
        "/auth/",
        "/api/",
        "/checkout/",
        "/payment/",
        "/submission/",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}