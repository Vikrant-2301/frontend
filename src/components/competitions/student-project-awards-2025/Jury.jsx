"use client";

import Head from "next/head";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { juryData as allJuryData } from "@/data/juryData";

const spaJuryData = allJuryData.find(c => c.slug === "spa-2025")?.members || [];

export const Jury = () => {
  return (
    <>
      <Head>
        <title>Student Project Awards 2025 Jury | DiscoverArch</title>
        <meta
          name="description"
          content="Meet the accomplished jury panel evaluating designs for the Student Project Awards 2025."
        />
      </Head>

      {/* Theme: Off-White Background to match page (#faf9f0) */}
      <section className="py-24 lg:pt-32 lg:pb-16 bg-[#faf9f0]">
        <div className="max-w-screen-xl mx-auto px-5 md:px-8">
          {/* Section Heading */}
          <header className="mb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <span className="text-[#d97706] font-extrabold tracking-[0.2em] uppercase text-[10px] md:text-xs bg-orange-100/60 px-4 py-1.5 rounded-full w-fit">
                  Evaluation Panel
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-[#111827] mt-6 tracking-tight font-inter">
                  Distinguished <span className="text-gray-400 font-light">Jury</span>
                </h1>
                <div className="w-20 h-1.5 bg-[#d97706] mt-8 mb-8 rounded-full"></div>
                <p className="text-lg md:text-xl text-gray-500 font-inter leading-relaxed">
                  A global panel of accomplished architects and designers come together to evaluate excellence in <strong>Student Project Awards 2025</strong>.
                </p>
              </div>
              <div className="hidden md:block">
                <div className="text-4xl font-extrabold text-[#111827]/5 select-none tracking-widest">
                  SEEKING EXCELLENCE
                </div>
              </div>
            </div>
          </header>

          {/* Mobile Carousel */}
          <div className="lg:hidden">
            <Swiper
              spaceBetween={24}
              slidesPerView={1.2}
              centeredSlides
              loop
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              modules={[Autoplay]}
            >
              {spaJuryData.map((member, index) => (
                <SwiperSlide key={index}>
                  <article
                    className="bg-white rounded-3xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] p-5 mx-2 mb-10"
                    role="region"
                    aria-label={`Jury Member: ${member.name}`}
                  >
                    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-6 bg-gray-100">
                      <Image
                        src={member.image}
                        alt={`${member.name} - Jury Member`}
                        fill
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="text-center px-2">
                       <h2 className="text-2xl font-bold text-[#111827]">
                        {member.name}
                      </h2>
                      <p className="text-xs font-extrabold text-[#d97706] uppercase tracking-[0.2em] mt-2 mb-3">
                         Jury Member
                      </p>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed whitespace-pre-line">
                        {member.description}
                      </p>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Desktop Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-x-12 gap-y-24">
            {spaJuryData.map((member, index) => (
              <article
                key={index}
                className="group relative"
                role="region"
                aria-label={`Jury Member: ${member.name}`}
              >
                <div className="aspect-[4/5] relative rounded-[2rem] overflow-hidden mb-8 bg-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 group-hover:shadow-[0_25px_60px_-15px_rgba(217,119,6,0.25)] group-hover:-translate-y-2">
                  <Image
                    src={member.image}
                    alt={`${member.name} - Jury Member`}
                    fill
                    className="object-cover w-full h-full transition-all duration-1000 group-hover:scale-110"
                  />
                  {/* Subtle Top Gradient for depth */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent"></div>
                </div>

                <div className="text-center px-4">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-[#111827] group-hover:text-[#d97706] transition-colors duration-300 font-inter">
                    {member.name}
                  </h2>
                  <div className="flex items-center justify-center gap-3 my-3">
                    <div className="h-px w-6 bg-[#d97706]/20"></div>
                    <p className="text-xs font-extrabold text-[#d97706] uppercase tracking-[0.3em]">
                       Jury Member
                    </p>
                    <div className="h-px w-6 bg-[#d97706]/20"></div>
                  </div>
                  <p className="text-base text-gray-500 leading-relaxed font-medium font-inter max-w-[280px] mx-auto whitespace-pre-line">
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
