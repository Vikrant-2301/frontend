"use client";
import { useRouter } from "next/navigation";
import Head from "next/head";
import React from "react";
import { Button } from "@/components/ui/button";

const PageOne = () => {
  const router = useRouter();

  const handleDownloadBrief = () => {
    const link = document.createElement("a");
    link.href = "/assets/competitions/student-project-awards/Brief.pdf";
    link.download = "Brief-Student-project-awards-2025.pdf";
    document.body.appendChild(link);
    link.click();
  };

  return (
    <>
      <Head>
        <title>Student Project Awards 2025 | DiscoverArch</title>
        <meta
          name="description"
          content="Join the Student Project Awards 2025 to showcase your architectural vision!"
        />
        <meta
          name="keywords"
          content="architecture competition, student awards, design competition"
        />
        <meta name="author" content="DiscoverArch" />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.discoverarch.org/competitions/student-project-awards-2025"
        />
      </Head>

      <div className="overflow-hidden bg-[#eaffda] pb-16">
        <div className="w-full max-w-6xl mx-auto pt-10 md:pt-44 flex flex-col gap-10 px-5">
          <div className="flex flex-col lg:flex-row lg:gap-1 md:flex-col gap-5">
            <div className="flex flex-col max-w-xl z-10 translate-y-20 md:translate-y-0">
              <h1 className="text-[#0F1F40] font-bold text-4xl md:text-5xl leading-tight max-w-md md:max-w-lg mb-5 font-inter">
                Student Project Awards 2025
              </h1>
              <p className="text-[#335f8b] text-[16px] md:text-[18px] leading-[28px] md:leading-[32px] mb-5 font-inter md:pr-6">
                <span className="font-bold">
                  The Student Project Awards 2025
                </span>{" "}
                celebrate the creativity, innovation, and vision of emerging
                architects. This competition is a platform for architecture
                students to showcase their academic design projects that address
                real-world challenges with originality, purpose, and impact. It
                recognizes projects that push the boundaries of design thinking,
                sustainability, and community relevance.
              </p>

              <div className="flex items-center mt-2 h-14">
                <button
                  type="button"
                  onClick={() => router.push("/featured/student-project-awards-2025")}
                  className="inline-flex items-center justify-center h-12 px-6 mr-6 font-semibold tracking-wide text-white bg-green-600 transition duration-200 shadow-md rounded-full hover:bg-green-500 focus:outline-none"
                >
                  View Winners
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBrief}
                  className="inline-flex items-center font-semibold text-blue-900 transition-colors duration-200 hover:text-blue-950"
                  aria-label="Download Brief"
                >
                  Download Brief
                  <svg
                    className="w-3 ml-2"
                    fill="currentColor"
                    viewBox="0 0 12 12"
                  >
                    <path d="M9.707 5.293l-5-5A1 1 0 0 0 3.293 1.707L7.586 6l-4.293 4.293a1 1 0 0 0 1.414 1.414l5-5a1 1 0 0 0-1.414-1.414z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="px-3 translate-y-[70px] md:translate-y-0">
              <img
                className="w-full lg:translate-x-10 lg:-translate-y-20 scale-110 lg:scale-100"
                src="/assets/competitions/student-project-awards/Student-project.svg"
                alt="Student Project Awards Illustration"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageOne;
