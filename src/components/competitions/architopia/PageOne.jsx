"use client";
import { useRouter } from "next/navigation";
import Head from "next/head";

const PageOne = () => {
  const router = useRouter();

  const handleWinners = () => {
    router.push("/featured/architopia");
  };

  // Function to trigger PDF download
  const handleDownloadBrief = () => {
    const pdfUrl = "/assets/competitions/architopia/Architopia Brief.pdf";
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Architopia Brief.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* SEO Improvements */}
      <Head>
        <title>ARCHITOPIA: An Architect Abode</title>
        <meta
          name="description"
          content="Participate in ARCHITOPIA and redefine the future of architectural excellence. Showcase your creativity and sustainable design skills."
        />
        <meta
          name="keywords"
          content="architecture competition, sustainable design, creative architecture, future homes"
        />
        <meta name="author" content="DiscoverArch" />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://discoverarch.org/competitions/architopia"
        />
      </Head>

      <div className="overflow-hidden bg-[#CCE6FF]">
        <div className="w-full max-w-6xl mx-auto pt-32 md:pt-44 flex flex-col gap-10 px-5">
          <div className="flex flex-col lg:flex-row lg:gap-1 md:flex-col gap-5">
            <div className="flex flex-col max-w-xl z-10 translate-y-20 md:translate-y-0">
              <h1 className="text-[#0F1F40] font-bold text-4xl md:text-5xl leading-tight max-w-md md:max-w-lg mb-5 font-inter">
                ARCHITOPIA: An Architect Abode
              </h1>
              <p className="text-[#335f8b] text-[16px] md:text-[18px] leading-[28px] md:leading-[32px] mb-5 font-inter md:pr-6">
                <span className="font-bold">ARCHITOPIA </span>is more than just
                a competition; it is your canvas for creativity, inviting
                architects and design enthusiasts worldwide to reimagine the art
                of dwelling. Immerse yourself in a world of architectural
                innovation and sustainable design as you redefine the concept of
                home. This is your opportunity to shape the future of
                architectural excellence.
              </p>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={handleWinners}
                  className="inline-flex items-center justify-center h-12 px-6 mr-6 font-semibold tracking-wide text-white bg-green-600 transition duration-200 shadow-md rounded-full hover:bg-green-500 focus:outline-none"
                >
                  View Winners
                </button>

                <button
                  type="button"
                  onClick={handleDownloadBrief}
                  className="inline-flex items-center font-semibold text-blue-500 transition-colors duration-200 hover:text-blue-700"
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
                src="/assets/competitions/architopia/dream_home.svg"
                alt="Dream Home"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageOne;
