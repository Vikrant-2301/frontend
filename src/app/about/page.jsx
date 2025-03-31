import AboutSectionOne from "@/components/about/AboutSectionOne";
import AboutSectionTwo from "@/components/about/AboutSectionTwo";
import MediaPartners from "@/components/about/MediaPartners";
import { WorldMapDemo } from "@/components/about/worldMap";

const About = () => {
  return (
    <>
      <div id="about">
        <AboutSectionOne />
        <AboutSectionTwo />
        <MediaPartners />
        <WorldMapDemo />
      </div>
    </>
  );
};

export default About;
