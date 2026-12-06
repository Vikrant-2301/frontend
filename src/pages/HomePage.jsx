"use client";

import AboutSectionOne from "@/components/about/AboutSectionOne";
import WinterBanner from "@/components/blocks/Home/WinterBanner";
// import Banner from "@/components/blocks/Home/Banner";
import Testimonials from "@/components/blocks/Home/testimonials";
import { WriteForUs, PortfolioFeatureSection } from "@/components/blocks/Home/WriteForUs";

function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Main content */}
      <div className="relative z-10">
        {/* Temporary Winter Theme Hero — restore <Banner /> after winter */}
        <WinterBanner />
        <AboutSectionOne />
        {/* Portfolio feature highlight — NEW */}
        <PortfolioFeatureSection />
        {/* Write for us / Community publishing — NEW */}
        <WriteForUs />
        {/* <JoinUs /> */}
        {/* <Partners /> */}
        {/* <MyTeam /> */}
        <Testimonials />
        {/* <Articles className="hidden md:block" /> */}
      </div>
    </div>
  );
}

export default HomePage;
