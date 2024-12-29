import Aboutus from "@/app/about/page";
import Articles from "@/components/blocks/Home/article";
import Banner from "@/components/blocks/Home/Banner";
import Partners from "@/components/blocks/Home/partner";
import MyTeam from "@/components/blocks/Home/team";
import { Testimonials } from "@/components/blocks/Home/testimonials";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";

function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* BackgroundBeamsWithCollision as background layer */}
      <BackgroundBeamsWithCollision className="absolute mt-12 inset-0 z-0" />

      {/* Main content */}
      <div className="relative z-10">
        <Banner />
        <Aboutus />
        {/* <Partners /> */}
        <MyTeam />
        <Testimonials />
        {/* <Articles className="hidden md:block" /> */}
      </div>
    </div>
  );
}

export default HomePage;
