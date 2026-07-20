import Gallery from "@/components/gallery/Gallery";

export const metadata = {
  title: "Archive – Juries & Webinars | DiscoverArch",
  description:
    "Explore the official DiscoverArch archive of jury sessions, live webinars, and architectural masterclasses — streamed and preserved for the community.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/gallery`,
  },
  openGraph: {
    title: "Archive – Juries & Webinars | DiscoverArch",
    description:
      "Explore the official DiscoverArch archive of jury sessions, live webinars, and architectural masterclasses — streamed and preserved for the community.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/gallery`,
    type: "website",
  },
};

const GalleryPage = () => {
  return (
    <div className="">
      <Gallery />
    </div>
  );
};

export default GalleryPage;
