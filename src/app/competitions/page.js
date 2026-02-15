// src/app/competitions/page.js
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const currentCompetitions = [
  {
    title: "ARCHITOPIA 2.0",
    href: "/competitions/architopia-2",
    isUpcoming: true,
    description:
      "A challenge to design a residence that is not just a shelter, but a manifesto—a dream home that reflects the unique personality, philosophy, and lifestyle of an architect.",
    imageUrl: "/assets/competitions/architopia/dream_home.svg",
    startDate: "To be announced",
    endDate: "To be announced",
    callToAction: "View Details",
  },
];

const pastCompetitions = [
  {
    title: "Student Project Awards",
    href: "/competitions/student-project-awards-2025",
    imageUrl: "/assets/ui/comp.png",
    category: "Awards",
    description: "Showcase your best architectural and design projects. A platform for emerging talents to gain recognition.",
  },
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/competitions/socialhub",
    imageUrl: "/assets/ui/socialhub.png",
    category: "Community",
    description: "An exploration into modern public spaces that foster connection and interaction.",
  },
  {
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/competitions/archiveda",
    imageUrl: "/assets/ui/archiveda.png",
    category: "Library Design",
    description: "Reinventing the concept of the library in the digital age.",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/competitions/architopia",
    imageUrl: "/assets/ui/architopia.png",
    category: "Residential",
    description: "A challenge to design a personal, innovative, and sustainable living space.",
  },
];

const filters = ["All Projects", "Residential", "Community", "Library Design", "Awards"];

const CalendarIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ArrowRightIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);


export const metadata = {
  title: "Competitions | DiscoverArch",
  description: "Explore ongoing and past architecture competitions. Challenge yourself, win awards, and get recognized.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org"}/competitions`,
  },
  openGraph: {
    title: "Competitions | DiscoverArch",
    description: "Explore ongoing and past architecture competitions. Challenge yourself, win awards, and get recognized.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org"}/competitions`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org"}/assets/ui/comp.png`, // Using an existing image from the page content
        width: 1200,
        height: 630,
        alt: "DiscoverArch Competitions",
      },
    ],
  },
};

export default function FeaturedPage() {

  const [activeFilter, setActiveFilter] = useState("All Projects");
  const current = currentCompetitions[0];

  // Filtered competitions based on selected filter
  const filteredCompetitions =
    activeFilter === "All Projects"
      ? pastCompetitions
      : pastCompetitions.filter((c) => c.category === activeFilter);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans">
      <main className="container mx-auto px-4 py-20 md:py-28">
        {/* === Present Competition Hero Section === */}
        <section className="mb-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-y-6">
              <span className="bg-teal-100 text-teal-800 text-sm font-semibold px-4 py-1 rounded-full self-start">
                {current.isUpcoming ? "Upcoming Competition" : "Live Now"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-zinc-900">
                {current.title}
              </h1>
              <p className="text-lg text-zinc-600 leading-relaxed">{current.description}</p>

              <div className="mt-4">
                {current.startDate !== "To be announced" ? (
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex items-center gap-3">
                      <CalendarIcon className="text-teal-500" />
                      <div>
                        <p className="text-sm text-zinc-500">Starts</p>
                        <p className="font-semibold">{current.startDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CalendarIcon className="text-red-500" />
                      <div>
                        <p className="text-sm text-zinc-500">Deadline</p>
                        <p className="font-semibold">{current.endDate}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-zinc-100 border border-zinc-200 rounded-lg p-4 flex items-center gap-4">
                    <CalendarIcon className="text-zinc-500 h-6 w-6 flex-shrink-0" />
                    <p className="font-semibold text-zinc-700">Dates will be announced soon. Stay tuned!</p>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-3 bg-zinc-900 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300"
                >
                  {current.callToAction}
                  <ArrowRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="relative w-full h-96 lg:h-[32rem] group">
              <div className="absolute inset-0 bg-teal-300 rounded-3xl transform -rotate-3 group-hover:rotate-2 transition-transform duration-500"></div>
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl transform rotate-2 group-hover:-rotate-1 transition-transform duration-500 border-4 border-white">
                <Image
                  src={current.imageUrl}
                  alt={current.title}
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </section>

        {/* === Archives Section with Filters === */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tighter">
              Explore Our Archives
            </h2>
            <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
              A showcase of innovative ideas and winning projects from our past competitions.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-center flex-wrap gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition-colors ${activeFilter === filter
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Competitions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCompetitions.map((comp, idx) => (
              <Link
                key={idx}
                href={comp.href}
                className="group block bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 border border-zinc-100 hover:border-teal-500"
              >
                <div className="relative w-full h-64 overflow-hidden rounded-t-2xl">
                  <Image
                    src={comp.imageUrl}
                    alt={comp.title}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col">
                  <span className="bg-zinc-100 text-zinc-700 text-xs font-semibold px-3 py-1 rounded-full self-start mb-3">
                    {comp.category}
                  </span>
                  <h3 className="font-semibold text-zinc-800 group-hover:text-teal-600 transition-colors leading-tight text-xl">
                    {comp.title}
                  </h3>
                  <p className="text-zinc-500 mt-2 text-sm leading-relaxed">{comp.description}</p>
                  <div className="mt-4 text-teal-600 font-semibold text-sm flex items-center gap-1">
                    View Project <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}