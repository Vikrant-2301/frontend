import Image from "next/image";
import Link from "next/link";

const MyTeam = () => {
  return (
    <div id="myTeam-section">
      <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
          <div>
            <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-teal-900 uppercase rounded-full bg-teal-accent-400">
              Our Team
            </p>
          </div>
          <h2 className="text-center max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
            <span className="relative inline-block">
              <svg
                viewBox="0 0 52 24"
                fill="currentColor"
                className="absolute top-0 left-0 z-0 hidden w-32 -mt-8 -ml-20 text-blue-gray-100 lg:w-32 lg:-ml-28 lg:-mt-10 sm:block"
              >
                <defs>
                  <pattern
                    id="247432cb-6e6c-4bec-9766-564ed7c230dc"
                    x="0"
                    y="0"
                    width=".135"
                    height=".30"
                  >
                    <circle cx="1" cy="1" r=".7" />
                  </pattern>
                </defs>
                <rect
                  fill="url(#247432cb-6e6c-4bec-9766-564ed7c230dc)"
                  width="52"
                  height="24"
                />
              </svg>
            </span>{" "}
            Design Enthusiasts
          </h2>
        </div>
        <div className="grid gap-10 row-gap-8 mx-auto sm:row-gap-10 lg:max-w-screen-lg sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <TeamMember key={member.name} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};

const teamMembers = [
  {
    name: "Pratham Garg",
    image: "/assets/team/Pratham.jpg",
    link: "https://www.linkedin.com/in/pratham-garg-068138263/",
  },
  {
    name: "Rinku Pradhan",
    image: "/assets/team/Rinku.jpeg",
    link: "https://www.linkedin.com/in/rinku-pradhan-7149491b0/",
  },
  {
    name: "Vikrant Yadav",
    image: "/assets/team/Vikrant.png",
    link: "https://www.linkedin.com/in/vikrantyadav1401/",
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

const TeamMember = ({ member }) => {
  return (
    <Link href={member.link}>
      <div className="flex transition-transform transform hover:scale-105 duration-300">
        <Image
          className="object-cover w-20 h-20 mr-4 rounded-full shadow"
          src={member.image}
          alt={member.name}
          width={200}
          height={200}
        />
        <div className="flex flex-col justify-center">
          <p className="text-lg font-bold">{member.name}</p>
        </div>
      </div>
    </Link>
  );
};

export default MyTeam;
