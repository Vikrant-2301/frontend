"use client";

import Image from "next/image";
import SectionTitle from "@/components/ui/sectionTitle";

const checkIcon = (
  <svg
    width="20"
    height="16"
    viewBox="0 0 16 13"
    className="fill-current text-white"
    aria-hidden="true"
  >
    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
  </svg>
);

const List = ({ text }) => (
  <li className="group mb-5 flex items-center text-lg font-medium transition-all duration-300 hover:text-blue-600">
    <span className="mr-4 flex h-[30px] w-[30px] items-center justify-center rounded-md bg-blue-900 text-blue">
      {checkIcon}
    </span>
    {text}
  </li>
);

const AboutSectionOne = () => {
  return (
    <section
      id="about"
      className="pt-16 md:pt-20 lg:pt-20 bg-gray-50"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="md:pb-4 lg:pb-4 lg:py-8">
          <div className="flex flex-wrap items-center -mx-4">
            {/* Left Content */}
            <article className="w-full px-4 sm:px-6 md:px-8 lg:px-16 lg:w-1/2">
              <SectionTitle
                title="Empowering Future Architects through Competitions"
                paragraph="At DiscoverArch, we provide a competitive yet collaborative environment where students can test their architectural skills. Join our innovative challenges, get expert feedback, and refine your designs in a community that values creativity and excellence."
                mb="44px"
              />

              {/* Feature List */}
              <ul className="mb-2 max-w-[570px] lg:mb-0" data-wow-delay=".15s">
                <div className="flex flex-wrap -mx-3">
                  <div className="w-full px-3 sm:w-1/2 lg:w-full xl:w-1/2">
                    <List text="Innovative Challenges" />
                    <List text="Expert Judging Panels" />
                    <List text="Collaborative Projects" />
                  </div>

                  <div className="w-full px-3 sm:w-1/2 lg:w-full xl:w-1/2">
                    <List text="Diverse Categories" />
                    <List text="Student-Friendly " />
                    <List text="Future-Oriented " />
                  </div>
                </div>
              </ul>
            </article>

            {/* Right Image */}
            <div className="w-full px-4 lg:w-1/2 hidden lg:block">
              <div
                id="about-image"
                className="relative mx-auto aspect-[25/24] max-w-[600px] overflow-hidden"
                data-wow-delay=".2s"
              >
                <Image
                  src="/assets/about/about.svg"
                  alt="A group of students collaborating on an architectural design project at DiscoverArch"
                  fill
                  className="mx-auto max-w-full lg:mr-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
