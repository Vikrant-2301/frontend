"use client";

import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";

import AboutStats from "@/components/About/AboutStats";
import MyTeam from "../blocks/Home/team";

const mediaPartners = [
  "/assets/about/1.png",
  "/assets/about/2.png",
  "/assets/about/3.png",
  "/assets/about/4.png",
  "/assets/about/5.png",
  "/assets/about/6.png",
  "/assets/about/8.png",
  "/assets/about/9.png",
  "/assets/about/10.png",
  "/assets/about/11.png",
];

export default function AboutSectionOne() {
  return (
    <>
      <Head>
        <title>About Us - DiscoverArch</title>
        <meta
          name="description"
          content="DiscoverArch is a global community for architectural innovation, learning, and collaboration."
        />
        <meta
          name="keywords"
          content="DiscoverArch, Architecture, About, Architecture Students, Competitions"
        />
      </Head>

      {/* Section 1: Vision */}
      <section className="py-20 px-6 bg-white text-gray-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-8 leading-tight">
              A Global Collective for <br /> Architectural Empowerment
            </h2>
            <ul className="space-y-5 text-lg text-gray-700">
              {[
                "Connecting architectural minds globally",
                "Enabling learning through competitions & mentorship",
                "Empowering creativity and innovation in design",
              ].map((text, i) => (
                <li key={i} className="flex items-start">
                  <svg
                    className="w-6 h-6 text-blue-900 mr-3 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <Link href="/career">
              <button className="mt-8 bg-blue-900 hover:bg-black text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300">
                Join Us Now!
              </button>
            </Link>
          </div>
          <div className="flex justify-center md:justify-end">
            <Image
              src="/assets/about/about.gif"
              alt="Architectural Collaboration"
              width={500}
              height={400}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <AboutStats />

      {/* What We Do */}
      <section className="bg-blue-900 text-white rounded-3xl py-20 px-6 mx-4 md:mx-12 lg:mx-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">What We Do</h2>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
            DiscoverArch is an ecosystem built for architectural learners and
            dreamers. We conduct global competitions, mentorship programs,
            webinars with top architects, and provide resources that support
            skill development, creativity, and career growth.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-black">Who We Are</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              DiscoverArch was founded by a collective of architects and
              educators who believe in accessible and inclusive design
              education. From hosting one of India's biggest student design
              competitions to building a thriving online learning platform, we
              are driven by a passion for architecture and community. Today, we
              serve a network of 2,000+ users in over 50 countries.
            </p>
          </div>
          <div className="flex justify-center md:justify-start">
            <Image
              src="/assets/about/about-us.svg"
              alt="DiscoverArch Team"
              width={550}
              height={420}
              className="object-cover w-full max-w-md md:max-w-full"
            />
          </div>
        </div>
      </section>

      {/* Why We Do This */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Image on left now */}
          <div className="flex justify-center md:justify-start md:order-first">
            <Image
              src="/assets/about/one.svg"
              alt="Our Mission"
              width={550}
              height={420}
              className="object-cover w-full max-w-md md:max-w-full"
            />
          </div>
          {/* Text on right now */}
          <div className="md:order-last">
            <h2 className="text-4xl font-bold mb-6 text-black">
              Why We Do This
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Architecture education often lacks exposure, mentorship, and
              global reach. DiscoverArch exists to bridge this gap. We aim to
              democratize design education, amplify young voices, and create
              opportunities where creativity can thrive beyond boundaries.
            </p>
          </div>
        </div>
      </section>

      {/* Media Partners */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center text-black">
            Trusted by Leading Architecture Platforms
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-12 items-center">
            {mediaPartners.map((src, i) => (
              <div
                key={i}
                className="flex items-center justify-center filter grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
              >
                <Image
                  src={src}
                  alt={`Media Partner ${i + 1}`}
                  width={150}
                  height={90}
                  className="object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <MyTeam />
    </>
  );
}
