"use client";

import Head from "next/head";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export const Jury = () => {
  return (
    <>
      <Head>
        <title>The Social Hub Jury | DiscoverArch</title>
        <meta
          name="description"
          content="Meet the accomplished jury panel evaluating designs for The Social Hub competition by DiscoverArch."
        />
        <meta
          property="og:title"
          content="The Social Hub Jury | DiscoverArch"
        />
        <meta
          property="og:description"
          content="Renowned architects serving as jury members for The Social Hub competition hosted by DiscoverArch."
        />
        <meta property="og:image" content="/assets/meta/jury-preview.jpg" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Head>

      <section className="py-16 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <header className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight uppercase tracking-wide">
              Jury for The Social Hub
            </h1>
            <p className="mt-4 text-gray-700 text-base sm:text-lg">
              Meet the distinguished professionals forming the jury panel for{" "}
              <strong>The Social Hub</strong> — a national-level design
              competition organized by DiscoverArch. These experienced
              architects will evaluate your submissions based on creativity,
              context, and community impact.
            </p>
          </header>

          {/* Mobile Carousel */}
          <div className="lg:hidden">
            <Swiper
              spaceBetween={24}
              slidesPerView={1.1}
              centeredSlides
              loop
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              modules={[Autoplay]}
            >
              {juryData.map((member, index) => (
                <SwiperSlide key={index}>
                  <article
                    className="bg-white rounded-xl shadow-lg p-4 mx-2 transform transition duration-500 ease-in-out hover:scale-105 animate-fade-in-up"
                    role="region"
                    aria-label={`Jury Member: ${member.name}`}
                  >
                    <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden mb-4">
                      <Image
                        src={member.image}
                        alt={`${member.name} - Jury Member`}
                        fill
                        className={`object-cover w-full h-full ${member.opacity}`}
                        priority
                      />
                    </div>
                    <div className="text-center">
                      <h2 className="text-lg font-bold text-gray-900">
                        {member.name}
                      </h2>
                      <p className="text-xs text-blue-600 font-medium mt-1">
                        Jury – The Social Hub
                      </p>
                      <p className="text-sm text-gray-600 whitespace-pre-line mt-2">
                        {member.description}
                      </p>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Desktop Grid */}
          <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {juryData.map((member, index) => (
              <article
                key={index}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow animate-fade-in-up"
                role="region"
                aria-label={`Jury Member: ${member.name}`}
              >
                <div className="aspect-[3/4] relative rounded-lg overflow-hidden mb-4 bg-gray-100">
                  <Image
                    src={member.image}
                    alt={`${member.name} - Jury Member`}
                    fill
                    className={`object-cover w-full h-full ${member.opacity}`}
                  />
                </div>
                <div className="text-center">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {member.name}
                  </h2>
                  <p className="text-xs text-blue-600 font-medium mt-1">
                    Jury – The Social Hub
                  </p>
                  <p className="text-sm text-gray-600 whitespace-pre-line mt-1">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const juryData = [
  {
    name: "Ar. Utsav Kamboj",
    image: "/assets/competitions/jury/UTSAV.jpg",
    description: "Founder of Archea\nCo-founder of Upscale Architects.",
    opacity: "",
  },
  {
    name: "Ar. Ruchipurna Jena",
    image: "/assets/competitions/jury/RUCHIPURNA.jpg",
    description:
      "Principal Architect at Prakriti Architects,\nIndia & Subcontinent.",
    opacity: "",
  },
  {
    name: "Ar. Jeet Kumar Gupta",
    image: "/assets/competitions/jury/Jeet Kumar.jpg",
    description:
      "Former Chief Town Planner, Sharda Prime Ltd.\nFormer Director College of Architecture,\nIET Bhaddal, Punjab",
    opacity: "",
  },
];
