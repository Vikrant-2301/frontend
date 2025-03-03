import Faq from "@/components/competitions/architopia/Faq";
import { Jury } from "@/components/competitions/architopia/Jury";
import PageFour from "@/components/competitions/architopia/PageFour";
import PageOne from "@/components/competitions/architopia/PageOne";
import PageThree from "@/components/competitions/architopia/PageThree";
import PageTwo from "@/components/competitions/architopia/PageTwo";
import React from "react";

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
