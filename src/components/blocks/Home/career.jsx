"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Award,
  Briefcase,
  Edit3,
  Eye,
  Gift,
  Share2,
  MessageSquare,
  PenTool,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import { BackgroundBeams } from "@/components/ui/background-beams";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export default function CareerLanding() {
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef(null);

  const handleApplyClick = () => {
    setShowForm(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const containerStagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const zoomIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const responsibilityCardHover = {
    scale: 1.02,
    y: -5,
    boxShadow: "0 12px 25px rgba(59, 130, 246, 0.15)",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  };

  const perksData = [
    {
      icon: Globe,
      title: "Global Networking",
      desc: "Become part of a vibrant international network of students, architects, and representatives. Share ideas and build lasting relationships.",
    },
    {
      icon: Award,
      title: "Certification & Recognition",
      desc: "Receive an official certificate upon successful completion. Adds credibility to your portfolio and LinkedIn profile.",
    },
    {
      icon: Briefcase,
      title: "Boost Your Resume",
      desc: "Showcase leadership, event management, and digital promotion skills — backed by real-world experience.",
    },
    {
      icon: Edit3,
      title: "Get Published",
      desc: "Publish your architecture blogs, reels, and design insights on DiscoverArch platforms with full credits to you.",
    },
    {
      icon: Eye,
      title: "Be Featured",
      desc: "Your name and profile will be proudly featured on the DiscoverArch website. Let the world know you’re part of the movement.",
    },
    {
      icon: Gift,
      title: "Rewards & Incentives",
      desc: "Earn performance-based incentives of up to ₹15,000 for actively promoting DiscoverArch and driving engagement.",
    },
  ];

  return (
    <div className="w-full bg-gray-50 text-slate-800 font-sans overflow-x-hidden">
      <div className="relative h-[100vh] w-full flex flex-col items-center justify-center antialiased overflow-hidden">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerStagger}
            className="flex flex-col items-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight mb-6 text-slate-900 drop-shadow-sm"
            >
              Join the Forefront: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">
                DiscoverArch
              </span>{" "}
              Representative
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-slate-600 mb-9 max-w-2xl mt-4"
              variants={fadeInUp}
            >
              Elevate your design journey. Lead, connect, and gain invaluable
              experience shaping the future with DiscoverArch on your campus.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <HoverBorderGradient
                containerClassName="rounded-full"
                as="button"
                gradientColors={["#3b82f6", "#1e40af"]}
                className="bg-gradient-to-br from-white to-gray-100 text-slate-900 flex items-center space-x-2.5 px-7 py-3.5 sm:px-8 sm:py-4 text-base sm:text-lg font-medium shadow-md hover:shadow-lg transition-shadow duration-300"
                onClick={handleApplyClick}
              >
                <span>Apply Now</span>
                <ArrowRight className="inline-block h-5 w-5" />
              </HoverBorderGradient>
            </motion.div>
          </motion.div>
        </div>
        <BackgroundBeams className="z-0 opacity-80" color="#2563eb" />
      </div>

      <main className="relative z-10 py-20 md:py-28 px-6 sm:px-10 bg-white">
        <div className="container mx-auto space-y-24 md:space-y-32">
          <motion.section
            className="text-center max-w-3xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerStagger}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-900 inline-block"
            >
              About the Program
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-slate-600 leading-relaxed"
            >
              We are excited to invite passionate students from around the world
              to join the discoverArch Student Representative Program. This
              initiative offers a unique opportunity to develop your skills and
              make a positive impact within the architecture and design
              community.
            </motion.p>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerStagger}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-900">
              Why Join Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {perksData.map(({ icon: Icon, title, desc }, i) => (
                <HoverBorderGradient
                  key={title}
                  containerClassName="rounded-xl h-full"
                  as="div"
                  gradientColors={["#3b82f6", "#1e40af"]}
                  className="bg-white p-0 overflow-hidden h-full"
                  duration={0.8}
                >
                  <motion.div
                    variants={
                      i % 3 === 0
                        ? fadeInLeft
                        : i % 3 === 1
                        ? fadeInUp
                        : fadeInRight
                    }
                    className="h-full p-6 sm:p-8 bg-white rounded-[inherit] bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-50/30 via-white to-white flex flex-col"
                  >
                    <div className="mb-5 inline-flex items-center justify-center p-3.5 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 text-blue-700 shadow-sm self-start">
                      <Icon className="w-6 sm:w-7 h-6 sm:h-7" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold mb-3 text-slate-800">
                      {title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base flex-grow">
                      {desc}
                    </p>
                  </motion.div>
                </HoverBorderGradient>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerStagger}
            className="py-16 md:py-20 rounded-2xl bg-gradient-to-b from-gray-50 via-gray-50 to-gray-100 px-6 sm:px-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12 text-center text-slate-900">
              Your Role as an Ambassador
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 items-start max-w-6xl mx-auto">
              {[
                {
                  icon: Share2,
                  title: "Promote & Share",
                  desc: "Promote discoverArch competitions, and initiatives on campus and social media",
                },
                {
                  icon: MessageSquare,
                  title: "Engage & Connect",
                  desc: "Encouraging participation from your peers and college community",
                },
                {
                  icon: PenTool,
                  title: "Feedback & Insights",
                  desc: "Sharing feedback and insights from your college community",
                },
              ].map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  variants={zoomIn}
                  className="flex flex-col items-center text-center p-6 rounded-lg bg-white shadow-md border border-blue-200/50 hover:border-blue-300 transition-colors duration-300 h-full"
                  whileHover={responsibilityCardHover}
                >
                  <div className="p-4 mb-5 rounded-full bg-blue-100 text-blue-800">
                    <Icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold mb-3 text-slate-700">
                    {title}
                  </h3>
                  <p className="text-slate-500 text-sm sm:text-base leading-relaxed flex-grow">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerStagger}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold mb-8 md:mb-10 text-center text-slate-900"
            >
              Who Can Apply?
            </motion.h2>
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-lg p-6 sm:p-8 border border-gray-200 shadow-sm"
            >
              <ul className="space-y-4 text-base sm:text-lg text-slate-700">
                {[
                  "Undergraduate students currently enrolled in architecture or design programs.",
                  "Individuals with leadership qualities, communication skills, and a passion for community building.",
                  "Students who are enthusiastic about architecture, active on social media, and eager to take initiative.",
                ].map((text, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start"
                    whileHover={{ x: 4, color: "#1d4ed8" }} // blue-800
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <CheckCircle className="w-5 sm:w-6 h-5 mr-3 mt-1 text-blue-600 flex-shrink-0" />
                    <span>{text}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.section>
        </div>

        {showForm && (
          <motion.section
            ref={formRef}
            className="pt-20 md:pt-24"
            aria-labelledby="application-form-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2
              id="application-form-heading"
              className="text-3xl md:text-4xl font-bold mb-10 md:mb-12 text-center text-slate-900"
            >
              Apply to Become an Ambassador
            </h2>

            <div className="bg-white p-2 sm:p-3 md:p-4 max-w-4xl mx-auto overflow-hidden flex justify-center">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSfZBm44DWyy9P1_yKNrlugk-fgbDl1J0YjfeIY7rP8yTczF0g/viewform?embedded=true"
                className="w-full max-w-full sm:max-w-[650px] h-[80vh] min-h-[650px] rounded-lg"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                title="DiscoverArch College Representative Application Form"
              >
                Loading Application Form…
              </iframe>
            </div>
          </motion.section>
        )}
      </main>
    </div>
  );
}
