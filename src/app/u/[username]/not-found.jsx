// src/app/u/[username]/not-found.jsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Search } from "lucide-react";

export default function PortfolioNotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        {/* Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        </div>

        {/* 404 number */}
        <p className="text-[120px] font-black leading-none text-white/5 select-none">404</p>

        <div className="-mt-8 relative">
          <div className="w-16 h-16 rounded-2xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center mx-auto mb-5">
            <Search className="w-7 h-7 text-violet-400" />
          </div>

          <h1 className="text-2xl font-bold text-white mb-2">Portfolio not found</h1>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            This portfolio doesn't exist or hasn't been published yet.
            The URL may have changed or the user may have taken it offline.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 font-semibold text-sm rounded-xl hover:bg-gray-100 transition-colors"
            >
              <Home className="w-4 h-4" /> Back to DiscoverArch
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
