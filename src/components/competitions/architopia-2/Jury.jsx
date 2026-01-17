"use client";

import Head from "next/head";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const juryData = [
  {
    name: "Ar. Nagendra Narayan",
    image: "/assets/competitions/jury/jury_1.svg", // Ensure you have a placeholder or actual image here
    description: "HOD, Lovely School of Architecture and Design, LPU",
    opacity: "",
  },
  {
    name: "TBA",
    image: "/assets/competitions/jury/jury_2.svg", // Placeholder image
    description: "To Be Announced",
    opacity: "opacity-50",
  },
  {
    name: "TBA",
    image: "/assets/competitions/jury/jury_3.svg", // Placeholder image
    description: "To Be Announced",
    opacity: "opacity-50",
  },
];

export const Jury = () => {
  return (
    <>
      <Head>
        <title>Architopia 2.0 Jury | DiscoverArch</title>
        <meta
          name="description"
          content="Meet the accomplished jury panel evaluating designs for the Architopia 2.0 competition."
        />
      </Head>

      {/* Theme: Off-White Background */}
      <section className="py-20 md:py-24 bg-[#f9fafb] border-b border-gray-100">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <header className="text-center mb-16 md:mb-20">
            <span className="text-[#d97706] font-bold tracking-wider uppercase text-sm bg-orange-50 px-3 py-1 rounded-full">
              Evaluation Panel
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] mt-4 tracking-tight">
              Distinguished Jury
            </h1>
            <div className="w-20 h-1.5 bg-[#d97706] mx-auto mt-6 rounded-full"></div>
            <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Meet the experts forming the jury panel for{" "}
              <strong>Architopia 2.0</strong>. These experienced architects will
              evaluate your submissions based on creativity, innovation, and
              design excellence.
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
                  {/* Theme: White Card */}
                  <article
                    className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mx-2"
                    role="region"
                    aria-label={`Jury Member: ${member.name}`}
                  >
                    <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden mb-5 bg-gray-100">
                      <Image
                        src={member.image}
                        alt={`${member.name} - Jury Member`}
                        fill
                        className={`object-cover w-full h-full ${member.opacity}`}
                      />
                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    </div>
                    <div className="text-center">
                      <h2 className="text-xl font-bold text-[#111827]">
                        {member.name}
                      </h2>
                      <p className="text-xs font-bold text-[#d97706] uppercase tracking-wide mt-2">
                        Jury Member
                      </p>
                      <p className="text-sm text-gray-500 mt-2 font-medium">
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
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 p-5 transition-all duration-300 hover:-translate-y-2"
                role="region"
                aria-label={`Jury Member: ${member.name}`}
              >
                <div className="aspect-[3/4] relative rounded-xl overflow-hidden mb-6 bg-gray-100">
                  <Image
                    src={member.image}
                    alt={`${member.name} - Jury Member`}
                    fill
                    className={`object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 ${member.opacity}`}
                  />
                  {/* Overlay Gradient on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#d97706]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Name Slide-up on Hover */}
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-bold text-lg text-center drop-shadow-md">
                      Architopia 2.0
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <h2 className="text-xl font-bold text-[#111827] group-hover:text-[#d97706] transition-colors">
                    {member.name}
                  </h2>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
                    Jury Member
                  </p>
                  <div className="w-10 h-0.5 bg-gray-200 mx-auto my-3 group-hover:bg-[#d97706] transition-colors"></div>
                  <p className="text-sm text-gray-500 leading-relaxed">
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
