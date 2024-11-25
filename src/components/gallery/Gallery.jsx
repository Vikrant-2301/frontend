"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css"; // Import the lightbox CSS
import { AuroraBackground } from "../ui/aurora-background";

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

const sortedPostData = postData.sort((a, b) => {
  const getNumber = (str) =>
    parseInt(str.match(/discoverarch-(\d+)/)?.[1] || "0", 10);
  return getNumber(b.imgSrc) - getNumber(a.imgSrc);
});

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const imageUrls = sortedPostData.map((item) => item.imgSrc);

  return (
    <AuroraBackground className="bg-blue-100">
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center relative z-10 mb-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-dark-blue mb-4 text-opacity-80">
              Our Gallery
            </h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 py-3">
            {sortedPostData.map((item, index) => (
              <figure
                key={index}
                className="flex flex-col items-center text-center"
                itemScope
                itemType="https://schema.org/ImageObject"
              >
                <Image
                  src={item.imgSrc}
                  alt={item.alt} // SEO and accessibility improvement
                  width={800}
                  height={800}
                  className="cursor-pointer"
                  {...(index === 0
                    ? { priority: true } // First image above the fold
                    : { loading: "lazy" })} // Lazy load others
                  onClick={() => {
                    setPhotoIndex(index);
                    setIsOpen(true);
                  }}
                />
              </figure>
            ))}
          </div>
        </div>

        {isOpen && (
          <Lightbox
            mainSrc={imageUrls[photoIndex]}
            nextSrc={imageUrls[(photoIndex + 1) % imageUrls.length]}
            prevSrc={
              imageUrls[(photoIndex + imageUrls.length - 1) % imageUrls.length]
            }
            onCloseRequest={() => setIsOpen(false)}
            onMovePrevRequest={() =>
              setPhotoIndex(
                (photoIndex + imageUrls.length - 1) % imageUrls.length
              )
            }
            onMoveNextRequest={() =>
              setPhotoIndex((photoIndex + 1) % imageUrls.length)
            }
          />
        )}
      </div>
    </AuroraBackground>
  );
}
