import AboutPage from "@/app/about/page";
import Aboutus from "@/app/about/page";
import AboutSectionOne from "@/components/about/AboutSectionOne";
import Articles from "@/components/blocks/Home/article";
import Banner from "@/components/blocks/Home/Banner";
import Partners from "@/components/blocks/Home/partner";
import MyTeam from "@/components/blocks/Home/team";
import Testimonials from "@/components/blocks/Home/testimonials";

function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Main content */}
      <div className="relative z-10">
        <Banner />
        <AboutSectionOne />
        {/* <JoinUs /> */}
        {/* <Partners /> */}
        {/* <MyTeam /> */}
        <Testimonials />
        {/* <Articles className="hidden md:block" /> */}
      </div>
    </div>
  );
}

export default HomePage;
