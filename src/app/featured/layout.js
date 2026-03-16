export const metadata = {
    title: "Featured Entries | DiscoverArch",
    description:
        "Explore a curated selection of our most innovative architecture competitions and winning entries.",
    alternates: {
        canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
            }/featured`,
    },
    openGraph: {
        title: "Featured Entries | DiscoverArch",
        description:
            "Explore a curated selection of our most innovative architecture competitions and winning entries.",
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
            }/featured`,
        type: "website",
    },
};

export default function FeaturedLayout({ children }) {
    return children;
}
