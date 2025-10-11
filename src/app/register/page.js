"use client";

import React, { useState, useEffect } from "react";
import RegistrationForm from "@/components/register";
import TimerContainer from "@/components/ui/timercontainer";
import Loader from "@/components/blocks/Global/loader";

const CountdownDisplay = ({ timeLeft }) => (
  <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white p-6 text-center">
    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
      Student Project Awards 2025
    </h1>
    <h2 className="text-lg md:text-2xl font-semibold mb-6">
      Registration will start in
    </h2>
    <TimerContainer
      days={timeLeft.days}
      hours={timeLeft.hours}
      minutes={timeLeft.minutes}
      seconds={timeLeft.seconds}
    />
  </div>
);

export default function RegisterPage() {
  const [timeLeft, setTimeLeft] = useState(undefined);

  useEffect(() => {
    const registrationStartDate = new Date("2025-10-12T15:00:00+05:30"); // 3 PM IST

    const calculateTimeLeft = () => {
      const difference = +registrationStartDate - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor(difference / 1000) % 60,
        });
      } else {
        setTimeLeft(null); // Indicates countdown is over
      }
    };

    // Set initial time and then update every second
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  // Show a loader on initial render to prevent hydration mismatch
  if (typeof timeLeft === "undefined") {
    return <Loader />;
  }

  // If there's time left, show the countdown
  if (timeLeft) {
    return <CountdownDisplay timeLeft={timeLeft} />;
  }

  // Otherwise, show the registration form
  return <RegistrationForm />;
}