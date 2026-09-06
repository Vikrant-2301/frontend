// src/components/blocks/Global/loader.jsx
"use client";

import React from "react";

export default function Loader({ progress, isVisible = true }) {
  const isDeterminate = typeof progress === "number";
  const clampedProgress = isDeterminate ? Math.min(Math.max(progress, 0), 100) : 0;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 w-full h-[3.5px] z-[9999999] pointer-events-none overflow-hidden select-none"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: "opacity 240ms cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {isDeterminate ? (
        /* Determinate mode for smooth route navigation */
        <div
          className="relative h-full origin-left will-change-[width,opacity]"
          style={{
            width: `${clampedProgress}%`,
            background: "linear-gradient(90deg, #02398A 0%, #1d4ed8 35%, #2563eb 65%, #38bdf8 100%)",
            boxShadow: "0 0 12px rgba(56, 189, 248, 0.7), 0 0 4px rgba(37, 99, 235, 0.8)",
            transition:
              clampedProgress === 100
                ? "width 200ms ease-out"
                : clampedProgress === 0
                ? "none"
                : "width 280ms cubic-bezier(0.1, 0.5, 0.1, 1)",
          }}
        >
          {/* Subtle moving shimmer stream across the bar */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer-fast pointer-events-none" />

          {/* Glowing head / leading peg on the right edge */}
          {clampedProgress > 0 && clampedProgress < 100 && (
            <div
              className="absolute right-0 top-1/2 -translate-y-1/2 h-[12px] w-[80px] pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at right, rgba(255, 255, 255, 0.95) 0%, rgba(56, 189, 248, 0.8) 40%, transparent 80%)",
                filter: "drop-shadow(0 0 8px rgba(56, 189, 248, 0.95))",
                transform: "translateY(-50%) translate(2px, 0)",
              }}
            />
          )}
        </div>
      ) : (
        /* Indeterminate fallback mode for static <Loader /> usages */
        <div className="relative w-full h-full">
          <div
            className="h-full w-full bg-gradient-to-r from-[#02398A] via-[#2563eb] to-[#38bdf8] origin-left animate-da-indeterminate shadow-[0_0_12px_rgba(56,189,248,0.8)]"
          />
        </div>
      )}
    </div>
  );
}
