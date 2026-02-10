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

export default function page() {
  return (
    // New Theme Background: Light Blue/White mix instead of SocialHub's Cream
    <div className="bg-[#E6F2FF]">
      {/* [NEW COMPONENT] This handles the popup logic internally */}
      <InterestPopup />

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
