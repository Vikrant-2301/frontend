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

export default function page() {
  return (
    <div className="bg-[#faf9f0]">
      <PageOne />
      <CompetitionTimeline />
      <PageTwo />
      <PageThree />
      <PageFour />
      <HowItWorks />
      {/* <Jury /> */}
      <Faq />
    </div>
  );
}
