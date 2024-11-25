"use client";
import React, { useState } from "react";
import Image from "next/image";
import { AuroraBackground } from "@/components/ui/aurora-background";

const postData = [
  {
    heading: "FIRST PRIZE WINNER",
    imgSrc: "/assets/competitions/architopia/winner/W1.png",
    description: "First prize winning project in Architopia 2024.",
    studentName: "Lakshmi Swetha",
    college: "Thiagarajar College of Engineering, Tamil Nadu",
  },
  {
    heading: "SECOND PRIZE WINNER",
    imgSrc: "/assets/competitions/architopia/winner/W2.png",
    description: "Second prize winning project in Architopia 2024.",
    studentName: "Siddharaj Nakile, Vedant Kanoje, Aditya Gupta, Ritu Gautam",
    college: "School of Planning and Architecture, Bhopal",
  },
  {
    heading: "THIRD PRIZE WINNER",
    imgSrc: "/assets/competitions/architopia/winner/W3.png",
    description: "Third prize winning project in Architopia 2024.",
    studentName: "Ayesha Samra",
    college: "Manipal Academy of Higher Education, Dubai Campus",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S1.png",
    description: "Special mention project 1 in Architopia 2024.",
    studentName:
      "Amlan Priyadarshan, Yuvraj Mahant Mhashakhetri, Smrutishikha Mahapatra",
    college: "National Institute of Technology, Rourkela",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S2.png",
    description: "Special mention project 2 in Architopia 2024.",
    studentName: "Medhavi Thakur",
    college: "National Institute of Technology, Rourkela",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S3.png",
    description: "Special mention project 3 in Architopia 2024.",
    studentName: "Gazal Gupta, S. Harshini Reddy, Faizan Bagalkot",
    college: "RV College of Architecture, Karnataka",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S4.png",
    description: "Special mention project 4 in Architopia 2024.",
    studentName:
      "Hannah Stuthika, Sattala Meghana, Saakshi Buub, Pabathy Rajkumari",
    college: "CSI Institution of Technology",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S5.png",
    description: "Special mention project 5 in Architopia 2024.",
    studentName: "Yathiksha M, Shrreya Siddhi",
    college: "BMS College of Architecture, Karnataka",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S6.png",
    description: "Special mention project 6 in Architopia 2024.",
    studentName: "Shruti Gopalan, Snehith Poojary",
    college: "RV College of Architecture, Karnataka",
  },
];

export default function ArchitopiaFeatured() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (item) => {
    setSelectedImage(item);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleClickOutside = (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal();
    }
  };

  return (
    <AuroraBackground>
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center relative z-10 mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              FEATURED WORKS
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-opacity-80">
              ARCHITOPIA
            </h2>
          </div>

          {/* Grid Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {postData.map((item, index) => (
              <div
                key={index}
                className="relative text-center group cursor-pointer"
                onClick={() => openModal(item)}
              >
                <Image
                  src={item.imgSrc}
                  alt={item.heading}
                  width={400}
                  height={400}
                  className="rounded-xl object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-60 rounded-xl flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-white text-lg font-semibold">
                    {item.heading}
                  </h3>
                  <p className="text-white text-sm mt-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal section */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 modal-overlay"
            onClick={handleClickOutside}
          >
            <div className="relative bg-white rounded-lg p-6 sm:p-8 w-11/12 max-w-lg mx-auto shadow-lg">
              <button
                className="absolute top-3 right-4 text-black text-2xl font-bold hover:text-gray-700"
                onClick={closeModal}
              >
                &times;
              </button>
              <div className="text-center">
                <Image
                  src={selectedImage.imgSrc}
                  alt={selectedImage.heading}
                  width={600}
                  height={600}
                  className="rounded-lg object-cover mx-auto max-w-full"
                />
                <h3 className="mt-4 text-xl sm:text-xl font-bold text-gray-900">
                  {selectedImage.heading}
                </h3>
                <p className="mt-2 text-gray-700 text-sm sm:text-base">
                  {selectedImage.description}
                </p>
                <p className="mt-2 text-gray-500 text-sm">
                  <strong>Student Name:</strong> {selectedImage.studentName}
                </p>
                <p className="mt-2 text-gray-500 text-sm">
                  <strong>College:</strong> {selectedImage.college}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </AuroraBackground>
  );
}
