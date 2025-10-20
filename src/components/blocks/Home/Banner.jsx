// src/components/blocks/Home/Banner.jsx
"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react"; // Re-added Sparkles
import { useEffect, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  // Removed useMotionValue and useTransform
} from "framer-motion";
import { Button } from "@/components/ui/button";

// --- Animation Variants ---
const bannerVariants = {
  /* ... (keep existing variants) ... */
};
const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

// --- Diwali Elements ---

// Firework Particle (Keep existing component)
const FireworkParticle = ({ delay = 0, color = "#FFD700", size = 1.5 }) => {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.random() * 50 + 35;
  const duration = 0.8 + Math.random() * 0.6;

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        backgroundColor: color,
        width: `${size}px`,
        height: `${size}px`,
        boxShadow: `0 0 ${size * 2}px ${size * 0.8}px ${color}b0`,
      }}
      initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
      animate={{
        scale: [0, 1.2, 0],
        opacity: [0, 1, 0],
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      }}
      transition={{ duration: duration, delay: delay, ease: "circOut" }}
    />
  );
};

// Firework Burst Triggered Component (Keep existing component)
const FireworkBurst = ({
  id,
  top = "30%",
  left = "50%",
  particleCount = 25,
}) => {
  const colors = ["#FFD700", "#FFA500", "#FFEC8B", "#FFFFFF", "#f87171"];
  const burstExit = { opacity: 0, transition: { duration: 0.1, delay: 1.0 } };

  return (
    <motion.div
      key={id}
      className="absolute pointer-events-none z-10"
      style={{ top, left }}
      initial={{ opacity: 1 }}
      exit={burstExit}
    >
      {[...Array(particleCount)].map((_, i) => (
        <FireworkParticle
          key={i}
          delay={Math.random() * 0.1}
          color={colors[Math.floor(Math.random() * colors.length)]}
          size={Math.random() * 1.8 + 1}
        />
      ))}
    </motion.div>
  );
};

// Twinkling Star Component (Keep existing component)
const TwinklingStar = ({
  delay = 0,
  top = "10%",
  left = "10%",
  size = "w-px h-px",
}) => (
  <motion.div
    className={`absolute ${size} bg-yellow-100/70 rounded-full pointer-events-none shadow-[0_0_3px_1px_rgba(254,249,195,0.5)]`}
    style={{ top, left }}
    initial={{ opacity: 0 }}
    animate={{ opacity: [0, 0.9, 0] }}
    transition={{
      duration: 3 + Math.random() * 3,
      repeat: Infinity,
      delay: delay,
    }}
  />
);

// REMOVED DiyaGlowArea component entirely

