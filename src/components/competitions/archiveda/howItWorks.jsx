"use client";
import {
  FaPen,
  FaPaperPlane,
  FaGavel,
  FaTrophy,
  FaPager,
  FaUpload,
} from "react-icons/fa";

export default function HowItWorks() {
  const steps = [
    {
      id: "register",
      title: "Register",
      description: "Fill in the details to register for the competition.",
      icon: <FaPager className="text-5xl text-blue-600" />,
    },
    {
      id: "design",
      title: "Start Designing",
      description:
        "Start working on your design proposal based on the competition brief.",
      icon: <FaPen className="text-5xl text-blue-600" />,
    },
    {
      id: "submit",
      title: "Submit your Design",
      description: "Submit your design proposal before the deadline.",
      icon: <FaUpload className="text-5xl text-blue-600" />,
    },
    {
      id: "jury",
      title: "Jury Evaluation",
      description:
        "Your submission will be reviewed and evaluated by the jury.",
      icon: <FaGavel className="text-5xl text-blue-600" />,
    },
    {
      id: "awards",
      title: "Awards",
      description: "Receive prize money and certificates if you win.",
      icon: <FaTrophy className="text-5xl text-blue-600" />,
    },
  ];

  return (
    <div className="w-full  pb-16 px-8 mx-auto max-w-screen-xl overflow-hidden">
      {/* Heading */}
      <h2 className="text-2xl uppercase font-bold text-center text-black mb-12">
        How It Works?
      </h2>

      {/* Steps */}
      <div className="flex flex-wrap justify-center gap-16 md:flex-nowrap">
        {steps.map((step) => (
          <div
            key={step.id}
            className="flex flex-col items-center text-center space-y-4 md:w-1/5"
          >
            {/* Icon */}
            <div className="text-blue-600">{step.icon}</div>

            {/* Title */}
            <h3 className="text-lg font-medium text-gray-800">{step.title}</h3>

            {/* Description */}
            <p className="text-gray-600 text-sm">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
