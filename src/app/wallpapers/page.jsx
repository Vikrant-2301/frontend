import WallpapersGallery from "@/components/wallpapers/WallpapersGallery";

export const metadata = {
  title: "4K Architectural Wallpapers & Visuals | DiscoverArch",
  description:
    "Explore and download ultra-high-definition 4K, 5K and mobile architectural wallpapers. Curated brutalist, minimalist, parametric, and futuristic spatial aesthetics.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/wallpapers`,
  },
  openGraph: {
    title: "4K Architectural Wallpapers & Visuals | DiscoverArch",
    description:
      "Curated Ultra HD 4K architectural wallpapers for desktops, phones, and creative workspaces.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/wallpapers`,
    type: "website",
  },
};

export default function WallpapersPage() {
  return (
    <main className="min-h-screen bg-[#07080c]">
      <WallpapersGallery />
    </main>
  );
}
