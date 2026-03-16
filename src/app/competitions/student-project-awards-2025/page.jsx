import Faq from "@/components/competitions/student-project-awards-2025/Faq";
import HowItWorks from "@/components/competitions/student-project-awards-2025/howItWorks";
import { Jury } from "@/components/competitions/student-project-awards-2025/Jury";
import PageThree from "@/components/competitions/student-project-awards-2025/PageThree";
import PageTwo from "@/components/competitions/student-project-awards-2025/PageTwo";
import TimelineBar from "@/components/competitions/student-project-awards-2025/timeline";
import PageOne from "@/components/competitions/student-project-awards-2025/PageOne";
import React from "react";
import CompetitionTimeline from "@/components/competitions/student-project-awards-2025/timeline";
import PageFour from "@/components/competitions/student-project-awards-2025/PageFour";


export const metadata = {
  title: "Student Project Awards 2025 | DiscoverArch",
  description: "Participate in the Student Project Awards 2025. Showcase your best architectural projects and gain global recognition.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/student-project-awards-2025`,
  },
  openGraph: {
    title: "Student Project Awards 2025 | DiscoverArch",
    description: "Participate in the Student Project Awards 2025. Showcase your best architectural projects and gain global recognition.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/student-project-awards-2025`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/award.png`,
        width: 1200,
        height: 630,
        alt: "Student Project Awards 2025",
      },
    ],
  },
};

export default function page() {
  return (
    <div className="bg-[#faf9f0]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "Student Project Awards 2025",
            startDate: "2025-01-01T00:00:00Z", // Replace with actual
            endDate: "2025-12-31T23:59:59Z", // Replace with actual
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
            location: {
              "@type": "VirtualLocation",
              url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/student-project-awards-2025`,
            },
            image: [
              `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/award.png`,
            ],
            description: "Participate in the Student Project Awards 2025.",
            organizer: {
              "@type": "Organization",
              name: "DiscoverArch",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
            },
          }),
        }}
      />

      <PageOne />
      <CompetitionTimeline />
      <PageTwo />
      <PageThree />
      <PageFour />
      <HowItWorks />
      <Jury />
      <Faq />
    </div>
  );
}
