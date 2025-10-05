"use client";

// TimerContainer and hooks are no longer needed.
// import React, { useState, useEffect } from "react";
// import TimerContainer from "@/components/ui/timercontainer";

const ComingSoonDisplay = () => {
  // All the countdown logic (useState, useEffect) is removed.

  return (
    <div className="flex flex-col items-center text-center text-white p-6 gap-2">
      {/* Title: Replaced the SVG image */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-4 text-shadow-md">
        Student Project Awards 2025
      </h1>

      {/* Text: Updated for a "Coming Soon" message */}
      <h2 className="text-lg md:text-2xl font-light text-white/80">
        Launching
      </h2>

      {/* Replaced the timer with the word "Soon" */}
      <p className="text-5xl md:text-7xl font-bold text-white/90 mt-2 tracking-widest uppercase">
        Soon
      </p>
    </div>
  );
};

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
      {/* Using the simplified component */}
      <ComingSoonDisplay />
    </div>
  );
};

export default Page;
// "use client"; // Client-side rendering

// import React, { useState, useEffect } from "react";
// import TimerContainer from "@/components/ui/timercontainer";

// const CountdownTimer = () => {
//   const [timeLeft, setTimeLeft] = useState(null); // Initially null to avoid hydration mismatch

//   useEffect(() => {
//     const calculateTimeLeft = () => {
//       const targetDate = new Date("2025-10-12T19:00:00"); // 7 PM IST
//       const currentDate = new Date();
//       const difference = targetDate.getTime() - currentDate.getTime();

//       if (difference > 0) {
//         return {
//           days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//           hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//           minutes: Math.floor((difference / 1000 / 60) % 60),
//           seconds: Math.floor((difference / 1000) % 60),
//         };
//       } else {
//         return null;
//       }
//     };

//     setTimeLeft(calculateTimeLeft()); // Set the state after mounting

//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   if (timeLeft === null) return null; // Prevent mismatch during hydration

//   return (
//     <div className="flex flex-col items-center text-center text-white p-6 gap-2">
//       {/* Image */}
//       <img
//         src="/assets/competitions/socialhub/comp.svg"
//         alt="Registration"
//         className="w-60 md:w-80 lg:w-96 object-contain mb-2"
//       />

//       {/* Text */}
//       <h2 className="text-lg md:text-2xl font-semibold">
//         Registration will start in
//       </h2>

//       {/* Timer */}
//       {timeLeft ? (
//         <TimerContainer
//           days={timeLeft.days}
//           hours={timeLeft.hours}
//           minutes={timeLeft.minutes}
//           seconds={timeLeft.seconds}
//         />
//       ) : (
//         <p className="text-lg font-semibold">Registration has started!</p>
//       )}
//     </div>
//   );
// };

// const Page = () => {
//   return (
//     <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
//       <CountdownTimer />
//     </div>
//   );
// };

// export default Page;
