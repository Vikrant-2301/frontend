import Faq from "@/components/competitions/socialhub/Faq";
import HowItWorks from "@/components/competitions/socialhub/howItWorks";
import { Jury } from "@/components/competitions/socialhub/Jury";
import PageFour from "@/components/competitions/socialhub/PageFour";
import PageOne from "@/components/competitions/socialhub/PageOne";
import PageThree from "@/components/competitions/socialhub/PageThree";
import PageTwo from "@/components/competitions/socialhub/PageTwo";
import TimelineBar from "@/components/competitions/socialhub/timeline";
import React from "react";

export const metadata = {
  title: "The Social Hub | DiscoverArch",
  description: "Join The Social Hub architecture competition. Design innovative spaces that foster community interaction and social connection. Explore the brief and winners.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub`,
  },
  openGraph: {
    title: "The Social Hub | DiscoverArch",
    description: "Join The Social Hub architecture competition. Design innovative spaces that foster community interaction and social connection.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/socialhub.png`,
        width: 1200,
        height: 630,
        alt: "The Social Hub Competition",
      },
    ],
  },
};

export default function page() {
  return (
    <div className="bg-[#faf9f0]">
      <PageOne />
      <TimelineBar />
      <PageTwo />
      <PageThree />
      <PageFour />
      <HowItWorks />
      <Jury />
      <Faq />
    </div>
  );
}
