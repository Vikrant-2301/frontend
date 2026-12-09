"use client";

/**
 * 3D Book Shelf — DiscoverArch edition
 * CSS 3D transforms + RAF loop. Uses the site's own font (inherits from the page).
 *
 * Props
 *  books            array of book objects
 *  initialIndex     which book starts centred
 *  onActiveChange   (index, book) => void   fires when the centred book changes
 *  onOpenBook       (index, book) => void   fires when a book is opened
 *
 * Ref API
 *  ref.current.goTo(index)   slide the shelf to a book (closes reading mode)
 */

import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";

const DEFAULT_BOOKS = [
  { title: "Design & Illustration", color: "#0f2a6b", coverBg: "linear-gradient(150deg,#1b3f96,#0f2a6b 60%,#0a1d4d)", ink: "#f8fafc", accent: "#93c5fd", spineW: 50, h: 330, category: "Volume" },
  { title: "Made in North Korea", color: "#1c1b4b", coverBg: "linear-gradient(150deg,#2b2a6e,#1c1b4b 60%,#12113a)", ink: "#f8fafc", accent: "#c7d2fe", spineW: 30, h: 300, category: "Volume" },
  { title: "Design by Accident", color: "#1e293b", coverBg: "linear-gradient(150deg,#334155,#1e293b 60%,#0f172a)", ink: "#f8fafc", accent: "#cbd5e1", spineW: 64, h: 360, category: "Volume", isMain: true },
];

