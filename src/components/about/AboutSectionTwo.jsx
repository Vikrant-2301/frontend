"use client";

import Image from "next/image";

const AboutSectionTwo = () => {
  return (
    <section className="py-4 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-wrap items-center -mx-4">
          {/* Left Image */}
          <div className="w-full px-4 lg:w-1/2 hidden lg:block">
            <div className="relative mx-auto max-w-[600px]  overflow-hidden">
              <Image
                src="/assets/about/about-2.svg"
                alt="Architectural workshops and webinars illustration"
                width={600} // Set width
                height={500} // Set height
                className="mx-auto"
              />
            </div>
          </div>
          {/* Right Content */}
          <div className="w-full px-4 lg:w-1/2 lg:pl-8">
            <div className="max-w-[500px] mx-auto lg:mx-0">
              {/* Workshops and Webinars */}
              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                  Expert-Led Workshops & Webinars
                </h3>
                <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
                  Stay ahead with industry insights from leading professionals
                  through our interactive and informative sessions.
                </p>
              </div>
              {/* Seamless Participation */}
              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                  Hassle-Free Participation
                </h3>
                <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
                  Our platform ensures a smooth experience, removing technical
                  barriers so you can focus solely on your creativity.
                </p>
              </div>
              {/* Cutting-Edge Design */}
              <div className="mb-1">
                <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl">
                  Innovative Architectural Competitions
                </h3>
                <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
                  Push the boundaries of design with our competitions,
                  emphasizing futuristic and sustainable architecture.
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
