"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const AboutSectionTwo = () => {
  return (
    <section className="py-14 md:py-14 lg:py-14">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-wrap items-center -mx-4">
          <div className="w-full px-4 lg:w-1/2 lg:pr-8">
            <div className="relative mx-auto mb-8 left-28 aspect-[25/24] max-w-[250px] lg:mx-0 hidden lg:block">
              <Image src="/assets/about/about-2.svg" alt="about image" fill />
            </div>
          </div>
          <div className="w-full px-4 lg:w-1/2 lg:pl-8">
            <div className="max-w-[470px] left-48 mx-auto lg:mx-0">
              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                  Workshops and Webinars
                </h3>
                <p className="text-base leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                  Join our expert-led webinars to sharpen your skills and stay
                  up-to-date with the latest trends in architecture.
                </p>
              </div>
              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                  Seamless Participation
                </h3>
                <p className="text-base leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                  Our platform guarantees an effortless and enjoyable experience
                  for all participants, ensuring that technical hiccups never
                  stand in the way of your creativity.
                </p>
              </div>
              <div className="mb-1">
                <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                  Cutting-Edge Design
                </h3>
                <p className="text-base leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                  Take part in competitions that emphasize modern,
                  forward-thinking architectural designs, encouraging
                  participants to push the envelope and innovate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
