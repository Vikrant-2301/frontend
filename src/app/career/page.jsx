import CareerPage from "@/components/blocks/Home/career";

export const metadata = {
  title: "Careers | DiscoverArch",
  description: "Join the DiscoverArch team. Explore career opportunities and help us build the future platform for architects and designers.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/career`,
  },
  openGraph: {
    title: "Careers | DiscoverArch",
    description: "Join the DiscoverArch team. Explore career opportunities and help us build the future platform for architects and designers.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/career`,
    type: "website",
  },
};

const Career = () => {
  return (
    <>
      <div id="career">
        <CareerPage />
      </div>
    </>
  );
};

export default Career;
