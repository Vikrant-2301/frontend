import Faq from "@/components/competitions/architopia/Faq";
import { Jury } from "@/components/competitions/architopia/Jury";
import PageFour from "@/components/competitions/architopia/PageFour";
import PageOne from "@/components/competitions/architopia/PageOne";
import PageThree from "@/components/competitions/architopia/PageThree";
import PageTwo from "@/components/competitions/architopia/PageTwo";
import React from "react";

export const metadata = {
  title: "Architopia: Dream Dwelling | DiscoverArch",
  description: "Explore the Architopia competition. See how architects envisioned their dream dwellings in this global design challenge.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/architopia`,
  },
  openGraph: {
    title: "Architopia: Dream Dwelling | DiscoverArch",
    description: "Explore the Architopia competition. See how architects envisioned their dream dwellings in this global design challenge.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/architopia`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/architopia.png`,
        width: 1200,
        height: 630,
        alt: "Architopia Competition",
      },
    ],
  },
};

export default function page() {
  return (
    <div className="bg-[#CCE6FF]">
      <PageOne />
      <PageTwo />
      <PageThree />
      <PageFour />
      {/* <Jury /> */}
      <Faq />
    </div>
  );
}
