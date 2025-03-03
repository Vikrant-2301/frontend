import React from "react";

const NumberBox = ({ num, unit, flip }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 md:w-24 md:h-24 text-white text-4xl md:text-5xl font-bold flex items-center justify-center rounded-lg shadow-lg overflow-hidden">
        {/* Flip animation */}
        <div
          className={`absolute inset-0 w-full h-full bg-gray-700 ${
            flip ? "animate-flip" : ""
          } rounded-lg`}
        />

        <span className="relative z-10">{num}</span>
      </div>
      <span className="text-gray-300 text-sm md:text-base mt-2">{unit}</span>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes flip {
          0% {
            transform: rotateX(0deg);
          }
          50% {
            transform: rotateX(-90deg);
          }
          100% {
            transform: rotateX(0deg);
          }
        }
        .animate-flip {
          animation: flip 0.6s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default NumberBox;
