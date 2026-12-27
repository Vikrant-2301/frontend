"use client";

import dynamic from "next/dynamic";
import Banner from "@/components/blocks/Home/Banner";

const AboutSectionOne = dynamic(
  () => import("@/components/about/AboutSectionOne"),
  { ssr: true }
);
const PortfolioFeatureSection = dynamic(
  () =>
    import("@/components/blocks/Home/WriteForUs").then(
      (mod) => mod.PortfolioFeatureSection
    ),
  { ssr: true }
);
const WriteForUs = dynamic(
  () =>
    import("@/components/blocks/Home/WriteForUs").then((mod) => mod.WriteForUs),
  { ssr: true }
);
const Testimonials = dynamic(
  () => import("@/components/blocks/Home/testimonials"),
  { ssr: false }
);

function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      <div className="relative z-10">
        <Banner />
        <AboutSectionOne />
        <PortfolioFeatureSection />
        <WriteForUs />
        <Testimonials />
      </div>
    </div>
  );
}

export default HomePage;
