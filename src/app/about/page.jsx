"use client";

import PageHero from "@/components/blocks/Global/PageHero";
import AboutSectionOne from "@/components/about/AboutSectionOne";

export default function AboutPage() {
  return (
    <main className="bg-white font-sans">
      <PageHero
        eyebrow="About DiscoverArch"
        title="Shaping spatial thinkers."
        highlight="Redefining how architecture is explored, shared, and celebrated."
        subtitle="Built for students and emerging architects worldwide through international competitions, verified portfolios, awards, and architectural discourse."
      />

      <AboutSectionOne />
    </main>
  );
}
