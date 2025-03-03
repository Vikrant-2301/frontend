"use client";
import { FaPen, FaPager, FaUpload, FaGavel, FaTrophy } from "react-icons/fa";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      id: "register",
      title: "Register",
      description: "Fill in the details to register for the competition.",
      icon: <FaPager />,
    },
    {
      id: "design",
      title: "Start Designing",
      description:
        "Start working on your design proposal based on the competition brief.",
      icon: <FaPen />,
    },
    {
      id: "submit",
      title: "Submit your Design",
      description: "Submit your design proposal before the deadline.",
      icon: <FaUpload />,
    },
    {
      id: "jury",
      title: "Jury Evaluation",
      description:
        "Your submission will be reviewed and evaluated by the jury.",
      icon: <FaGavel />,
    },
    {
      id: "awards",
      title: "Awards",
      description: "Receive prize money and certificates if you win.",
      icon: <FaTrophy />,
    },
  ];

  return (
    <div className="w-full pb-16 px-6 mx-auto max-w-screen-xl overflow-hidden">
      {/* Heading with Fade-in Animation */}
      <motion.h2
        className="text-3xl md:text-4xl uppercase font-bold text-center text-gray-900 mb-12 tracking-wide"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        How It Works?
      </motion.h2>

      {/* Steps Section */}
      <div className="flex flex-wrap justify-center gap-10 md:flex-nowrap">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex flex-col items-center text-center space-y-4 md:w-1/5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
          >
            {/* Icon with Hover Effect */}
            <motion.div
              className="text-blue-800 text-5xl p-4 bg-gradient-to-br from-blue-100/50 to-blue-300/30 rounded-full shadow-md backdrop-blur-md"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              {step.icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-800 tracking-wide">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
