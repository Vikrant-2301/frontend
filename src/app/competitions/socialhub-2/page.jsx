import React from "react";
import SocialHub2Client from "@/components/competitions/socialhub-2/SocialHub2Client";

export const metadata = {
  title: "The Social Hub 2.0: Reimagining Community Spaces | Architecture Competition",
  description:
    "Join The Social Hub 2.0, an architecture competition to design inclusive community spaces. Foster interaction, cultural exchange, and growth through innovative design.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
  },
  openGraph: {
    title: "The Social Hub 2.0 | DiscoverArch",
    description:
      "Join The Social Hub 2.0, a premier architecture competition. Design inclusive community spaces and win exciting prizes.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/socialhub.png`,
        width: 1200,
        height: 630,
        alt: "The Social Hub 2.0 Competition",
      },
    ],
  },
};

export default function SocialHub2Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "The Social Hub 2.0",
            startDate: "2025-03-11T00:00:00Z",
            endDate: "2025-07-30T23:59:59Z",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode:
              "https://schema.org/OnlineEventAttendanceMode",
            location: {
              "@type": "VirtualLocation",
              url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
            },
            image: [
              `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/socialhub.png`,
            ],
            description:
              "Join The Social Hub 2.0, a premier architecture competition for community spaces.",
            organizer: {
              "@type": "Organization",
              name: "DiscoverArch",
              url:
                process.env.NEXT_PUBLIC_SITE_URL ||
                "https://www.discoverarch.org",
            },
          }),
        }}
      />
      <SocialHub2Client />
    </>
  );
}
