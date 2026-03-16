import Faq from "@/components/competitions/archiveda/Faq";
import FAQ from "@/components/competitions/archiveda/Faq";
import HowItWorks from "@/components/competitions/archiveda/howItWorks";
import { Jury } from "@/components/competitions/archiveda/Jury";
import PageFour from "@/components/competitions/archiveda/PageFour";
import PageOne from "@/components/competitions/archiveda/PageOne";
import PageThree from "@/components/competitions/archiveda/PageThree";
import PageTwo from "@/components/competitions/archiveda/PageTwo";
import TimelineBar from "@/components/competitions/archiveda/timeline";
import React from "react";


export const metadata = {
  title: "Archiveda | DiscoverArch",
  description: "Join Archiveda, a unique architectural competition challenging your creativity and design skills.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/archiveda`,
  },
  openGraph: {
    title: "Archiveda | DiscoverArch",
    description: "Join Archiveda, a unique architectural competition challenging your creativity and design skills.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/archiveda`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/archiveda.png`,
        width: 1200,
        height: 630,
        alt: "Archiveda Competition",
      },
    ],
  },
};

export default function page() {
  return (
    <div className="bg-[#CCE6FF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "Archiveda",
            startDate: "2025-01-01T00:00:00Z", // Replace with actual
            endDate: "2025-12-31T23:59:59Z", // Replace with actual
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
            location: {
              "@type": "VirtualLocation",
              url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/archiveda`,
            },
            image: [
              `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/archiveda.png`,
            ],
            description: "Join Archiveda, a unique architectural competition.",
            organizer: {
              "@type": "Organization",
              name: "DiscoverArch",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
            },
          }),
        }}
      />

      <PageOne />
      <TimelineBar />
      <PageTwo />
      <PageThree />
      <PageFour />
      <HowItWorks />
      {/* <Jury /> */}
      <Faq />
    </div>
  );
}
