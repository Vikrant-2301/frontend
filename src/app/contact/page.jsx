import Contact from "@/components/contact";

export const metadata = {
  title: "Contact Us | DiscoverArch",
  description: "Get in touch with the DiscoverArch team. We're here to help with your architecture competitions, projects, and queries.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/contact`,
  },
  openGraph: {
    title: "Contact Us | DiscoverArch",
    description: "Get in touch with the DiscoverArch team. We're here to help with your architecture competitions, projects, and queries.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/contact`,
    type: "website",
  },
};

const ContactPage = () => {
  return (
    <>
      <Contact />
    </>
  );
};

export default ContactPage;
