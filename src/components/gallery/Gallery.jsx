"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css"; // Import the lightbox CSS

const postData = [
  {
    imgSrc: "/assets/competitions/architopia/winner/W1.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/W2.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/W3.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/S1.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/S2.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/S3.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/S4.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/S5.png",
  },
  {
    imgSrc: "/assets/competitions/architopia/winner/S6.png",
  },
];

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const imageUrls = postData.map((item) => item.imgSrc);

  return (
    <div className="bg-blue-100 confetti-image">
      <div className="mx-auto max-w-7xl sm:py-4 lg:px-8">
        <div className="text-center">
          <h3 className="text-4xl sm:text-5xl font-bold text-dark-blue mt-20 text-opacity-80 my-2">
            Our Gallery
          </h3>
        </div>
        <div className="mx-auto max-w-7xl sm:py-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 py-3">
            {postData.map((item, index) => (
              <div key={index} className="flex justify-center text-center">
                <Image
                  src={item.imgSrc}
                  alt="Gallery"
                  width={800}
                  height={800}
                  className=" cursor-pointer"
                  priority={true}
                  onClick={() => {
                    setPhotoIndex(index);
                    setIsOpen(true);
                  }}
                />
              </div>
            ))}
          </div>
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
  );
}
