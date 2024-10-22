"use client";
import React, { useState } from "react";
import Image from "next/image";

const postData = [
  {
    heading: "FIRST PRIZE WINNER",
    imgSrc: "/assets/competitions/architopia/winner/W1.png",
    description: "First prize winning project in Architopia 2024.",
    studentName: "John Doe",
    college: "Lovely Professional University",
  },
  {
    heading: "SECOND PRIZE WINNER",
    imgSrc: "/assets/competitions/architopia/winner/W2.png",
    description: "Second prize winning project in Architopia 2024.",
    studentName: "Jane Smith",
    college: "School of Architecture, XYZ University",
  },
  {
    heading: "THIRD PRIZE WINNER",
    imgSrc: "/assets/competitions/architopia/winner/W3.png",
    description: "Third prize winning project in Architopia 2024.",
    studentName: "Emily Johnson",
    college: "ABC Institute of Technology",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S1.png",
    description: "Special mention project 1 in Architopia 2024.",
    studentName: "Michael Brown",
    college: "DEF School of Design",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S2.png",
    description: "Special mention project 2 in Architopia 2024.",
    studentName: "Sarah Wilson",
    college: "GHI College of Architecture",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S3.png",
    description: "Special mention project 3 in Architopia 2024.",
    studentName: "David Martinez",
    college: "JKL University",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S4.png",
    description: "Special mention project 4 in Architopia 2024.",
    studentName: "Sophia Rodriguez",
    college: "MNO Academy of Arts",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S5.png",
    description: "Special mention project 5 in Architopia 2024.",
    studentName: "Liam Taylor",
    college: "PQR University of Design",
  },
  {
    heading: "SPECIAL MENTIONS",
    imgSrc: "/assets/competitions/architopia/winner/S6.png",
    description: "Special mention project 6 in Architopia 2024.",
    studentName: "Olivia Lee",
    college: "STU School of Fine Arts",
  },
];

export default function ArchitopiaFeatured() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Function to open the modal
  const openModal = (item) => {
    setSelectedImage(item);
  };

  // Function to close the modal
  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleClickOutside = (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal();
    }
  };

  return (
    <div className="bg-dark-blue confetti-image">
      <div className="mx-auto max-w-7xl sm:py-4 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-20">
            FEATURED WORKS
          </h1>
          <h2 className="text-2xl sm:text-4xl font-bold text-white text-opacity-80 my-2">
            ARCHITOPIA
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-16">
          {postData.map((item, index) => (
            <div
              key={index}
              className="relative text-center group cursor-pointer flex justify-center"
              onClick={() => openModal(item)}
            >
              <Image
                src={item.imgSrc}
                alt={item.heading}
                width={400}
                height={400}
                className="rounded-2xl object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-60 rounded-2xl flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
          <div className="relative bg-white rounded-lg p-8 max-w-lg mx-auto">
            <button
              className="absolute top-2 right-2 text-black text-2xl font-bold"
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
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                {selectedImage.heading}
              </h3>
              <p className="mt-2 text-gray-700">{selectedImage.description}</p>
              <p className="mt-2 text-gray-500">
                <strong>Student Name:</strong> {selectedImage.studentName}
              </p>
              <p className="mt-2 text-gray-500">
                <strong>College:</strong> {selectedImage.college}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Additional Styles for mobile centering */}
      <style jsx>{`
        .modal-overlay {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 640px) {
          .modal-overlay > div {
            max-width: 90vw;
            width: auto;
          }
          .modal-overlay img {
            max-width: 80vw;
            height: auto;
          }
          .grid-cols-1 {
            justify-items: center;
          }
        }
      `}</style>
    </div>
  );
}
