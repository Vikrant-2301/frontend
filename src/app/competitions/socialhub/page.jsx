import Faq from "@/components/competitions/socialhub/Faq";
import HowItWorks from "@/components/competitions/socialhub/howItWorks";
import { Jury } from "@/components/competitions/socialhub/Jury";
import PageFour from "@/components/competitions/socialhub/PageFour";
import PageOne from "@/components/competitions/socialhub/PageOne";
import PageThree from "@/components/competitions/socialhub/PageThree";
import PageTwo from "@/components/competitions/socialhub/PageTwo";
import TimelineBar from "@/components/competitions/socialhub/timeline";
import React from "react";

export default function page() {
  return (
    <div className="bg-[#faf9f0]">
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
