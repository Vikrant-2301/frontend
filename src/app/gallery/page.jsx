import Gallery from "@/components/gallery/Gallery";

export const metadata = {
  title: "Gallery | DiscoverArch",
  description: "Browse through a collection of inspiring architectural designs, past competition winners, and creative projects.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/gallery`,
  },
  openGraph: {
    title: "Gallery | DiscoverArch",
    description: "Browse through a collection of inspiring architectural designs, past competition winners, and creative projects.",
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
