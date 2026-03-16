import React from "react";
import PageOne from "@/components/competitions/architopia-2/PageOne";
import TimelineBar from "@/components/competitions/architopia-2/Timeline";
import PageTwo from "@/components/competitions/architopia-2/PageTwo";
import PageThree from "@/components/competitions/architopia-2/PageThree";
import PageFour from "@/components/competitions/architopia-2/PageFour";
import HowItWorks from "@/components/competitions/architopia-2/HowItWorks";
import { Jury } from "@/components/competitions/architopia-2/Jury";
import Faq from "@/components/competitions/architopia-2/Faq";
import InterestPopup from "@/components/competitions/architopia-2/InterestPopup"; // [NEW IMPORT]

export const metadata = {
  title: "Architopia 2.0: Dream Dwelling | Architecture Competition",
  description: "Join Architopia 2.0, an international architecture competition to design a dream dwelling. Showcase your creativity and win awards.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/architopia-2`,
  },
  openGraph: {
    title: "Architopia 2.0 | DiscoverArch",
    description: "Join Architopia 2.0, a premier architecture competition. Design the future and win exciting prizes.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/architopia-2`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/architopia.png`,
        width: 1200,
        height: 630,
        alt: "Architopia 2.0 Competition",
      },
    ],
  },
};


export default function page() {
  return (
    // New Theme Background: Light Blue/White mix instead of SocialHub's Cream
    <div className="bg-[#E6F2FF]">
       <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "Architopia 2.0",
            startDate: "2025-01-01T00:00:00Z", // Replace with actual start date
            endDate: "2025-12-31T23:59:59Z", // Replace with actual end date
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
            location: {
              "@type": "VirtualLocation",
              url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/architopia-2`,
            },
            image: [
              `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/architopia.png`,
            ],
            description: "Join Architopia 2.0, a premier architecture competition.",
            organizer: {
              "@type": "Organization",
              name: "DiscoverArch",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
            },
          }),
        }}
      />

      {/* [NEW COMPONENT] This handles the popup logic internally */}
      <InterestPopup />

      <PageOne />
      <TimelineBar />
      <PageTwo />
      <PageThree />
      <Jury />
      <PageFour />
      <HowItWorks />
      <Faq />
    </div>
  );
}
