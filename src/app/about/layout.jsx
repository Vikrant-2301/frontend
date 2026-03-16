export const metadata = {
  title: "About Us | DiscoverArch",
  description:
    "DiscoverArch is redefining how architecture is explored, shared, and celebrated through a global collective.",
  alternates: {
    canonical: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
    }/about`,
  },
  openGraph: {
    title: "About Us | DiscoverArch",
    description:
      "DiscoverArch is redefining how architecture is explored, shared, and celebrated through a global collective.",
    url: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
    }/about`,
    type: "website",
  },
};

export default function AboutLayout({ children }) {
  return children;
}
