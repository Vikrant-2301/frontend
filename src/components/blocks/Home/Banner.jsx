// "use client";
// import Image from "next/image";
// import { Spotlight } from "@/components/ui/spotlight";
// import Head from "next/head";

// const Banner = () => {
//   return (
//     <>
//       {/* SEO Meta Tags */}
//       <Head>
//         <title>DiscoverArch - Elevate Your Passion for Architecture</title>
//         <meta
//           name="description"
//           content="Join DiscoverArch to participate in vibrant architecture competitions, engaging webinars, and a community of design enthusiasts."
//         />
//         <meta
//           name="keywords"
//           content="architecture, design, competitions, webinars, DiscoverArch"
//         />
//         <meta name="author" content="DiscoverArch Team" />
//         <meta
//           property="og:title"
//           content="DiscoverArch - Elevate Your Passion for Architecture"
//         />
//         <meta
//           property="og:description"
//           content="Explore a world of architectural creativity with DiscoverArch. Join competitions, attend webinars, and connect with like-minded individuals."
//         />
//         <meta property="og:type" content="website" />
//         <meta property="og:image" content="/assets/ui/banner-thumbnail.jpg" />
//       </Head>

//       <div className="relative grid z-0 overflow-hidden">
//         <section
//           className="pt-[96px] pb-10 md:pb-20 flex flex-col justify-center items-center text-center bg-blue-950 text-gray-800 relative"
//           aria-labelledby="banner-heading"
//         >
//           {/* Spotlight Component */}
//           <Spotlight className="top-0 left-0" fill="white" />

//           {/* Background Gradient Overlay */}
//           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-900 via-indigo-900 to-black opacity-40" />

//           {/* Decorative Image */}
//           <Image
//             src="/assets/ui/white.svg"
//             className="absolute bottom-0 -mb-[12%] xs:-mb-[15%] md:-mb-[15%] z-40 left-0 w-full  "
//             alt="Decorative architectural wave"
//             width={100}
//             height={100}
//             loading="lazy"
//           />

//           <div className="max-w-[1320px] mx-auto relative flex flex-col items-center px-4 md:px-8">
//             <div className="relative flex flex-col items-center z-10">
//               {/* Main Heading */}
//               <h1
//                 id="banner-heading"
//                 className="mt-10 md:mt-20 mb-3 text-white text-4xl md:text-7xl font-bold tracking-tight drop-shadow-lg"
//               >
//                 Welcome to{" "}
//                 <span className="underline decoration-indigo-400 hover:text-indigo-300 transition duration-300">
//                   DiscoverArch
//                 </span>
//               </h1>

//               {/* Subheading */}
//               <h2 className="mb-6 mt-4 text-white text-lg md:text-xl leading-[1.8] font-inter max-w-[48rem] text-center drop-shadow-md">
//                 Elevate your passion for architecture and design. Join our{" "}
//                 <span className="text-indigo-300 font-semibold">
//                   exciting competitions
//                 </span>
//                 ,{" "}
//                 <span className="text-indigo-300 font-semibold">
//                   engaging webinars
//                 </span>
//                 , and become part of a community of like-minded creatives.
//               </h2>

//               <div className="mt-4 mb-6 sm:mb-0">
//                 <br />
//                 <br />
//                 <br />
//                 <br />
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   );
// };

// export default Banner;

"use client";

import Image from "next/image";
import Link from "next/link";
import { ShineBorder, TypeWriter } from "@/components/ui/hero-designali";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

const Banner = () => {
  const talkAbout = [
    "Architecture Design",
    "Sustainable Planning",
    "Urban Concepts",
    "3D Modelling",
    "Portfolio Projects",
    "Construction Studies",
    "Visual Storytelling",
  ];

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <main className="overflow-hidden">
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center px-6 text-center pt-0 md:pt-20"
          aria-label="DiscoverArch Banner"
        >
          {/* Animated Grid Background */}
          <div
            className="absolute inset-0 max-md:hidden top-[400px] -z-10 h-[400px] w-full opacity-20"
            style={{
              background:
                "linear-gradient(270deg, #57534e 25%, transparent 25%, transparent 50%, #57534e 50%, #57534e 75%, transparent 75%, transparent 100%), linear-gradient(to bottom, #57534e 1px, transparent 1px)",
              backgroundSize: "600% 600%, 3rem 3rem",
              animation: "gradientShift 20s ease infinite",
              maskImage:
                "radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)",
            }}
          />

          {/* Centered Content */}
          <div
            className={`flex flex-col items-center justify-center max-w-5xl transition-opacity duration-1000 ease-in-out ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="mb-4">
              <div className="relative flex items-center rounded-full border bg-popover px-3 py-1 text-xs text-primary/60">
                Introducing DiscoverArch.
                <Link
                  href="/competitions/socialhub"
                  rel="noreferrer"
                  className="ml-1 flex items-center font-semibold hover:text-blue-900 transition"
                >
                  <span className="ml-1">Explore</span>
                </Link>
              </div>
            </div>

            <div className="mx-auto max-w-5xl">
              <div className="relative mx-auto h-full bg-background border py-12 p-6 [mask-image:radial-gradient(800rem_96rem_at_center,white,transparent)]">
                <h1 className="flex flex-col text-center text-5xl font-semibold leading-none tracking-tight md:flex-col md:text-8xl lg:flex-row lg:text-8xl">
                  <Plus
                    strokeWidth={4}
                    className="text-blue-900 absolute -left-5 -top-5 h-10 w-10"
                  />
                  <Plus
                    strokeWidth={4}
                    className="text-blue-900 absolute -bottom-5 -left-5 h-10 w-10"
                  />
                  <Plus
                    strokeWidth={4}
                    className="text-blue-900 absolute -right-5 -top-5 h-10 w-10"
                  />
                  <Plus
                    strokeWidth={4}
                    className="text-blue-900 absolute -bottom-5 -right-5 h-10 w-10"
                  />
                  <span>
                    Your platform for{" "}
                    <span className="text-blue-800">Architecture</span> and
                    Design.
                  </span>
                </h1>
                <div className="flex items-center mt-4 justify-center gap-1">
                  <span className="relative flex h-3 w-3 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  <p className="text-xs text-green-500">Live Now</p>
                </div>
              </div>

              <h2 className="mt-8 text-2xl md:text-2xl">
                Welcome to{" "}
                <span className="text-blue-900 font-bold">DiscoverArch</span>
              </h2>

              <p className="text-primary/60 py-4">
                Participate in engaging competitions, masterclasses & community
                challenges. We specialize in{" "}
                <span className="text-red-500 font-semibold">
                  <TypeWriter strings={talkAbout} />
                </span>
                .
              </p>
            </div>
          </div>

          {/* Scroll Down Bounce Indicator */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
            aria-label="Scroll down indicator"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-indigo-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>

          {/* Gradient Background Image */}
          <Image
            width={1512}
            height={550}
            className="absolute left-1/2 top-0 -z-10 -translate-x-1/2"
            src="https://raw.githubusercontent.com/designali-in/designali/refs/heads/main/apps/www/public/images/gradient-background-top.png"
            alt=""
            role="presentation"
            priority
          />
        </section>
      </main>
    </>
  );
};

export default Banner;
