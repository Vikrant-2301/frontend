"use client";

import React, { useState, useEffect } from "react";
import RegistrationForm from "@/components/register";
import Loader from "@/components/blocks/Global/loader";
import { fetchSystemSettings } from "@/hooks/api";

// 1. Helper to format numbers (e.g., 5 -> "05")
const formatTime = (time) => {
  if (typeof time !== 'number' || isNaN(time)) return "00";
  return time < 10 ? `0${time}` : time;
};

export default function RegisterPage() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // 2. State for the live countdown
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // 3. Target Date
  const targetDate = new Date("2026-02-22T00:00:00+05:30");

  useEffect(() => {
    const checkSettings = async () => {
      try {
        const settings = await fetchSystemSettings();
        setRegisterOpen(settings.registrationOpen);
      } catch (error) {
        console.error("Failed to fetch settings", error);
      } finally {
        setLoading(false);
      }
    };
    checkSettings();
  }, []);

  // 4. Live Timer Logic (Updates every second)
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate - new Date();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loading) return <Loader />;

  // 5. The "Open" State
  if (registerOpen) {
    return <RegistrationForm />;
  }

  // 6. The "Closed" State (Modern Design)
  return (
    <div className="relative min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white overflow-hidden selection:bg-emerald-500/30">
      
      {/* Background Grid & Spotlights */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-emerald-500 opacity-20 blur-[100px]"></div>
      
      <div className="relative z-10 flex flex-col items-center space-y-12 px-4">
        
        {/* Main Title Block */}
        <div className="text-center space-y-2">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">
            ARCHITOPIA 2.0
          </h1>
          <div className="h-1 w-24 bg-emerald-500 mx-auto rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
        </div>

        {/* Cinematic Countdown - Integrated cleanly */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-baseline gap-2 md:gap-4 font-mono text-zinc-300">
            {/* Days */}
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-5xl font-bold tabular-nums tracking-tight">
                {formatTime(timeLeft.days)}
              </span>
              <span className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-widest mt-1">Days</span>
            </div>
            
            <span className="text-2xl md:text-4xl text-zinc-700 animate-pulse">:</span>

            {/* Hours */}
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-5xl font-bold tabular-nums tracking-tight">
                {formatTime(timeLeft.hours)}
              </span>
              <span className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-widest mt-1">Hours</span>
            </div>

            <span className="text-2xl md:text-4xl text-zinc-700 animate-pulse">:</span>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-5xl font-bold tabular-nums tracking-tight">
                {formatTime(timeLeft.minutes)}
              </span>
              <span className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-widest mt-1">Mins</span>
            </div>

            <span className="text-2xl md:text-4xl text-zinc-700 animate-pulse">:</span>

            {/* Seconds - Highlighted */}
            <div className="flex flex-col items-center group">
              <span className="text-3xl md:text-5xl font-bold tabular-nums tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                {formatTime(timeLeft.seconds)}
              </span>
              <span className="text-[10px] md:text-xs text-emerald-500 font-bold uppercase tracking-widest mt-1">Secs</span>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center space-y-1">
          <p className="text-zinc-500 font-medium">
            Registration Begins 22nd Feb
          </p>
          <p className="text-zinc-700 text-sm">
            12:00 AM IST
          </p>
        </div>

      </div>
    </div>
  );
}