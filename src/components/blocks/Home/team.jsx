import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

const MyTeam = () => {
  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>Meet Our Team - DiscoverArch</title>
        <meta
          name="description"
          content="Meet the passionate team behind DiscoverArch, dedicated to innovation in architecture and design."
        />
        <meta
          name="keywords"
          content="DiscoverArch Team, Architecture Team, Design Enthusiasts, Architecture Experts"
        />
        <meta name="author" content="DiscoverArch" />
        <meta property="og:title" content="Meet Our Team - DiscoverArch" />
        <meta
          property="og:description"
          content="Get to know the DiscoverArch team, a group of dedicated architects and designers shaping the future."
        />
        <meta property="og:type" content="website" />
      </Head>

      {/* Team Section */}
      <section
        id="myTeam-section"
        className="px-6 py-16 mx-auto max-w-screen-xl md:px-12 lg:py-20"
        aria-labelledby="team-heading"
      >
        <div className="max-w-xl mb-10 mx-auto text-center lg:max-w-2xl md:mb-12">
          <p className="inline-block px-4 py-1 mb-4 text-xs font-semibold tracking-wider text-teal-900 uppercase rounded-full bg-teal-200">
            Our Team
          </p>
          <h2
            id="team-heading"
            className="text-center max-w-lg mx-auto mb-6 font-sans text-3xl font-bold leading-tight text-gray-900 sm:text-4xl"
          >
            Design Enthusiasts
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 gap-8 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-items-center">
          {teamMembers.map((member) => (
            <TeamMember key={member.name} member={member} />
          ))}
        </div>
      </section>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateStructuredData(teamMembers)),
        }}
      />
    </>
  );
};

// Team Members Data
const teamMembers = [
  {
    name: "Pratham Garg",
    image: "/assets/team/Pratham_1.jpg",
    link: "https://www.linkedin.com/in/pratham-garg-068138263/",
  },
  {
    name: "Vikrant Yadav",
    image: "/assets/team/VikrantYadav.png",
    link: "https://www.linkedin.com/in/vikrantyadav1401/",
  },
  {
    name: "Rinku Pradhan",
    image: "/assets/team/Rinku.jpeg",
    link: "https://www.linkedin.com/in/rinku-pradhan-7149491b0/",
  },
  {
    name: "Omm Dhal Mahapatra",
    image: "/assets/team/Omm.jpeg",
    link: "https://www.linkedin.com/in/omm-dhal-mahapatra-333640228/",
  },
  {
    name: "Gaurav Pal",
    image: "/assets/team/Gaurav.jpeg",
    link: "https://www.linkedin.com/in/gaurav-pal-5a1984270/",
  },
  {
    name: "Raghav Bamral",
    image: "/assets/team/Raghav.jpg",
    link: "https://www.linkedin.com/in/raghav-bamral-4243a722a/",
  },
  {
    name: "Tania Rajput",
    image: "/assets/team/Tania_1.jpg",
    link: "https://www.linkedin.com/in/tania-rajput-5babb123b/",
  },
  {
    name: "Saksham Srivastava",
    image: "/assets/team/Saksham.jpeg",
    link: "https://www.linkedin.com/in/saksham1612/",
  },
];

// Team Member Component
const TeamMember = ({ member }) => {
  return (
    <Link
      href={member.link}
      target="_blank"
      rel="noopener noreferrer"
      title={`View ${member.name}'s LinkedIn`}
    >
      <div className="flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300">
        <Image
          className="object-cover w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full shadow-lg border-2 border-gray-200"
          src={member.image}
          alt={`${member.name} - DiscoverArch Team`}
          width={200}
          height={200}
          loading="lazy"
        />
        <div className="mt-4">
          <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
        </div>
      </div>
    </Link>
  );
};

// Generate JSON-LD Structured Data
const generateStructuredData = (teamMembers) => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DiscoverArch",
    url: "https://discoverarch.org",
    description: "A community of passionate architects and designers.",
    members: teamMembers.map((member) => ({
      "@type": "Person",
      name: member.name,
      url: member.link,
      image: `https://discoverarch.org${member.image}`,
    })),
  };
};

export default MyTeam;
