export const metadata = {
  title: "Architect's Toolkit | DiscoverArch",
  description:
    "A suite of essential calculators and tools to streamline your architectural design workflow.",
  alternates: {
    canonical: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
    }/tools`,
  },
  openGraph: {
    title: "Architect's Toolkit | DiscoverArch",
    description:
      "A suite of essential calculators and tools to streamline your architectural design workflow.",
    url: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
    }/tools`,
    type: "website",
  },
};

export default function ToolsLayout({ children }) {
  return children;
}
