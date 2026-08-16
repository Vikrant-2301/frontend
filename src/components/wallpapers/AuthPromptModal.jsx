"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, Download, Sparkles, ArrowRight, ShieldCheck, UserPlus, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AuthPromptModal({ isOpen, onClose, wallpaperTitle }) {
  const router = useRouter();

  if (!isOpen) return null;

  const handleNavigate = (path) => {
    // Save current path to returnTo so after login user lands right back here
    if (typeof window !== "undefined") {
      sessionStorage.setItem("returnTo", "/wallpapers");
    }
    router.push(path);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
          className="relative w-full max-w-lg bg-[#12141c] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden text-white z-10"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Icon Badge */}
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 text-blue-400 mb-5 shadow-inner">
            <Lock className="w-6 h-6" />
          </div>

          {/* Heading */}
          <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
            Member Access Required
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            High-resolution original wallpapers
            {wallpaperTitle ? ` like "${wallpaperTitle}"` : ""} are free to download exclusively for logged-in DiscoverArch members.
          </p>

          {/* Member Benefits */}
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-4 mb-6 space-y-3">
            <div className="flex items-center gap-3 text-xs text-slate-200">
              <div className="p-1 rounded-md bg-emerald-500/20 text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span>Full resolution 4K, 5K & 8K uncompressed assets</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-200">
              <div className="p-1 rounded-md bg-blue-500/20 text-blue-400">
                <Download className="w-3.5 h-3.5" />
              </div>
              <span>Unlimited instant direct downloads without watermarks</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-200">
              <div className="p-1 rounded-md bg-purple-500/20 text-purple-400">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <span>Free 100% personal & presentation use license</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => handleNavigate("/auth/login")}
              className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <LogIn className="w-4 h-4" />
              <span>Log In</span>
              <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
            <button
              onClick={() => handleNavigate("/auth/register")}
              className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create Account</span>
            </button>
          </div>

          {/* Footer note */}
          <p className="text-center text-[11px] text-slate-500 mt-4">
            Takes less than 30 seconds. No credit card required.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
