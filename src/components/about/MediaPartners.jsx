"use client";

import Image from "next/image";

const mediaPartners = [
  { image: "/assets/about/1.png" },
  { image: "/assets/about/2.png" },
  { image: "/assets/about/3.png" },
  { image: "/assets/about/4.png" },
  { image: "/assets/about/5.png" },
  { image: "/assets/about/6.png" },
  { image: "/assets/about/8.png" },
  { image: "/assets/about/9.png" },
  { image: "/assets/about/10.png" },
  { image: "/assets/about/11.png" },
];

export default function MediaPartners() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 py-4 px-4 flex flex-col items-center justify-center">
      <h1 className="text-center max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
        Our Media Partners
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 w-full max-w-5xl px-2">
        {mediaPartners.map((partner, index) => (
          <div key={index} className="flex items-center justify-center p-2">
            <Image
              src={partner.image}
              alt={`Media Partner ${index + 1}`}
              width={160}
              height={100}
              className="object-contain h-24 w-auto filter grayscale hover:grayscale-0 transition duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
