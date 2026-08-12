"use client";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import { BookOpen } from "lucide-react";

const PageOne = () => {
  const router = useRouter();

  // Registration start date
  const registrationStartDate = new Date("2025-03-11T19:00:00");
  const currentDate = new Date();

  const handleWinners = () => {
    router.push("/featured/socialhub");
  };

  // const handleRegister = () => {
  //   if (currentDate < registrationStartDate) {
  //     router.push("/competitions/countdown"); // Redirect to countdown page before registration starts
  //   } else {
  //     router.push("/register"); // Redirect to register page after timer is over
  //   }
  // };

  // Function to trigger PDF download
  const handleDownloadBrief = () => {
    const pdfUrl = "/assets/competitions/socialhub/Brief.pdf";
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Brief-the-social-hub.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* SEO Improvements */}
      <Head>
        <title>The Social Hub - Reimagining Community Spaces</title>
        <meta
          name="description"
          content="Join 'The Social Hub' competition and design inclusive community spaces. Participate and showcase your architectural vision!"
        />
        <meta
          name="keywords"
          content="architecture competition, social spaces, community design, student competition"
        />
        <meta name="author" content="DiscoverArch" />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.discoverarch.org/competitions/socialhub"
        />
      </Head>

      <div className="overflow-hidden bg-[#faf9f0]">
        <div className="w-full max-w-6xl mx-auto pt-10 md:pt-44 flex flex-col gap-10 px-5">
          <div className="flex flex-col lg:flex-row lg:gap-1 md:flex-col gap-5">
            <div className="flex flex-col max-w-xl z-10 translate-y-20 md:translate-y-0">
              <h1 className="text-[#0F1F40] font-bold text-4xl md:text-5xl leading-tight max-w-md md:max-w-lg mb-5 font-inter">
                The Social Hub: Reimagining Community Spaces
              </h1>
              <p className="text-[#335f8b] text-[16px] md:text-[18px] leading-[28px] md:leading-[32px] mb-5 font-inter md:pr-6">
                <span className="font-bold">The Social Hub </span>is more than
                just a competition; it is your platform to shape inclusive and
                dynamic community spaces. This challenge invites architecture
                students to design socio-cultural environments that foster
                interaction, cultural exchange, and growth. Reimagine spaces
                where people connect, learn, and share experiences, whether
                through education, heritage, spirituality, or public engagement.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleWinners}
                  className="inline-flex items-center justify-center h-12 px-6 font-semibold tracking-wide text-white bg-green-600 transition duration-200 shadow-md rounded-full hover:bg-green-500 focus:outline-none"
                >
                  View Winners
                </button>

                {/* Published Book CTA */}
                <Link
                  href="/competitions/socialhub/book"
                  className="inline-flex items-center gap-2 h-12 px-6 font-semibold tracking-wide text-amber-900 bg-amber-100 border border-amber-300 transition duration-200 shadow-md rounded-full hover:bg-amber-200 focus:outline-none"
                >
                  <BookOpen className="w-4 h-4" />
                  Published Book
                </Link>

                {/* Updated PDF Download Button for Next.js */}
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
                className="w-full lg:translate-x-10 lg:-translate-y-20 scale-110 lg:scale-100 translate-x-10"
                src="/assets/competitions/socialhub/1.svg"
                alt="Social Hub Illustration"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageOne;
