import Aboutus from "@/app/about/page";
import Banner from "@/components/blocks/Home/Banner";
import Partners from "@/components/blocks/Home/partner";
import MyTeam from "@/components/blocks/Home/team";
import React from "react";

function HomePage() {
  return (
    <div>
      <Banner />
      <Aboutus />
      <Partners />
      <MyTeam />
    </div>
  );
}

export default HomePage;
