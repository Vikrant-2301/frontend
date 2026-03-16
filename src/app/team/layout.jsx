export const metadata = {
  title: "Our Team | The Creatives Behind DiscoverArch",
  description:
    "Meet the passionate core team and dedicated college representatives. We are a collective of innovators shaping the future of architecture.",
  alternates: {
    canonical: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
    }/team`,
  },
  openGraph: {
    title: "Our Team | The Creatives Behind DiscoverArch",
    description:
      "Meet the passionate core team and dedicated college representatives. We are a collective of innovators shaping the future of architecture.",
    url: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
    }/team`,
    type: "website",
  },
};

export default function TeamLayout({ children }) {
  return children;
}
