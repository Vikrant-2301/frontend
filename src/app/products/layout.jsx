export const metadata = {
  title: "Architecture Books & Digital Products",
  description:
    "Explore curated architecture books, competition compendiums, 3D assets, and educational resources published by DiscoverArch.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/products`,
  },
  openGraph: {
    title: "Architecture Books & Digital Products | DiscoverArch",
    description:
      "Explore curated architecture books, competition compendiums, 3D assets, and educational resources published by DiscoverArch.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/products`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecture Books & Digital Products | DiscoverArch",
    description:
      "Explore curated architecture books, competition compendiums, and design resources.",
  },
};

export default function ProductsLayout({ children }) {
  return children;
}