const Banner = () => {
  const [animate, setAnimate] = useState(false);
  const [fireworks, setFireworks] = useState([]);
  const sectionRef = useRef(null);
  const audioRef = useRef(null);
  const hasPlayedSound = useRef(false);

  // REMOVED Mouse position tracking hooks (mouseX, mouseY)

  useEffect(() => {
    setAnimate(true);
    // Preload audio
    audioRef.current = new Audio("/audio/fireworks-burst.mp3");
    audioRef.current.volume = 0.3;

    // REMOVED Mouse move listener
  }, []); // REMOVED mouseX, mouseY from dependency array

  // REMOVED Parallax transform values (parallaxTextX, etc.)

  // --- CLICK HANDLER TO TRIGGER FIREWORK & SOUND ---
  const handleBannerClick = (event) => {
    if (!sectionRef.current) return;

    // Play sound
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .catch((error) => console.warn("Audio play failed:", error));
      hasPlayedSound.current = true;
    }

    const rect = sectionRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const topPercent = (y / rect.height) * 100;
    const leftPercent = (x / rect.width) * 100;

    // Add a new firework at the click location, only in the upper area
    if (topPercent < 60) {
      setFireworks((prev) => [
        ...(prev.length > 8 ? prev.slice(1) : prev),
        {
          id: Date.now() + Math.random(),
          top: `${topPercent}%`,
          left: `${leftPercent}%`,
        },
      ]);
    }
  };

  // Background style
  const festiveBackgroundStyle = {
    backgroundImage: `url('/assets/ui/banner.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center bottom",
    backgroundRepeat: "no-repeat",
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
  };

  // REMOVED Diya positions array

  return (
    <>
      <main className="overflow-hidden">
        <section
          ref={sectionRef}
          id="home"
          className="relative min-h-screen flex flex-col items-center justify-start px-6 text-center pt-28 md:pt-36 pb-16"
          aria-label="DiscoverArch Banner" // Updated label
          style={festiveBackgroundStyle}
          onClick={handleBannerClick}
        >
          {/* Background Animations Layer */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Stars */}
            {[...Array(30)].map((_, i) => (
              <TwinklingStar
                key={`star-${i}`}
                delay={Math.random() * 6}
                top={`${Math.random() * 55}%`}
                left={`${Math.random() * 100}%`}
                size={Math.random() > 0.6 ? "w-[1.5px] h-[1.5px]" : "w-px h-px"}
              />
            ))}

            {/* Animated Fireworks triggered by state */}
            <AnimatePresence>
              {fireworks.map((fw) => (
                <FireworkBurst
                  key={fw.id}
                  top={fw.top}
                  left={fw.left}
                  particleCount={25 + Math.floor(Math.random() * 10)}
                />
              ))}
            </AnimatePresence>

            {/* REMOVED Interactive Diya Glow Areas loop */}
          </div>

          {/* Centered Content Layer */}
          <motion.div
            className={`relative z-20 flex flex-col items-center justify-start max-w-5xl w-full transition-opacity duration-1000 ease-in-out mt-[-2vh] md:mt-[-5vh] ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            // REMOVED style={{ x: parallaxTextX, y: parallaxTextY }}
          >
            {/* --- RE-ADDED Diwali Greeting Badge --- */}
            <motion.div
              className="flex items-center gap-2 mb-5 md:mb-7 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full shadow-lg cursor-pointer"
              variants={contentVariants}
              custom={0} // Stagger index 0
              whileHover={{
                scale: 1.05,
                filter: "brightness(1.1)",
                transition: { duration: 0.2 },
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-300 filter drop-shadow-[0_0_3px_rgba(253,186,116,0.7)]" />
              <h2
                className="text-sm md:text-base font-semibold text-white tracking-wide"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  textShadow: "1px 1px 2px rgba(0,0,0,0.4)",
                }}
              >
                Happy Diwali!
              </h2>
              <Sparkles className="w-4 h-4 text-yellow-300 filter drop-shadow-[0_0_3px_rgba(253,186,116,0.7)]" />
            </motion.div>
            {/* --- END of Re-added Badge --- */}

            <motion.div
              className="mx-auto max-w-4xl" // Removed mt-12
              variants={contentVariants}
              custom={1} // Stagger index 1
            >
              <h1
                className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl text-white drop-shadow-md"
                style={{ textShadow: "1px 1px 5px rgba(0,0,0,0.5)" }}
              >
                Your Platform for <br className="sm:hidden" />
                Architecture & Design Excellence.
              </h1>
              <p className="text-slate-200/90 pt-4 pb-3 text-base md:text-lg max-w-2xl mx-auto px-4">
                {/* Kept general description */}
                Participate in engaging competitions, masterclasses & community
                challenges.
              </p>
              <div className="flex items-center mt-2 mb-6 justify-center gap-1.5">
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <p className="text-sm text-green-300 font-medium">
                  Registrations Live!
                </p>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              variants={contentVariants}
              custom={2} // Stagger index 2
              // REMOVED style={{ x: parallaxButtonX, y: parallaxButtonY }}
              // Kept whileHover for the button itself
              whileHover={{
                scale: 1.05,
                filter: "drop-shadow(0 0 10px rgba(254, 249, 195, 0.5))",
                transition: { duration: 0.3 },
              }}
            >
              <Link href="/register">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="px-8 py-3 h-auto text-base md:text-lg font-semibold bg-white/10 hover:bg-white/25 border-white/40 hover:border-white/70 text-white backdrop-blur-sm shadow-lg hover:shadow-yellow-300/25 transition-all duration-300 transform hover:-translate-y-1 rounded-full group"
                >
                  <span>
                    Join Student Project Awards{" "}
                    <ArrowRight className="inline-block ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>
  );
};

export default Banner;
