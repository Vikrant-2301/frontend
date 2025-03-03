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

export default function page() {
  return (
    <div className="bg-[#CCE6FF]">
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
