"use client";
import React, { useState } from "react";
import Image from "next/image";

const postData = [
  {
    heading: "FIRST PRIZE WINNER",
    imgSrc: [
      "/assets/competitions/archiveda/winner/w1.png",
      "/assets/competitions/archiveda/winner/w1-2.png",
      "/assets/competitions/archiveda/winner/w1-3.png",
    ],
    description: "First prize winning project in ArchiVeda 2024.",
    studentName: "Diksha Sharma, Hriday Sharma",
    college: "SMEF's BRICK School OF Architecture",
  },
  {
    heading: "SECOND PRIZE WINNER",
    imgSrc: [
      "/assets/competitions/archiveda/winner/w2.png",
      "/assets/competitions/archiveda/winner/w2-2.png",
      "/assets/competitions/archiveda/winner/w2-3.png",
      "/assets/competitions/archiveda/winner/w2-4.png",
    ],
    description: "Second prize winning project in ArchiVeda 2024.",
    studentName: "Jeslin Jossy",
    college: "Lovely Professional University, Punjab",
  },
  {
    heading: "THIRD PRIZE WINNER",
    imgSrc: [
      "/assets/competitions/archiveda/winner/w3.png",
      "/assets/competitions/archiveda/winner/w3-2.png",
      "/assets/competitions/archiveda/winner/w3-3.png",
    ],
    description: "Third prize winning project in ArchiVeda 2024.",
    studentName: "Kiruthika N",
    college: "School of Planning and Architecture, New Delhi",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s1.png",
      "/assets/competitions/archiveda/winner/s1-2.png",
      "/assets/competitions/archiveda/winner/s1-3.png",
      "/assets/competitions/archiveda/winner/s1-4.png",
    ],
    description: "Special mention project 1 in ArchiVeda 2024.",
    studentName: "Aditya Gupta, Pallavi Dhandekar, Kanan Kori, Shreya Singh",
    college: "School of Planning and Architecture, Bhopal",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s2.png",
      "/assets/competitions/archiveda/winner/s2-2.png",
      "/assets/competitions/archiveda/winner/s2-3.png",
      "/assets/competitions/archiveda/winner/s2-4.png",
    ],
    description: "Special mention project 2 in ArchiVeda 2024.",
    studentName: "Sushen Goutham, Nandini challa",
    college: "Lovely Professional University, Punjab",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s3.png",
      "/assets/competitions/archiveda/winner/s3-2.png",
      "/assets/competitions/archiveda/winner/s3-3.png",
      "/assets/competitions/archiveda/winner/s3-4.png",
    ],
    description: "Special mention project 3 in ArchiVeda 2024.",
    studentName: "Ayesha Samra",
    college: (
      <>
        School of Planning and Architecture, Bhopal
        <br />
        School of Architecture D.Y.P.C.E.T
      </>
    ),
  },

  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s4.png",
      "/assets/competitions/archiveda/winner/s4-2.png",
      "/assets/competitions/archiveda/winner/s4-3.png",
    ],
    description: "Special mention project 4 in ArchiVeda 2024.",
    studentName: "Apurv Mirgule, Siddhartha Paul",
    college: "IIEST, Shibpur",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s5.png",
      "/assets/competitions/archiveda/winner/s5-2.png",
      "/assets/competitions/archiveda/winner/s5-3.png",
      "/assets/competitions/archiveda/winner/s5-4.png",
    ],
    description: "Special mention project 5 in ArchiVeda 2024.",
    studentName: "Aayush chouhan, Andria joshy",
    college: "Lovely Professional University, Punjab",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s6.png",
      "/assets/competitions/archiveda/winner/s6-2.png",
      "/assets/competitions/archiveda/winner/s6-3.png",
      "/assets/competitions/archiveda/winner/s6-4.png",
    ],
    description: "Special mention project 6 in ArchiVeda 2024.",
    studentName: "Dhruv Gupta, Gourab Das",
    college: "School of Planning and Architecture, Bhopal",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s7.png",
      "/assets/competitions/archiveda/winner/s7-2.png",
      "/assets/competitions/archiveda/winner/s7-3.png",
    ],
    description: "Special mention project 7 in ArchiVeda 2024.",
    studentName:
      "Onkar Kathare, Nipun Kosare, Prathamesh Chaure, Siddhi Bhagat",
    college: "S. B. Patil College of Architecture and Design",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s8.png",
      "/assets/competitions/archiveda/winner/s8-2.png",
      "/assets/competitions/archiveda/winner/s8-3.png",
      "/assets/competitions/archiveda/winner/s8-4.png",
    ],
    description: "Special mention project 8 in ArchiVeda 2024.",
    studentName: "Shivam Kashyap, Utkarsh Patel, MD Obaidullah",
    college: "School of Planning and Architecture, Bhopal",
  },
  {
    heading: "SPECIAL MENTION",
    imgSrc: [
      "/assets/competitions/archiveda/winner/s9.png",
      "/assets/competitions/archiveda/winner/s9-2.png",
      "/assets/competitions/archiveda/winner/s9-3.png",
    ],
    description: "Special mention project 9 in ArchiVeda 2024.",
    studentName: "Pearl Gupta, Ritish Bhowmik",
    college: "School of Planning and Architecture, Bhopal",
  },
];

export default function ArchivedaFeatured() {
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openModal = (item) => {
    setSelectedEntry(item);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedEntry(null);
  };

  const handleClickOutside = (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal();
    }
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? selectedEntry.imgSrc.length - 1 : prevIndex - 1
    );
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === selectedEntry.imgSrc.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="bg-blue-900 bg-opacity-70">
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center relative z-10 mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              FEATURED WORKS
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-opacity-80">
              ARCHIVEDA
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
                  src={item.imgSrc[0]}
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
        {selectedEntry && (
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
              <div className="relative text-center">
                {/* Image Display */}
                <div className="relative w-full flex justify-center">
                  <Image
                    src={selectedEntry.imgSrc[currentImageIndex]}
                    alt={selectedEntry.heading}
                    width={600}
                    height={600}
                    className="rounded-lg object-contain"
                  />

                  {/* Previous & Next Image Buttons */}
                  {selectedEntry.imgSrc.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-20 text-white text-2xl px-3 py-2 rounded-full hover:bg-opacity-50 transition"
                      >
                        ❮
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-20 text-white text-2xl px-3 py-2 rounded-full hover:bg-opacity-50 transition"
                      >
                        ❯
                      </button>
                    </>
                  )}
                </div>

                {/* Modal Details */}
                <h3 className="mt-4 text-xl sm:text-xl font-bold text-gray-900">
                  {selectedEntry.heading}
                </h3>
                <p className="mt-2 text-gray-700 text-sm sm:text-base">
                  {selectedEntry.description}
                </p>
                <p className="mt-2 text-gray-500 text-sm">
                  <strong>Student Name:</strong> {selectedEntry.studentName}
                </p>
                <p className="mt-2 text-gray-500 text-sm">
                  <strong>College:</strong> {selectedEntry.college}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
