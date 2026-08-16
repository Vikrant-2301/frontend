"use client";
import React from "react";
import SoftAurora from "@/components/SoftAurora";

export default function Architopia2Featured() {
  return (
    <div className="bg-[#02091a] min-h-[100svh] flex flex-col relative overflow-hidden font-sans selection:bg-blue-500/30 selection:text-white">
      {/* Background SoftAurora from AI Theme */}
      <div className="absolute inset-0 z-0 opacity-60">
        <SoftAurora
          color1="#1e3a8a"
          color2="#020614"
          speed={0.35}
          brightness={1.2}
          noiseAmplitude={0.9}
          bandHeight={0.55}
          bandSpread={1.3}
          noiseFrequency={2.0}
          enableMouseInteraction={true}
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.025]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
      }} />

      {/* Top highlight line */}
      <div className="absolute top-0 left-0 right-0 h-px z-10"
        style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.6),transparent)" }} />

      <div className="relative py-20 px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="text-center relative z-10 mb-12">
            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold tracking-tight text-white mb-4 leading-none">
              FEATURED WORKS
            </h1>
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              ARCHITOPIA 2.0
            </h2>
          </div>

          {/* Coming Soon Message */}
          <div className="flex justify-center items-center py-10">
            <div 
              className="px-8 sm:px-16 py-10 sm:py-14 rounded-[2rem] flex flex-col items-center text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-all duration-500 relative"
              style={{
                borderColor: "rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.02)",
                backdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Inner Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[120px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)" }} />
              
              <h3 className="text-xl sm:text-2xl font-light text-slate-300 tracking-wide text-center relative z-10 leading-relaxed">
                Featured projects shall be <span className="text-white font-semibold">updated soon</span>.
                <br />
                Stay tuned!
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
