"use client";
import React from "react";
import Image from "next/image";

const postData = [
  {
    heading: "FIRST PRIZE WINNER",
    imgSrc: "/assets/compititions/architopia/winner/W1.png",
  },
  {
    heading: "SECOND PRIZE WINNER",
    imgSrc: "/assets/compititions/architopia/winner/W2.png",
  },
  {
    heading: "THIRD PRIZE WINNER",
    imgSrc: "/assets/compititions/architopia/winner/W3.png",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/compititions/architopia/winner/S1.png",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/compititions/architopia/winner/S2.png",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/compititions/architopia/winner/S3.png",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/compititions/architopia/winner/S4.png",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/compititions/architopia/winner/S5.png",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/compititions/architopia/winner/S6.png",
  },
];

export default function ArchitopiaFeatured() {
  return (
    <div className="bg-dark-blue confetti-image ">
      <div className="mx-auto max-w-7xl  sm:py-4 lg:px-8 ">
        <div className="text-center ">
          <h3 className="text-4xl sm:text-5xl font-bold text-white mt-20">
            FEATURED WORKS
          </h3>
          <h3 className="text-2xl sm:text-4xl font-bold text-white text-opacity-80 my-2">
            ARCHITOPIA
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-8 py-16">
          {postData.map((item, index) => (
            <div key={index} className="text-center">
              <Image
                src={item.imgSrc}
                alt="Featured work"
                width={400}
                height={400}
                className="rounded-2xl"
              />
              <h4 className="mt-4 text-white text-lg font-semibold">
                {item.heading}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
