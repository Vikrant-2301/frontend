import CompetitionsClient from "@/components/competitions/CompetitionsClient";

export const metadata = {
  title: "Competitions | DiscoverArch",
  description: "Explore ongoing and past architecture competitions. Challenge yourself, win awards, and get recognized.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions`,
  },
  openGraph: {
    title: "Competitions | DiscoverArch",
    description: "Explore ongoing and past architecture competitions. Challenge yourself, win awards, and get recognized.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/comp.png`,
        width: 1200,
        height: 630,
        alt: "DiscoverArch Competitions",
      },
    ],
  },
};

export default function CompetitionsPage() {
  return <CompetitionsClient />;
}