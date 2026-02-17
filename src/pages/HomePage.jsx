import AboutSectionOne from "@/components/about/AboutSectionOne";
import Banner from "@/components/blocks/Home/Banner";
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