const OPEN_W = 240;
const GAP = 76;
const DESIGN_H = 395; // tallest book + rise, used for fitting to the container
const DESIGN_W = 520; // width needed when a book is fully open
const smoothstep = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const BookCarousel3D = forwardRef(function BookCarousel3D(
  {
    books = DEFAULT_BOOKS,
    initialIndex = 0,
    brandLeft = "",
    brandRight = "",
    onOpenBook,
    onActiveChange,
    className = "",
  },
  ref
) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const wrapperRefs = useRef([]);
  const rafRef = useRef(null);
  const activeCbRef = useRef(onActiveChange);
  activeCbRef.current = onActiveChange;

  const safeInitial = Math.max(0, Math.min(initialIndex, Math.max(0, books.length - 1)));
  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [reading, setReading] = useState(false);

  const state = useRef({
    target: safeInitial,
    current: safeInitial,
    dragging: false,
    moved: false,
    startX: 0,
    scrollStart: 0,
    opened: -1,
    hover: -1,
    openness: new Array(books.length).fill(0),
    lift: new Array(books.length).fill(0),
  });

  useImperativeHandle(ref, () => ({
    goTo: (i) => {
      const s = state.current;
      s.opened = -1;
      setReading(false);
      s.target = Math.max(0, Math.min(books.length - 1, i));
    },
  }));

  // Reset when the set of books (filter) changes
  useEffect(() => {
    const idx = Math.max(0, Math.min(initialIndex, Math.max(0, books.length - 1)));
    const s = state.current;
    s.target = idx;
    s.current = idx;
    s.opened = -1;
    s.hover = -1;
    s.openness = new Array(books.length).fill(0);
    s.lift = new Array(books.length).fill(0);
    wrapperRefs.current.length = books.length;
    setActiveIndex(idx);
    setReading(false);
  }, [books, initialIndex]);

  // Fit the shelf to whatever space it has (phones, tablets, short laptops)
  useEffect(() => {
    const root = containerRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const fit = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      const scale = Math.max(0.5, Math.min(1, (w - 24) / DESIGN_W, (h - 110) / DESIGN_H));
      const shelf = Math.max(76, Math.min(220, (h - DESIGN_H * scale) / 2 + 8));
      track.style.transform = `scale(${scale})`;
      root.style.setProperty("--bc-shelf", `${shelf}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!books.length) return;
    const spineWidths = books.map((b) => b.spineW || 40);
    const rotZs = books.map((b) => b.rotZ || 0);
    const reduce =
      typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const ease = reduce ? 0.5 : 0.085;
    let lastReported = -1;

    function step() {
      const s = state.current;
      s.current += (s.target - s.current) * ease;

      const positions = [];
      let left = 0;
      for (let i = 0; i < books.length; i++) {
        positions[i] = left;
        const eo = smoothstep(Math.max(0, 1 - Math.abs(i - s.current)));
        const w = spineWidths[i] + eo * (OPEN_W - spineWidths[i]);
        left += w + GAP;
      }

      const getCenter = (i, prog) => {
        const eo = smoothstep(Math.max(0, 1 - Math.abs(i - prog)));
        const w = spineWidths[i] + eo * (OPEN_W - spineWidths[i]);
        return positions[i] + w / 2;
      };

      const prev = Math.max(0, Math.floor(s.current));
      const next = prev + 1;
      const frac = s.current - prev;
      const c1 = getCenter(prev, s.current);
      const c2 = next < books.length ? getCenter(next, s.current) : c1;
      const cameraX = c1 * (1 - frac) + c2 * frac;

      const rounded = Math.max(0, Math.min(books.length - 1, Math.round(s.current)));
      if (rounded !== lastReported) {
        lastReported = rounded;
        setActiveIndex(rounded);
        activeCbRef.current?.(rounded, books[rounded]);
      }

      wrapperRefs.current.forEach((el, i) => {
        if (!el || i >= books.length) return;
        const diff = i - s.current;
        const eo = smoothstep(Math.max(0, 1 - Math.abs(diff)));

        // hover: pull a spine forward off the shelf a touch
        const hoverTarget = s.hover === i && s.opened === -1 ? 1 : 0;
        s.lift[i] += (hoverTarget - s.lift[i]) * 0.16;
        const lift = s.lift[i] * (1 - eo);

        let x = positions[i] - cameraX + (1 - eo) * (spineWidths[i] / 2);
        let z = eo * 60 + lift * 26;
        let y = -lift * 10;
        const rotateY = (1 - eo) * 90;
        const zIndex = Math.round(100 - Math.abs(diff) * 10);
        const scale = 1 + eo * 0.04;
        const rotZ = rotZs[i] * (1 - eo);

        const target = s.opened === i ? 1 : 0;
        s.openness[i] += (target - s.openness[i]) * 0.08;
        const cOpen = s.openness[i];

        const easeRise = smoothstep(Math.min(1, cOpen * 2));
        const easeSwing = smoothstep(Math.max(0, (cOpen - 0.5) * 2));

        x += easeSwing * (OPEN_W / 2);
        z += easeRise * 120;
        y += easeRise * -30;

        el.style.zIndex = String(zIndex);
        el.style.transform = `translateX(${x}px) translateY(${y}px) translateZ(${z}px) scale(${scale}) rotateZ(${rotZ}deg)`;
        // cover artwork fades out as the book turns edge-on, so a closed book reads as a clean spine
        el.style.setProperty("--co", String(Math.min(1, eo * 2.2)));

        const inner = el.querySelector(".bc-book");
        if (inner) inner.style.transform = `rotateY(${rotateY}deg)`;

        const hinge = el.querySelector(".bc-hinge");
        if (hinge) hinge.style.transform = `translateZ(${spineWidths[i] / 2}px) rotateY(${easeSwing * -140}deg)`;

        const spine = el.querySelector(".bc-spine");
        if (spine) spine.style.filter = `brightness(${0.62 + eo * 0.38 + lift * 0.22})`;
      });

      if (progressRef.current) {
        const denom = Math.max(1, books.length - 1);
        progressRef.current.style.width = `${(s.current / denom) * 100}%`;
      }
      rafRef.current = requestAnimationFrame(step);
    }
    rafRef.current = requestAnimationFrame(step);

    const el = containerRef.current;
    if (!el) {
      return () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    const clamp = (v) => Math.max(0, Math.min(v, books.length - 1));

    const onWheel = (e) => {
      if (state.current.opened !== -1) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        state.current.target = clamp(state.current.target + Math.sign(delta) * 0.35);
      }
    };

    const onMouseDown = (e) => {
      if (state.current.opened !== -1) return;
      state.current.dragging = true;
      state.current.moved = false;
      state.current.startX = e.clientX;
      state.current.scrollStart = state.current.target;
    };
    const onMouseMove = (e) => {
      if (!state.current.dragging || state.current.opened !== -1) return;
      if (Math.abs(e.clientX - state.current.startX) > 6) state.current.moved = true;
      state.current.target = clamp(state.current.scrollStart + (e.clientX - state.current.startX) * -0.01);
    };
    const onMouseUp = () => {
      const s = state.current;
      if (s.dragging && s.moved) s.target = clamp(Math.round(s.target)); // settle on a book
      s.dragging = false;
    };

    const onTouchStart = (e) => {
      if (state.current.opened !== -1) return;
      state.current.dragging = true;
      state.current.moved = false;
      state.current.startX = e.touches[0].clientX;
      state.current.scrollStart = state.current.target;
    };
    const onTouchMove = (e) => {
      if (!state.current.dragging || state.current.opened !== -1) return;
      if (Math.abs(e.touches[0].clientX - state.current.startX) > 6) state.current.moved = true;
      state.current.target = clamp(state.current.scrollStart + (e.touches[0].clientX - state.current.startX) * -0.012);
    };
    const onTouchEnd = () => {
      const s = state.current;
      if (s.dragging && s.moved) s.target = clamp(Math.round(s.target));
      s.dragging = false;
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape" && state.current.opened !== -1) {
        closeReading();
        return;
      }
      if (state.current.opened !== -1) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        state.current.target = clamp(Math.round(state.current.target) + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        state.current.target = clamp(Math.round(state.current.target) - 1);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [books]);

  function handleClick(i) {
    if (state.current.moved) return;
    const s = state.current;
    if (Math.round(s.current) === i) {
      const nextOpen = s.opened === i ? -1 : i;
      s.opened = nextOpen;
      setReading(nextOpen !== -1);
      if (nextOpen !== -1) onOpenBook?.(i, books[i]);
    } else {
      s.target = i;
    }
  }

  function closeReading() {
    state.current.opened = -1;
    setReading(false);
  }

  function stepBook(delta) {
    if (reading) closeReading();
    const next = Math.max(0, Math.min(books.length - 1, Math.round(state.current.target) + delta));
    state.current.target = next;
  }

  return (
    <div ref={containerRef} className={`bc-root ${className}`}>
      <style>{CSS}</style>
      {brandLeft ? <div className="bc-tl">{brandLeft}</div> : null}
      {brandRight ? <div className="bc-tr">{brandRight}</div> : null}

      <div className="bc-wall" aria-hidden="true" />

      <button
        type="button"
        className={`bc-close ${reading ? "visible" : ""}`}
        onClick={closeReading}
        aria-label="Close book"
      >
        <X className="w-4 h-4" />
      </button>

      {!reading && books.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => stepBook(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous competition"
            className="bc-nav bc-nav-left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => stepBook(1)}
            disabled={activeIndex === books.length - 1}
            aria-label="Next competition"
            className="bc-nav bc-nav-right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      ) : null}

      <div className="bc-floor" aria-hidden="true" />
      <div className="bc-pool" aria-hidden="true" />

      <div className="bc-scene">
        <div ref={trackRef} className="bc-track">
          {books.map((b, i) => {
            const sW = b.spineW || 40;
            const ink = b.ink || "#f8fafc";
            const accent = b.accent || "#93c5fd";
            return (
              <div
                key={b.title + i}
                ref={(el) => {
                  wrapperRefs.current[i] = el;
                }}
                className="bc-wrapper"
                role="button"
                aria-label={`${b.title}${b.status ? `, ${b.status}` : ""}`}
                onClick={() => handleClick(i)}
                onMouseEnter={() => (state.current.hover = i)}
                onMouseLeave={() => {
                  if (state.current.hover === i) state.current.hover = -1;
                }}
              >
                <div className="bc-book" style={{ height: `${b.h}px` }}>
                  {/* Front hinge (cover + endpaper) */}
                  <div className="bc-face bc-hinge" style={{ transform: `translateZ(${sW / 2}px)` }}>
                    <div
                      className="bc-face bc-front"
                      style={{ width: OPEN_W, background: b.coverBg || b.color, color: ink }}
                    >
                      <div className="bc-grain" />
                      <div className="bc-crease" />
                      <div className="bc-overlay" />
                      <div className="bc-frame" style={{ borderColor: accent }} />
                      <div className="bc-custom-cover">
                        <div className="bc-cc-top">
                          <span className="bc-cc-brand">DiscoverArch</span>
                          {b.badge ? (
                            <span className="bc-cc-badge" style={{ color: accent, borderColor: accent }}>
                              {b.badge}
                            </span>
                          ) : null}
                        </div>

                        <div className="bc-cc-visual">
                          {b.img ? (
                            <div className="bc-cc-plate">
                              <img src={b.img} alt="" className="bc-cc-img" draggable={false} />
                            </div>
                          ) : (
                            <div className="bc-cc-monogram" style={{ color: accent }}>
                              {b.monogram || b.title.slice(0, 2)}
                            </div>
                          )}
                        </div>

                        <div className="bc-cc-foot">
                          <div className="bc-cc-flag" aria-hidden="true">
                            <i style={{ background: "#ff9933" }} />
                            <i style={{ background: "#f8fafc" }} />
                            <i style={{ background: "#138808" }} />
                          </div>
                          <div className="bc-cc-cat" style={{ color: accent }}>
                            {b.category || "Competition"}
                          </div>
                          <div className="bc-cc-title" style={{ color: ink }}>
                            {b.title}
                          </div>
                          {b.tagline ? (
                            <div className="bc-cc-tag" style={{ color: ink }}>
                              {b.tagline}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                    <div className="bc-face bc-inside" style={{ width: OPEN_W }} />
                  </div>

                  {/* Reading page */}
                  <div className="bc-face bc-page" style={{ transform: `translateZ(${sW / 2 - 1}px)` }}>
                    <div className="bc-page-inner">
                      <div className="bc-page-eyebrow">{b.status || b.category || "Competition"}</div>
                      <h3 className="bc-page-title">{b.title}</h3>
                      <div className="bc-page-rule" />
                      {b.description ? <p className="bc-page-desc">{b.description}</p> : null}
                      {b.href ? (
                        <Link href={b.href} onClick={(e) => e.stopPropagation()} className="bc-page-cta">
                          <span>{b.cta || "Explore brief"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : null}
                    </div>
                  </div>

                  <div
                    className="bc-face bc-back"
                    style={{ width: OPEN_W, background: b.color, transform: `rotateY(180deg) translateZ(${sW / 2}px)` }}
                  />

                  <div
                    className="bc-face bc-spine"
                    style={{ width: sW, left: -sW / 2, background: b.spineBg || b.color, color: ink }}
                  >
                    <span className="bc-spine-band bc-spine-band-top" style={{ background: accent }} />
                    <div className="bc-spine-text">{b.title}</div>
                    <span className="bc-spine-band bc-spine-band-bot" style={{ background: accent }} />
                  </div>

                  <div className="bc-face bc-pages bc-pages-right" style={{ width: sW, left: OPEN_W - sW / 2 }} />
                  <div className="bc-face bc-pages bc-pages-top" style={{ height: sW, top: -sW / 2 }} />
                  <div className="bc-face bc-pages bc-pages-bottom" style={{ height: sW, bottom: -sW / 2 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bc-bottom-bar">
        <div className="bc-progress">
          <div ref={progressRef} className="bc-progress-bar" />
        </div>
        <p className="bc-hint">
          {reading ? "Press Esc to return to the shelf" : "Drag or use arrows to browse · Click the centre book to open"}
        </p>
      </div>
    </div>
  );
});

export default BookCarousel3D;

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const CSS = `
.bc-root {
  --bc-shelf: 96px;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 460px;
  overflow: hidden;
  user-select: none;
  touch-action: pan-y;
  font-family: inherit;
}
.bc-tl, .bc-tr {
  position: absolute;
  top: 16px;
  z-index: 10;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(203,213,225,0.55);
}
.bc-tl { left: 24px; }
.bc-tr { right: 24px; }

/* overhead gallery light */
.bc-wall {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 34% 78% at 50% 0%, rgba(147,197,253,0.13), transparent 72%),
    radial-gradient(ellipse 90% 40% at 50% 100%, rgba(37,99,235,0.07), transparent 70%);
}

.bc-close {
  position: absolute;
  top: 16px;
  right: 20px;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 50%;
  background: rgba(2,9,26,0.8);
  backdrop-filter: blur(8px);
  color: #fff;
  cursor: pointer;
  z-index: 120;
  opacity: 0;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.35s ease, transform 0.35s ease, background-color 0.25s ease;
}
.bc-close:hover { transform: rotate(90deg); background: #fff; color: #02091a; }
.bc-close.visible { opacity: 1; pointer-events: auto; }

.bc-nav {
  position: absolute;
  top: calc(50% - 22px);
  z-index: 40;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(2,9,26,0.6);
  backdrop-filter: blur(10px);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, opacity 0.25s ease;
}
.bc-nav:hover:not(:disabled) { background: #fff; color: #02091a; border-color: #fff; }
.bc-nav:focus-visible { outline: 2px solid #3b82f6; outline-offset: 3px; }
.bc-nav:disabled { opacity: 0.2; cursor: default; }
.bc-nav-left { left: 16px; }
.bc-nav-right { right: 16px; }

/* floor line + soft pool of light under the centre book */
.bc-floor {
  position: absolute;
  left: 0;
  right: 0;
  bottom: var(--bc-shelf);
  height: 120px;
  transform: translateY(100%);
  pointer-events: none;
  background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0) 80%);
  border-top: 1px solid rgba(255,255,255,0.13);
  z-index: 0;
}
.bc-pool {
  position: absolute;
  left: 50%;
  bottom: var(--bc-shelf);
  width: 380px;
  height: 34px;
  transform: translate(-50%, 50%);
  pointer-events: none;
  background: radial-gradient(ellipse at center, rgba(0,0,0,0.65), transparent 70%);
  z-index: 0;
}

.bc-scene {
  position: absolute;
  inset: 0;
  perspective: 3200px;
  perspective-origin: 50% calc(100% - var(--bc-shelf));
  overflow: hidden;
}
.bc-track {
  position: absolute;
  bottom: var(--bc-shelf);
  left: 50%;
  transform-style: preserve-3d;
  transform-origin: bottom center;
  will-change: transform;
}

.bc-wrapper {
  position: absolute;
  bottom: 0;
  transform-style: preserve-3d;
  transform-origin: 50% 100%;
  will-change: transform;
  cursor: pointer;
}
.bc-book {
  position: relative;
  width: 240px;
  transform-style: preserve-3d;
  transform-origin: left center;
}

.bc-face {
  position: absolute;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.bc-hinge {
  position: absolute;
  width: 240px;
  height: 100%;
  top: 0;
  left: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
  will-change: transform;
}
.bc-front {
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border-radius: 1px 4px 4px 1px;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,0.07);
}
.bc-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.06;
  background-image: ${NOISE};
  background-size: 160px 160px;
}
.bc-crease {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 12px;
  width: 2px;
  pointer-events: none;
  background: linear-gradient(90deg, rgba(0,0,0,0.38), rgba(255,255,255,0.14));
  z-index: 3;
}
.bc-frame {
  position: absolute;
  inset: 12px 12px 12px 20px;
  border: 1px solid;
  opacity: calc(var(--co, 1) * 0.32);
  pointer-events: none;
  z-index: 2;
}
.bc-custom-cover {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  padding: 26px 24px 24px 32px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  opacity: var(--co, 1);
}
.bc-cc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bc-cc-brand {
  font-size: 7.5px;
  font-weight: 600;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  opacity: 0.7;
}
.bc-cc-badge {
  font-size: 7px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid;
  opacity: 0.9;
}
.bc-cc-visual {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 12px 0;
}
.bc-cc-plate {
  width: 100%;
  height: 98px;
  border-radius: 8px;
  padding: 10px 12px;
  box-sizing: border-box;
  background: rgba(248, 250, 252, 0.96);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.35), inset 0 0 0 1px rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
}
.bc-cc-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.bc-cc-monogram {
  font-size: 62px;
  font-weight: 300;
  letter-spacing: -0.05em;
  line-height: 1;
}
.bc-cc-foot { text-align: left; }
.bc-cc-flag {
  display: flex;
  gap: 2px;
  margin-bottom: 10px;
}
.bc-cc-flag i {
  display: block;
  width: 7px;
  height: 2px;
  border-radius: 1px;
  opacity: 0.9;
}
.bc-cc-cat {
  font-size: 7.5px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  margin-bottom: 5px;
}
.bc-cc-title {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.12;
}
.bc-cc-tag {
  margin-top: 6px;
  font-size: 9px;
  line-height: 1.4;
  opacity: 0.66;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.bc-inside {
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: #e6ebf5;
  transform: rotateY(180deg) translateZ(1px);
  background-image: linear-gradient(to right, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 12%);
}
.bc-page {
  width: 236px;
  height: calc(100% - 4px);
  top: 2px;
  left: 2px;
  background: #ffffff;
  box-sizing: border-box;
  box-shadow: inset -5px 0 12px rgba(2,9,26,0.06);
  border-radius: 1px 4px 4px 1px;
}
.bc-page-inner {
  text-align: left;
  padding: 26px 22px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  height: 100%;
  width: 100%;
  box-sizing: border-box;
}
.bc-page-eyebrow {
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #2563eb;
  margin-bottom: 10px;
}
.bc-page-title {
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #0b1b4a;
  margin: 0;
  line-height: 1.15;
}
.bc-page-rule {
  width: 24px;
  height: 2px;
  background: #2563eb;
  margin: 14px 0;
}
.bc-page-desc {
  font-size: 11.5px;
  line-height: 1.55;
  color: #475569;
  margin: 0 0 18px;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.bc-page-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: 999px;
  background: #0b1b4a;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease, gap 0.2s ease;
}
.bc-page-cta:hover { background: #2563eb; gap: 12px; }

.bc-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  background:
    linear-gradient(to right, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 10%, rgba(0,0,0,0.08) 95%, rgba(0,0,0,0.2) 100%),
    linear-gradient(160deg, rgba(255,255,255,0.1), rgba(255,255,255,0) 35%);
}

.bc-back { width: 240px; height: 100%; top: 0; left: 0; }

.bc-spine {
  width: 40px;
  height: 100%;
  top: 0;
  left: -20px;
  transform: rotateY(-90deg);
  box-shadow: inset 6px 0 10px rgba(255,255,255,0.1), inset -6px 0 12px rgba(0,0,0,0.4);
  position: relative;
}
.bc-spine-band {
  position: absolute;
  left: 24%;
  right: 24%;
  height: 1px;
  opacity: 0.65;
}
.bc-spine-band-top { top: 18px; }
.bc-spine-band-bot { bottom: 18px; }
.bc-spine-text {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transform: rotate(180deg);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  white-space: nowrap;
  padding: 34px 0;
  width: 100%;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bc-pages {
  background: #eaeef6;
  background-image: repeating-linear-gradient(to right, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 3px);
}
.bc-pages-right { width: 40px; height: 100%; top: 0; left: 220px; transform: rotateY(90deg); }
.bc-pages-top {
  width: 240px;
  height: 40px;
  left: 0;
  top: -20px;
  transform: rotateX(90deg);
  background-image: repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 3px);
}
.bc-pages-bottom {
  width: 240px;
  height: 40px;
  left: 0;
  bottom: -20px;
  transform: rotateX(-90deg);
  background-image: repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 3px);
}

.bc-bottom-bar {
  position: absolute;
  bottom: 14px;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  z-index: 20;
  pointer-events: none;
}
.bc-progress {
  width: 160px;
  height: 2px;
  border-radius: 999px;
  background: rgba(255,255,255,0.12);
  overflow: hidden;
}
.bc-progress-bar {
  height: 100%;
  width: 0%;
  background: #3b82f6;
  will-change: width;
}
.bc-hint {
  margin: 0;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(148,163,184,0.7);
  text-align: center;
  padding: 0 16px;
}

@media (max-width: 600px) {
  .bc-tl, .bc-tr { display: none; }
  .bc-nav { width: 38px; height: 38px; top: calc(50% - 40px); }
  .bc-nav-left { left: 8px; }
  .bc-nav-right { right: 8px; }
  .bc-scene { perspective: 2400px; }
  .bc-hint { letter-spacing: 0.08em; font-size: 9px; }
}
@media (prefers-reduced-motion: reduce) {
  .bc-close, .bc-nav, .bc-page-cta { transition: none !important; }
}
`;