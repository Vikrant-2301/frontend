"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

// 65 crisp drafting graduations etched along the dark glass parallel rail
const MARKS = Array.from({ length: 65 }, (_, i) => ({
  idx: i,
  pct: (i / 64) * 100,
  isMajor: i % 8 === 0,
  isMid: i % 4 === 0 && i % 8 !== 0,
}));

/**
 * Blended Full-Height Architectural T-Square / Parallel Drafting Rail.
 * Matches DiscoverArch's #02091a obsidian + cobalt blueprint aesthetic seamlessly.
 * Pure minimalist drafting instrument — zero pixels, zero percentages.
 */
export default function ScrollIndicator() {
  const railRef = useRef(null);
  const idleTimer = useRef(null);
  const dragging = useRef(false);

  const [pct, setPct] = useState(0);
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [scrollable, setScrollable] = useState(false);

  const smoothPct = useSpring(0, { stiffness: 300, damping: 36, mass: 0.28 });
  const headTop = useTransform(smoothPct, (v) => `${2 + v * 0.96}%`);
  const fillH = useTransform(smoothPct, (v) => `${v}%`);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollable(maxScroll > 140);
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      smoothPct.set(ratio * 100);
      setPct(ratio * 100);

      setActive(true);
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        if (!dragging.current) setActive(false);
      }, 1400);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clearTimeout(idleTimer.current);
    };
  }, [smoothPct]);

  const jumpToClientY = (clientY) => {
    const rect = railRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pad = rect.height * 0.02;
    const usable = Math.max(1, rect.height - pad * 2);
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top - pad) / usable));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: "auto" });
  };

  const handlePointerDown = (e) => {
    dragging.current = true;
    setActive(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    jumpToClientY(e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!dragging.current) return;
    jumpToClientY(e.clientY);
  };

  const handlePointerUp = (e) => {
    dragging.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  if (!scrollable) return null;

  return (
    <div
      className="print:hidden hidden md:block fixed inset-y-0 right-0 z-[49] w-[20px] select-none"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={{
        opacity: hovering ? 1 : active ? 0.9 : 0.45,
        transition: "opacity 0.3s ease",
      }}
    >
      {/* Slim Smoked Obsidian Glass Drafting Rail */}
      <div
        ref={railRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="slider"
        aria-label="Architectural T-square scroll rail"
        tabIndex={-1}
        className={`relative h-full w-full border-l backdrop-blur-xl cursor-ns-resize transition-colors duration-200 ${
          hovering
            ? "bg-[#02091a]/82 border-blue-400/30 shadow-[-6px_0_24px_rgba(2,9,26,0.35)]"
            : "bg-[#02091a]/52 border-white/10"
        }`}
      >
        {/* Top & Bottom Hairline Brass End-Stops */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-400/70 to-amber-300/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-400/70 to-amber-300/90"
        />

        {/* Thin right-edge blueprint tension line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-2 right-[3px] w-px bg-white/10"
        />

        {/* Glowing cobalt progress spine */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-[3px] w-[1.5px] bg-gradient-to-b from-blue-500 via-sky-400 to-blue-300 shadow-[0_0_8px_rgba(56,189,248,0.8)] rounded-full"
          style={{ height: fillH }}
        />

        {/* Fine Etched Blueprint Graduations (soft white / glowing cobalt near needle) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-[12px] left-[2px] flex flex-col justify-between items-start"
        >
          {MARKS.map((m) => {
            const dist = Math.abs(m.pct - pct);
            const lit = dist < 5;
            const passed = m.pct <= pct;
            const baseW = m.isMajor ? 10 : m.isMid ? 6.5 : 3.5;

            return (
              <span
                key={m.idx}
                className="block rounded-full transition-all duration-150"
                style={{
                  width: `${lit ? baseW + 3 : baseW}px`,
                  height: m.isMajor ? "1.2px" : "0.75px",
                  backgroundColor: lit
                    ? "#7DD3FC"
                    : passed
                    ? "rgba(96, 165, 250, 0.55)"
                    : m.isMajor
                    ? "rgba(255, 255, 255, 0.42)"
                    : "rgba(255, 255, 255, 0.16)",
                  boxShadow: lit ? "0 0 6px rgba(125,211,252,0.85)" : "none",
                }}
              />
            );
          })}
        </div>

        {/* Sleek Sliding Anodized T-Square Carriage */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -translate-y-1/2 right-0 flex items-center z-20"
          style={{ top: headTop }}
        >
          {/* Minimal extended drafting blade hairline (expands gracefully on hover) */}
          <div
            className={`h-[2px] rounded-l-full bg-gradient-to-r from-transparent via-sky-300/75 to-blue-400 shadow-[0_0_8px_rgba(56,189,248,0.65)] transition-all duration-200 ${
              hovering ? "w-[34px]" : "w-[16px]"
            }`}
          />

          {/* Compact Machined Obsidian Head with Dual Micro Brass Pins */}
          <div
            className={`w-[20px] rounded-l-[3px] border-y border-l border-blue-400/50 bg-[#051029] shadow-[-2px_0_14px_rgba(37,99,235,0.45)] flex flex-col items-center justify-between py-[3px] transition-all duration-150 ${
              hovering ? "h-[30px]" : "h-[24px]"
            }`}
          >
            <span className="w-[3.5px] h-[3.5px] rounded-full bg-gradient-to-br from-yellow-200 to-amber-500" />
            <span className="w-full h-[1.5px] bg-gradient-to-r from-sky-300 to-blue-400 shadow-[0_0_6px_rgba(56,189,248,0.9)]" />
            <span className="w-[3.5px] h-[3.5px] rounded-full bg-gradient-to-br from-yellow-200 to-amber-500" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
