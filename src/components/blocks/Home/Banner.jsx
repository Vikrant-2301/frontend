"use client";
import Image from "next/image";
import { Spotlight } from "@/components/ui/Spotlight"; // Import Spotlight component
import Head from "next/head";

const Banner = () => {
  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>DiscoverArch - Elevate Your Passion for Architecture</title>
        <meta
          name="description"
          content="Join DiscoverArch to participate in vibrant architecture competitions, engaging webinars, and a community of design enthusiasts."
        />
        <meta
          name="keywords"
          content="architecture, design, competitions, webinars, DiscoverArch"
        />
        <meta name="author" content="DiscoverArch Team" />
        <meta
          property="og:title"
          content="DiscoverArch - Elevate Your Passion for Architecture"
        />
        <meta
          property="og:description"
          content="Explore a world of architectural creativity with DiscoverArch. Join competitions, attend webinars, and connect with like-minded individuals."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/assets/ui/banner-thumbnail.jpg" />
      </Head>

      <div className="relative grid z-0 overflow-hidden">
        <section
          className="pt-[96px] pb-10 md:pb-20 flex flex-col justify-center items-center text-center bg-blue-950 text-gray-800 relative"
          aria-labelledby="banner-heading"
        >
          {/* Spotlight Component */}
          <Spotlight className="top-0 left-0" fill="white" />

          {/* Background Gradient Overlay */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-900 via-indigo-900 to-black opacity-40" />

          {/* Decorative Image */}
          <Image
            src="/assets/ui/white.svg"
            className="absolute bottom-0 -mb-[12%] xs:-mb-[15%] md:-mb-[15%] z-40 left-0 w-full  "
            alt="Decorative architectural wave"
            width={100}
            height={100}
            loading="lazy"
          />

          <div className="max-w-[1320px] mx-auto relative flex flex-col items-center px-4 md:px-8">
            <div className="relative flex flex-col items-center z-10">
              {/* Main Heading */}
              <h1
                id="banner-heading"
                className="mt-10 md:mt-20 mb-3 text-white text-4xl md:text-7xl font-bold tracking-tight drop-shadow-lg"
              >
                Welcome to{" "}
                <span className="underline decoration-indigo-400 hover:text-indigo-300 transition duration-300">
                  DiscoverArch
                </span>
              </h1>

              {/* Subheading */}
              <h2 className="mb-6 mt-4 text-white text-lg md:text-xl leading-[1.8] font-inter max-w-[48rem] text-center drop-shadow-md">
                Elevate your passion for architecture and design. Join our{" "}
                <span className="text-indigo-300 font-semibold">
                  vibrant competitions
                </span>
                ,{" "}
                <span className="text-indigo-300 font-semibold">
                  engaging webinars
                </span>
                , and become part of a community of like-minded creatives.
              </h2>

              <div className="mt-4 mb-6 sm:mb-0">
                <br />
                <br />
                <br />
                <br />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Banner;
