"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [cursorVariant, setCursorVariant] = useState("default");
  const [caretHeight, setCaretHeight] = useState(24);

  const [hoverText, setHoverText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 28, stiffness: 1200, mass: 0.1 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if it's a touch device, if so, we don't need a custom cursor
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      
      // Determine if it's a clickable element
      const isClickable = target.tagName === "BUTTON" || target.tagName === "A" || target.closest("button") || target.closest("a") || target.closest('[role="button"]');
      
      // Elements that should trigger the text caret (excluding clickable ones)
      const textTags = ["P", "H1", "H2", "H3", "H4", "H5", "H6", "SPAN", "LI", "LABEL", "STRONG", "EM"];
      const isText = (textTags.includes(target.tagName) || target.closest('[data-cursor="text"]')) && !isClickable;
      
      const isInput = ["INPUT", "TEXTAREA"].includes(target.tagName);
      
      if (isClickable) {
        setCursorVariant("pointer");
        // Determine text based on element type or content
        if (target.tagName === "A" || target.closest("a")) {
            setHoverText("Open");
        } else {
            setHoverText("Click me");
        }
      } else if (isText && !isInput) {
        // Calculate the font size / line height to scale the cursor
        const style = window.getComputedStyle(target);
        const fontSize = parseFloat(style.fontSize);
        const lineHeight = style.lineHeight !== "normal" ? parseFloat(style.lineHeight) : fontSize * 1.2;
        
        // Use either line-height or font-size as base
        const newHeight = !isNaN(lineHeight) ? lineHeight : (fontSize || 24);
        
        setCaretHeight(newHeight);
        setCursorVariant("text");
        setHoverText("");
      } else {
        setCursorVariant("default");
        setHoverText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  // Hide on small screens where mouse is not primary
  return (
    <>
      {/* Main Cursor Dot / Caret */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] max-md:hidden"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={{
          default: {
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: "#ffffff",
            border: "0px solid #ffffff",
            mixBlendMode: "difference",
            rotate: 0,
            scale: 1,
            opacity: 1,
          },
          text: {
            width: 4,
            height: caretHeight,
            borderRadius: 2,
            backgroundColor: "#3b82f6",
            border: "0px solid #3b82f6",
            mixBlendMode: "normal",
            rotate: 0,
            scale: 1,
            opacity: 1,
          },
          pointer: {
            width: 0,
            height: 0,
            borderRadius: 0,
            backgroundColor: "transparent",
            border: "none",
            mixBlendMode: "normal",
            rotate: 0,
            scale: 0,
            opacity: 0, // We hide the main dot in pointer mode because we show the custom label
          },
        }}
        animate={cursorVariant}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 30,
          mass: 0.1,
        }}
      />
      
      {/* Custom Pointer Label (Multiplayer style) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] max-md:hidden flex flex-col items-start drop-shadow-md"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          // Offset slightly so it looks like a custom cursor pointing at the mouse position
          translateX: "-4px",
          translateY: "-4px",
        }}
        variants={{
          default: { opacity: 0, scale: 0.8 },
          text: { opacity: 0, scale: 0.8 },
          pointer: { opacity: 1, scale: 1 },
        }}
        initial="default"
        animate={cursorVariant}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 30,
          mass: 0.1,
        }}
      >
        {/* SVG cursor arrow colored dark blue */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#1e3a8a] drop-shadow-sm">
          <path d="M5.65376 21.0886C5.23616 21.564 4.41434 21.285 4.39893 20.6624L3.63583 3.65215C3.62142 3.01895 4.29821 2.58529 4.88126 2.85497L20.8066 10.2185C21.4087 10.4968 21.4283 11.3653 20.8407 11.6705L13.8475 15.3013L5.65376 21.0886Z" fill="currentColor" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
        
        {/* Label block */}
        <div className="bg-[#1e3a8a] text-white text-xs font-semibold px-2 py-1 rounded-md rounded-tl-none ml-4 -mt-2 border border-white whitespace-nowrap">
          {hoverText}
        </div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
