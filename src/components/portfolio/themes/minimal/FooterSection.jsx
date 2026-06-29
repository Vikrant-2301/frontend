// src/components/portfolio/themes/minimal/FooterSection.jsx
"use client";
import React from "react";
import { ArrowUp } from "lucide-react";

export default function MinimalFooterSection({ userProfile }) {
  const fullName = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ");
  
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#050505] py-12 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        <div className="text-center sm:text-left">
          <p className="text-white/40 text-sm font-medium">
            © {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>
          <p className="text-white/20 text-xs mt-1">
            Built with DiscoverArch
          </p>
        </div>

        <button 
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/[0.04] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

      </div>
    </footer>
  );
}
