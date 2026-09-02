export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";
  const isBeta = siteUrl.includes("beta.discoverarch.org") || process.env.VERCEL_ENV === "preview";

  if (isBeta) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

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