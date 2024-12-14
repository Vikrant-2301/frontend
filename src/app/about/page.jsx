import AboutSectionOne from "@/components/about/AboutSectionOne";
import AboutSectionTwo from "@/components/about/AboutSectionTwo";
import { WorldMapDemo } from "@/components/about/worldMap";

const About = () => {
  return (
    <>
      <div id="about">
        <AboutSectionOne />
        <AboutSectionTwo />
        <WorldMapDemo />
      </div>
    </>
  );
};

export default About;
