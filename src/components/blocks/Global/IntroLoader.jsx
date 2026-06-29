"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const words = [
  "Hello", // English
  "Hola", // Spanish
  "Bonjour", // French
  "Ciao", // Italian
  "Hallo", // German
  "Olá", // Portuguese
  "مرحباً", // Arabic
  "안녕하세요", // Korean
  "こんにちは", // Japanese
  "你好", // Chinese
  "Здравствуйте", // Russian
  "Γεια σας", // Greek
  "สวัสดี", // Thai
  "வணக்கம்", // Tamil
  "నమస్కారం", // Telugu
  "ನಮಸ್ಕಾರ", // Kannada
  "നമസ്കാരം", // Malayalam
  "নমস্কার", // Bengali
  "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ", // Punjabi
  "नमस्ते", // Hindi
  "Welcome to DiscoverArch",
];

export default function IntroLoader() {
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(true);
  const [loading, setLoading] = useState(true); // Is the intro animation still playing?

  useEffect(() => {
    // Only run on the first load of the session
    const hasVisited = sessionStorage.getItem("introPlayed");
    if (!hasVisited) {
      sessionStorage.setItem("introPlayed", "true");
    } else {
      setShow(false);
      setLoading(false);
    }
  }, []);

  // Hide scrollbar while loader is active
  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  useEffect(() => {
    if (!show) return;

    if (index === words.length - 1) {
      // Hold on the last word longer, then trigger slide up
      setTimeout(() => {
        setLoading(false);
      }, 1500);
      return;
    }

    let time = 200; // super fast ticker
    if (index === 0) time = 600; // hold first word
    
    const timeout = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, time);

    return () => clearTimeout(timeout);
  }, [index, show]);

  if (!show) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050505] text-white"
        >
          {/* Sleek Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: "0%" }}
              animate={{ width: `${(index / (words.length - 1)) * 100}%` }}
              transition={{ duration: 0.2, ease: "linear" }}
            />
          </div>

          <div 
            className="relative flex items-center justify-center h-[120px] w-full"
            style={{ perspective: "1000px" }}
          >
            <AnimatePresence>
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: -80, filter: "blur(12px)", scale: 0.8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, y: -50, rotateX: 80, filter: "blur(12px)", scale: 1.2 }}
                transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                className={`absolute flex items-center justify-center ${
                  index === words.length - 1
                    ? "w-[90vw] md:w-auto text-center"
                    : "text-4xl md:text-6xl font-bold tracking-tight whitespace-nowrap"
                }`}
              >
                {index === words.length - 1 ? (
                  <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 font-light tracking-[0.2em] md:tracking-[0.3em] uppercase text-lg sm:text-2xl md:text-5xl py-4 px-2 leading-relaxed">
                    {words[index]}
                  </span>
                ) : (
                  <>
                    <span className="mr-3 md:mr-4 text-white/50">•</span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 py-4 px-2">
                      {words[index]}
                    </span>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
