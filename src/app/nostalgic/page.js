import NostalgiaPlayer from "@/components/nostalgia/NostalgiaPlayer";

export const metadata = {
  title: "Nostalgia Radio • DiscoverArch",
  description: "Architecture meets music — a vintage radio experience with mood effects, rain, snow, and golden-hour atmospheres.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/nostalgic`,
  },
};

export const viewport = {
  themeColor: "#0a0805",
  viewportFit: "cover",
};

/**
 * The nostalgic page sits directly below the 64px fixed navbar.
 * NostalgiaPlayer itself uses `100dvh - 64px` as its height so it
 * fills exactly the visible viewport without scroll.
 */
export default function NostalgicPage() {
  return (
    <div style={{ paddingTop: "64px", overflow: "hidden", height: "100dvh" }}>
      <NostalgiaPlayer />
    </div>
  );
}
