"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";
import SoftAurora from "@/components/SoftAurora";

export default function SocialHub2Client() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleNotify = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: "dummy", source: "Social Hub 2.0 Interest" }),
      });
      if (res.ok) {
        setMessage("Subscribed successfully!");
        setEmail("");
      } else {
        setMessage("Subscription failed.");
      }
    } catch (error) {
      setMessage("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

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

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 pt-28 md:pt-32 pb-20 w-full min-h-[100svh]">
        <div 
          className="w-full max-w-xl mx-auto p-6 sm:p-10 md:p-14 rounded-[2rem] flex flex-col items-center text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-all duration-500 relative"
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

          {/* Icon */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#02091a] rounded-full border border-blue-500/30 flex items-center justify-center mb-6 sm:mb-8 shadow-[0_0_30px_rgba(37,99,235,0.2)] relative z-10">
             <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-blue-400" />
             <div className="absolute inset-0 rounded-full animate-ping opacity-20 border border-blue-400" />
          </div>

          <div className="flex items-center gap-2 mb-4 sm:mb-5 relative z-10">
             <div className="w-4 h-px bg-blue-600" />
             <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.26em] uppercase text-blue-400">Social Hub 2.0</span>
             <div className="w-4 h-px bg-blue-600" />
          </div>

          <h3 className="text-[clamp(2.5rem,6vw,3.5rem)] font-extrabold tracking-tight text-white mb-4 sm:mb-5 leading-[1.1] relative z-10">
            Coming <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Soon</span>
          </h3>
          
          <p className="text-sm md:text-base text-slate-400 leading-relaxed font-light mb-8 max-w-md relative z-10">
            We are preparing an extraordinary architectural experience. The brief, jury, and registration details for The Social Hub 2.0 will be unlocked shortly. Stay tuned!
          </p>
          
          {/* Show Interest Form */}
          <div className="w-full max-w-md mb-8 relative z-10">
            <form onSubmit={handleNotify} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-0 bg-transparent sm:bg-white/5 border-none sm:border sm:border-white/10 rounded-2xl sm:rounded-full p-0 sm:p-1.5 focus-within:border-blue-500/50 focus-within:bg-white/10 transition-all w-full">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email to get notified" 
                className="bg-white/5 sm:bg-transparent border border-white/10 sm:border-none outline-none text-sm px-5 py-4 sm:py-2 w-full text-white placeholder:text-slate-500 rounded-xl sm:rounded-none focus:border-blue-500/50 transition-colors"
                required
                disabled={loading}
              />
              <button type="submit" disabled={loading} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wide px-6 py-4 sm:py-2.5 rounded-xl sm:rounded-full transition-colors whitespace-nowrap shadow-[0_0_15px_rgba(37,99,235,0.3)] disabled:opacity-50">
                {loading ? "Please wait..." : "Notify Me"}
              </button>
            </form>
            {message && <p className="text-sm mt-3 text-white text-center font-medium">{message}</p>}
          </div>

          <div className="flex w-full justify-center relative z-10">
            <Link
              href="/competitions"
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 w-full sm:w-auto border border-white/10"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
              Back to Competitions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
