"use client";
import React, { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const postData = [
  {
    imgSrc: "/assets/gallery/discoverarch-1.jpeg",
    alt: "DiscoverArch Image 1",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-2.jpeg",
    alt: "DiscoverArch Image 2",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-3.jpeg",
    alt: "DiscoverArch Image 3",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-4.jpeg",
    alt: "DiscoverArch Image 4",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-5.jpeg",
    alt: "DiscoverArch Image 5",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-6.jpeg",
    alt: "DiscoverArch Image 6",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-7.jpeg",
    alt: "DiscoverArch Image 7",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-8.jpeg",
    alt: "DiscoverArch Image 8",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-9.jpeg",
    alt: "DiscoverArch Image 9",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-10.jpeg",
    alt: "DiscoverArch Image 10",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-11.jpeg",
    alt: "DiscoverArch Image 11",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-12.jpeg",
    alt: "DiscoverArch Image 12",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-13.jpeg",
    alt: "DiscoverArch Image 13",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-14.jpeg",
    alt: "DiscoverArch Image 14",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-15.jpeg",
    alt: "DiscoverArch Image 15",
  },
  {
    imgSrc: "/assets/gallery/discoverarch-16.jpeg",
    alt: "DiscoverArch Image 16",
  },
];

// Sort newest to oldest
const sortedPostData = postData.sort((a, b) => {
  const getNumber = (str) =>
    parseInt(str.match(/discoverarch-(\d+)/)?.[1] || "0", 10);
  return getNumber(b.imgSrc) - getNumber(a.imgSrc);
});

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const slides = sortedPostData.map((item) => ({
    src: item.imgSrc,
    alt: item.alt,
  }));

  return (
    <section className="bg-blue-100 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-blue-900">
            Our Gallery
          </h1>
          <p className="mt-4 text-gray-700 text-lg">
            Experience glimpses from DiscoverArch
          </p>
        </header>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {sortedPostData.map((item, index) => (
            <figure
              key={index}
              className="group overflow-hidden rounded-lg shadow hover:shadow-lg transition"
              itemScope
              itemType="https://schema.org/ImageObject"
            >
              <Image
                src={item.imgSrc}
                alt={item.alt}
                width={800}
                height={800}
                className="cursor-pointer group-hover:scale-105 duration-300"
                onClick={() => {
                  setPhotoIndex(index);
                  setIsOpen(true);
                }}
                {...(index === 0 ? { priority: true } : { loading: "lazy" })}
              />
              <meta itemProp="name" content={item.alt} />
              <meta itemProp="contentUrl" content={item.imgSrc} />
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && (
        <Lightbox
          open={isOpen}
          close={() => setIsOpen(false)}
          slides={slides}
          index={photoIndex}
          carousel={{
            finite: false,
          }}
        />
      )}
    </section>
  );
}
