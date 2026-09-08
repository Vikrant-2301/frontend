import HomePage from "@/pages/HomePage";

export const metadata = {
  title: "DiscoverArch - Discover Architecture, Competitions & Portfolios",
  description:
    "DiscoverArch is the leading global architecture platform empowering students and architects. Explore international competitions, build free verified portfolios, and discover award-winning spatial design.",
  keywords: [
    "DiscoverArch",
    "Discover Architecture",
    "architecture competitions",
    "architecture student awards",
    "architecture portfolio builder",
    "student project awards 2025",
    "the social hub competition",
    "architopia",
    "architectural design platform",
    "architecture journal",
  ],
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
  },
  openGraph: {
    title: "DiscoverArch - Discover Architecture, Competitions & Portfolios",
    description:
      "DiscoverArch is the leading global architecture platform empowering students and architects. Explore international competitions, build free verified portfolios, and discover award-winning spatial design.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
    siteName: "DiscoverArch",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/comp.png`,
        width: 1200,
        height: 630,
        alt: "DiscoverArch - Architecture Platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DiscoverArch - Discover Architecture, Competitions & Portfolios",
    description:
      "DiscoverArch is the leading global architecture platform empowering students and architects. Explore international competitions, build free verified portfolios, and discover award-winning spatial design.",
    images: [`${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/comp.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DiscoverArch",
    alternateName: ["Discover Arch", "discoverarch.org", "Discover Architecture"],
    url: siteUrl,
    description:
      "DiscoverArch is the leading global architecture platform empowering students and architects through international competitions, verified portfolios, student awards, and architectural discourse.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/competitions?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <main className="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <HomePage />
    </main>
  );
}
