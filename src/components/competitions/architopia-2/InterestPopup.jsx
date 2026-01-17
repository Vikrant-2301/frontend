"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";

// --- Animation Variants ---
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: { opacity: 0, y: 20, scale: 0.98, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function InterestPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Delay slightly for better UX on page load
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem("architopia2_interest_light_v1");
      if (!hasSeen) {
        setIsVisible(true);
        document.body.style.overflow = "hidden";
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    document.body.style.overflow = "auto";
    localStorage.setItem("architopia2_interest_light_v1", "true");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid work or personal email.");
      return;
    }

    setIsSubmitting(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "Architopia 2 (Pro Light)",
        }),
      });

      setIsSubmitted(true);
      toast.success("Welcome to the inner circle.");
      setTimeout(handleClose, 4000);
    } catch (err) {
      toast.error("Connection error. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm"
        >
          <motion.div
            variants={cardVariants}
            className="relative w-full max-w-[480px] bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] overflow-hidden border border-slate-100"
          >
            {/* --- Decorative Background Elements --- */}
            {/* Subtle Grid Pattern */}
            <div
              className="absolute inset-0 opacity-[0.4] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(#cbd5e1 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            {/* Soft Gradient Blob Top Right */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all z-10"
            >
              <X size={18} />
            </button>

            <div className="relative px-8 pt-10 pb-8 flex flex-col items-center text-center">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form-content"
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: -10 }}
                    className="w-full"
                  >
                    {/* Brand Pill */}
                    <motion.div
                      variants={itemVariants}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] font-bold tracking-wider text-blue-600 uppercase mb-6 shadow-sm"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                      </span>
                      Priority Access
                    </motion.div>

                    {/* Headline */}
                    <motion.h2
                      variants={itemVariants}
                      className="text-3xl font-extrabold text-slate-900 tracking-tight mb-3"
                    >
                      Architopia <span className="text-blue-600">2.0</span>
                    </motion.h2>

                    <motion.p
                      variants={itemVariants}
                      className="text-slate-500 text-[15px] leading-relaxed mb-8 max-w-sm mx-auto"
                    >
                      The next generation of design competitions is here.
                      <br />
                      Join the waitlist for an{" "}
                      <span className="font-semibold text-slate-800">
                        exclusive 20% discount
                      </span>
                      .
                    </motion.p>

                    {/* Professional Input Group */}
                    <motion.form
                      variants={itemVariants}
                      onSubmit={handleSubmit}
                      className="w-full relative space-y-4"
                    >
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg
                            className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <input
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled={isSubmitting}
                          className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400 font-medium"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl shadow-lg shadow-slate-200 hover:shadow-xl transition-all flex items-center justify-center gap-2 group transform active:scale-[0.98]"
                      >
                        {isSubmitting ? (
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            Secure My Discount{" "}
                            <ArrowRight
                              size={16}
                              className="group-hover:translate-x-0.5 transition-transform"
                            />
                          </>
                        )}
                      </button>
                    </motion.form>

                    {/* Trust Indicators */}
                    <motion.div
                      variants={itemVariants}
                      className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-6 text-xs text-slate-400 font-medium"
                    >
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-500" />{" "}
                        No Spam
                      </span>
                      <span className="flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-blue-500" />{" "}
                        1,200+ Interested
                      </span>
                    </motion.div>
                  </motion.div>
                ) : (
                  // --- SUCCESS STATE ---
                  <motion.div
                    key="success-content"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center w-full"
                  >
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-75" />
                      <div className="relative w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-xl shadow-green-200">
                        <CheckCircle2 size={40} className="text-white" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      You're on the list.
                    </h3>
                    <p className="text-slate-500 text-sm mb-6 max-w-[260px]">
                      We've reserved your discount. Watch your inbox for the
                      launch announcement.
                    </p>

                    <div className="w-full bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-400 font-mono text-center">
                        CONFIRMATION SENT TO <br />
                        <span className="text-slate-700 font-bold">
                          {email}
                        </span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Accent Line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
