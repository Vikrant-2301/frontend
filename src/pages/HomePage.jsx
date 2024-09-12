import Aboutus from "@/app/about/page";
import Articles from "@/components/blocks/Home/article";
import Banner from "@/components/blocks/Home/Banner";
import Partners from "@/components/blocks/Home/partner";
import MyTeam from "@/components/blocks/Home/team";

function HomePage() {
  return (
    <div>
      <Banner />
      <Aboutus />
      <Partners />
      <MyTeam />
      <Articles />
    </div>
  );
}

export default HomePage;
