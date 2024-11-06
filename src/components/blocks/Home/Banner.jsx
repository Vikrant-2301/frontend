"use client";
import Image from "next/image";
import { Spotlight } from "@/components/ui/Spotlight"; // Import Spotlight component

const Banner = () => {
  return (
    <div className="relative grid z-0 overflow-hidden">
      <div className="pt-[96px] pb-10 md:pb-20 justify-center items-center text-center bg-blue-950 text-gray-800 relative">
        {/* Spotlight Component */}
        <Spotlight className="top-0 left-0" fill="white" />

        <div className="opacity-30 bg-gradient-to-r to-indigo-900 absolute top-0 left-0 w-full h-full" />

        <Image
          src="/assets/ui/bendy9.svg"
          className="absolute bottom-0 -mb-[12%] xs:-mb-[15%] md:-mb-[15%] z-40 left-0 w-full"
          alt="bendy-image"
          width={100}
          height={100}
        />

        <div className="max-w-[1320px] mx-auto relative flex flex-col items-center px-4 md:px-8">
          <div className="relative flex flex-col items-center z-10">
            <h1 className="mt-10 md:mt-20 mb-3 text-white text-4xl md:text-7xl font-semibold tracking-tight drop-shadow-sm">
              Welcome to{" "}
              <span className="text-underline cursor-collab">DiscoverArch</span>
            </h1>

            <h2 className="mb-5 mt-4 text-white leading-[1.8] text-base md:text-lg font-inter max-w-[46rem] text-center">
              Elevate your passion for architecture and design. Join our vibrant
              competitions, engaging webinars, and a community of like-minded
              creatives.
            </h2>

            <div className="mt-4 mb-6 sm:mb-0">
              <br />
              <br />
              <br />
              <br />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
