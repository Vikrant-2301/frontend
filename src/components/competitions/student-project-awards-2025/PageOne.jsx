"use client";
import { useRouter } from "next/navigation";
import Head from "next/head";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaArrowRight, FaClock } from "react-icons/fa";

// --- NEW, INTEGRATED CTA COMPONENT ---
// This component decides whether to show the countdown or the actual buttons.
const CompetitionCTA = ({ targetDate, onRegister, onDownload }) => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const checkDate = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        setIsRegistrationOpen(true);
        setTimeLeft(null);
        return true; // Stop the timer
      }
      setIsRegistrationOpen(false);
      setTimeLeft({
        hours: Math.floor(difference / (1000 * 60 * 60)), // Total hours left
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
      return false;
    };

    if (checkDate()) return; // Don't start interval if registration is already open

    const timer = setInterval(() => {
      if (checkDate()) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center mt-2 h-14">
      {" "}
      {/* Added h-14 to prevent layout shift */}
      <AnimatePresence mode="wait">
        {!isRegistrationOpen && timeLeft ? (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex items-center gap-4"
          >
            <div className="flex items-center gap-2 border-2 border-green-600 text-green-800 font-semibold px-5 py-3 rounded-full bg-green-500/10">
              <FaClock />
              <span>Opens in:</span>
              <span className="font-bold tracking-wider text-lg">
                {String(timeLeft.hours).padStart(2, "0")}:
                {String(timeLeft.minutes).padStart(2, "0")}:
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center font-semibold text-blue-900 transition-colors duration-200 hover:text-blue-950"
              aria-label="Download Brief"
            >
              Download Brief
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="buttons"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex items-center"
          >
            <button
              type="button"
              onClick={onRegister}
              className="inline-flex items-center justify-center h-12 px-6 mr-6 font-semibold tracking-wide text-white bg-green-600 transition duration-200 shadow-md rounded-full hover:bg-green-500 focus:outline-none"
            >
              Register Now
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center font-semibold text-blue-900 transition-colors duration-200 hover:text-blue-950"
              aria-label="Download Brief"
            >
              Download Brief
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- The rest of your components remain unchanged ---

const CountdownUnit = ({ value, unit }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { ease: "easeOut" } },
  };
  return (
    <motion.div variants={itemVariants} className="flex flex-col items-center">
      <div
        className="text-4xl sm:text-5xl font-bold tracking-tighter"
        style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.3)" }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <div className="text-xs uppercase tracking-wider text-blue-200/80 mt-1">
        {unit}
      </div>
    </motion.div>
  );
};

const CreativeCountdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft(null);
      }
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <div className="relative w-full bg-blue-950 text-white py-10 overflow-hidden rounded-3xl">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/assets/ui/confetti.svg')",
          backgroundSize: "1200px",
        }}
      ></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2
              className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide leading-tight"
              style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.3)" }}
            >
              Choose the <br />
              <span className="text-yellow-400">Winning Project.</span>
            </h2>
            <p className="mt-3 text-base text-blue-100/90 max-w-md">
              Public choice voting begins soon. Get ready to support the next
              generation of architects.
            </p>
            {timeLeft ? (
              <>
                <motion.div
                  className="flex items-center justify-start gap-4 sm:gap-6 mt-6"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                >
                  <CountdownUnit value={timeLeft.days} unit="days" />
                  <CountdownUnit value={timeLeft.hours} unit="hours" />
                  <CountdownUnit value={timeLeft.minutes} unit="minutes" />
                  <CountdownUnit value={timeLeft.seconds} unit="seconds" />
                </motion.div>
                <motion.div
                  className="inline-block mt-6"
                  whileHover={{
                    x: [-3, 3, -3, 3, 0],
                    transition: { duration: 0.4 },
                  }}
                >
                  <Button
                    disabled
                    className="cursor-not-allowed bg-white/10 text-white/50 border border-white/20"
                  >
                    Vote Now
                  </Button>
                </motion.div>
              </>
            ) : (
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-yellow-400 mb-3">
                  Voting is Live!
                </h3>
                <motion.div
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-block"
                >
                  <Button
                    size="lg"
                    onClick={() => router.push('/voting')}
                    className="group bg-yellow-400 text-black font-bold text-lg px-8 py-3 hover:bg-yellow-500 transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-yellow-400/40"
                  >
                    <span className="mr-2">Vote Now</span>
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </motion.div>
              </div>
            )}
          </motion.div>
          <motion.div
            className="flex items-center justify-center md:justify-end row-start-1 md:row-start-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            animate={{ y: [0, -10, 0] }}
            style={{
              transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <img
              src="/assets/ui/vote.svg"
              alt="Voting illustration"
              className="w-full max-w-[280px] md:max-w-[320px] drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const PageOne = () => {
  const router = useRouter();
  const registrationStartDate = new Date("2025-10-12T15:00:00+05:30"); // 3 PM IST
  const currentDate = new Date();

  const handleRegister = () => {
    if (currentDate < registrationStartDate)
      router.push("/competitions/countdown");
    else router.push("/register");
  };

  const handleDownloadBrief = () => {
    const link = document.createElement("a");
    link.href = "/assets/competitions/student-project-awards/Brief.pdf";
    link.download = "Brief-Student-project-awards-2025.pdf";
    document.body.appendChild(link);
    link.click();
  };

  const votingStartDate = "2026-03-08T00:00:00";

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

      <div className="overflow-hidden bg-[#eaffda]">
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

              {/* --- MODIFIED: The new CTA component is used here --- */}
              <CompetitionCTA
                targetDate={registrationStartDate}
                onRegister={handleRegister}
                onDownload={handleDownloadBrief}
              />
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

      <div className="py-16 bg-[#eaffda]">
        <div className="max-w-6xl mx-auto px-5">
          <CreativeCountdown targetDate={votingStartDate} />
        </div>
      </div>
    </>
  );
};

export default PageOne;
