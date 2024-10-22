"use client";

import Image from "next/image";
import SectionTitle from "@/components/ui/sectionTitle";
import { motion } from "framer-motion"; // Import motion from framer-motion
import { useEffect, useState } from "react";

const checkIcon = (
  <svg width="16" height="13" viewBox="0 0 16 13" className="fill-current">
    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
  </svg>
);

const List = ({ text }) => (
  <p className="mb-5 flex items-center text-lg font-medium">
    <span className="mr-4 flex h-[30px] w-[30px] items-center justify-center rounded-md bg-blue-500 bg-opacity-10 text-blue">
      {checkIcon}
    </span>
    {text}
  </p>
);

const AboutSectionOne = () => {
  // State to track the scale of the image
  const [scale, setScale] = useState(1); // Start scale at 1

  // Effect to handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY; // Get the vertical scroll position
      const newScale = 1 + scrollTop / 1000; // Adjust the divisor to control zoom speed
      setScale(newScale); // Update scale
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section id="about" className="pt-16 md:pt-20 lg:pt-28">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="md:pb-4 lg:pb-4 lg:py-16">
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="w-full px-4 sm:px-6 md:px-8 lg:px-16 lg:w-1/2">
              <SectionTitle
                title="Crafted for Architecture Competitions and Student Projects."
                paragraph="The main 'thrust' is to focus on fostering creativity and innovation in architecture by conducting exciting and challenging competitions among students. Our aim is to provide a platform for budding architects to showcase their talents and engage in interactive discussions and critiques."
                mb="44px"
              />

              <div
                className="mb-12 max-w-[570px] lg:mb-0"
                data-wow-delay=".15s"
              >
                <div className="mx-[-12px] flex flex-wrap">
                  <div className="w-full px-3 sm:w-1/2 lg:w-full xl:w-1/2">
                    <List text="Innovative Challenges" />
                    <List text="Expert Judging Panels" />
                    <List text="Collaborative Projects" />
                  </div>

                  <div className="w-full px-3 sm:w-1/2 lg:w-full xl:w-1/2">
                    <List text="Diverse Categories" />
                    <List text="Student-Friendly" />
                    <List text="Future-Oriented Designs" />
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full px-4 lg:w-1/2 hidden lg:block">
              <motion.div
                id="about-image" // Set ID for the image container
                className="relative mx-auto aspect-[25/24] max-w-[300px]"
                style={{ scale }} // Use scale state for the animation
                transition={{ duration: 0.5 }} // Animation duration
                data-wow-delay=".2s"
              >
                <Image
                  src="/assets/about/about.svg"
                  alt="about-image"
                  fill
                  className="mx-auto max-w-full lg:mr-0"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
