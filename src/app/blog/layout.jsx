export const metadata = {
  title: "DiscoverArch Blog",
  description: "Insights, articles, and updates from the world of architecture and design.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/blog`,
  },
  openGraph: {
    title: "DiscoverArch Blog",
    description: "Insights, articles, and updates from the world of architecture and design.",
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/blog`,
  },
  twitter: {
    card: "summary_large_image",
    title: "DiscoverArch Blog",
    description: "Insights, articles, and updates from the world of architecture and design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BlogLayout({ children }) {
  return children;
}