"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaHome, FaRedo, FaGamepad, FaLayerGroup } from "react-icons/fa";
import SnakeGame from "@/components/blocks/Home/snake-game";
import TowerGame from "@/components/blocks/Home/tower-game";

const ErrorPage = () => {
  const [activeGame, setActiveGame] = useState("snake");

  // Prevent default pull-to-refresh and scroll on mobile
  useEffect(() => {
    document.body.style.overscrollBehavior = "none";
    document.documentElement.style.overscrollBehavior = "none";
    return () => {
      document.body.style.overscrollBehavior = "auto";
      document.documentElement.style.overscrollBehavior = "auto";
    };
  }, []);

  return (
    // ADDED z-[9999] to ensure it covers the navbar and footer
    <div className="fixed inset-0 z-[9999] h-[100dvh] w-full bg-[#0f1117] text-slate-200 font-sans flex flex-col xl:flex-row overflow-hidden">
      
      {/* 1. Top Panel (Mobile) / Left Panel (Desktop) */}
      <div className="w-full xl:w-5/12 shrink-0 border-b xl:border-b-0 xl:border-r border-white/5 bg-[#0f1117] flex flex-col justify-center px-6 py-4 md:p-12 relative z-10">
        
        <div className="max-w-lg mx-auto xl:mx-0 w-full">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-2 py-1 mb-3 border border-red-500/20 rounded-md bg-red-500/5 text-red-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-[10px] md:text-xs font-semibold tracking-wide uppercase">404 Error</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2 text-white">
            Page not found.
          </h1>
          
          <p className="text-sm md:text-lg text-slate-400 leading-relaxed mb-6 line-clamp-2 md:line-clamp-none">
            The resource you requested could not be found. While we investigate, take a moment to decompress.
          </p>

          <div className="flex gap-3">
            <Link
              href="/"
              className="flex-1 md:flex-none px-4 py-2.5 bg-white text-slate-900 font-semibold text-xs md:text-sm rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
            >
              <FaHome /> Home
            </Link>
            <button 
              onClick={() => window.location.reload()}
              className="flex-1 md:flex-none px-4 py-2.5 bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs md:text-sm rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <FaRedo /> Reload
            </button>
          </div>
        </div>
      </div>

      {/* 2. Bottom Panel (Mobile) / Right Panel (Desktop) - GAME CONSOLE */}
      <div className="flex-1 min-h-0 w-full bg-[#0b0c10] relative flex flex-col items-center justify-center p-2 md:p-4">
        
        <div className="w-full max-w-md h-full max-h-full flex flex-col">
           
           {/* Game Switcher Tabs */}
           <div className="flex p-1 bg-slate-900/80 border border-white/10 rounded-xl mb-3 shrink-0">
              <button 
                onClick={() => setActiveGame("snake")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs md:text-sm font-medium rounded-lg transition-all ${activeGame === "snake" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"}`}
              >
                 <FaGamepad /> Snake
              </button>
              <button 
                onClick={() => setActiveGame("tower")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs md:text-sm font-medium rounded-lg transition-all ${activeGame === "tower" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"}`}
              >
                 <FaLayerGroup /> Tower
              </button>
           </div>

           {/* Game Container */}
           <div className="flex-1 min-h-0 bg-[#151921] border border-white/10 rounded-xl shadow-2xl overflow-hidden relative touch-action-none">
              <div className="w-full h-full absolute inset-0 flex items-center justify-center p-2">
                {activeGame === "snake" ? <SnakeGame /> : <TowerGame />}
              </div>
           </div>
           
           <p className="mt-2 text-center text-[10px] text-slate-600 shrink-0 uppercase tracking-widest">
              {activeGame === "snake" ? "Swipe to Move" : "Tap to Stack"}
           </p>
        </div>
      </div>

    </div>
  );
};

export default ErrorPage;