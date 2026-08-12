"use client";

/**
 * SiteTour.jsx
 * Interactive spotlight tour — highlights actual DOM elements on the page,
 * shows positioned tooltips, and walks the user through the real UI.
 */

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useLayoutEffect,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  X,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  LayoutTemplate,
  Trophy,
  LayoutDashboard,
  User,
  FileUp,
  Bookmark,
  Settings,
  Bell,
  Star,
  Heart,
  PenLine,
  Globe,
  Rocket,
  CheckCircle2,
  ChevronRight,
  Play,
} from "lucide-react";

// ─── Tour step definitions ────────────────────────────────────────────────────
// target: CSS selector pointing to a real DOM element (using data-tour-id attrs)
// type: 'spotlight' (highlights element) | 'modal' (full-screen overlay, no element)
// position: where the tooltip appears relative to the element: top | bottom | left | right

export const TOUR_STEPS = [
  {
    id: "welcome",
    type: "modal",
    icon: Sparkles,
    iconColor: "#6366f1",
    iconBg: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    badge: "Welcome",
    badgeColor: "#6366f1",
    title: "Welcome to DiscoverArch! 🎉",
    subtitle: "Your architecture platform is ready.",
    body: "You've joined 5,000+ architects & students building portfolios, winning competitions, and publishing work — all free, forever. Let us give you a 90-second tour of everything you can do here.",
    cta: "Start Tour",
  },
  {
    id: "sidebar",
    target: "[data-tour-id='sidebar']",
    type: "spotlight",
    position: "right",
    icon: LayoutDashboard,
    iconColor: "#38bdf8",
    title: "Your Navigation Hub",
    body: "The left sidebar is your command center. From here you can jump between your dashboard, portfolio, submissions, favorites, and account settings — all in one click.",
    step: "01",
  },
  {
    id: "sidebar-portfolio",
    target: "[data-tour-id='sidebar-portfolio']",
    type: "spotlight",
    position: "right",
    icon: LayoutTemplate,
    iconColor: "#10b981",
    title: "My Portfolio",
    body: "This is where your portfolio lives. Click here to add projects, upload drawings and renders, and publish your portfolio to a free custom URL — visible to studios and juries worldwide.",
    step: "02",
    highlight: true,
  },
  {
    id: "sidebar-submissions",
    target: "[data-tour-id='sidebar-submissions']",
    type: "spotlight",
    position: "right",
    icon: FileUp,
    iconColor: "#f59e0b",
    title: "My Submissions",
    body: "Track all your competition entries here. See submission status, jury feedback, and results. Everything is organized chronologically so you never miss an update.",
    step: "03",
  },
  {
    id: "tour-hero",
    target: "[data-tour-id='dashboard-hero']",
    type: "spotlight",
    position: "bottom",
    icon: LayoutDashboard,
    iconColor: "#6366f1",
    title: "Your Dashboard Home",
    body: "This hero area shows your personalized greeting, today's date, and quick-action buttons. You can also relaunch this tour anytime from the 'Take Tour' button here.",
    step: "04",
  },
  {
    id: "stats-row",
    target: "[data-tour-id='stats-row']",
    type: "spotlight",
    position: "bottom",
    icon: Star,
    iconColor: "#f59e0b",
    title: "Your Stats at a Glance",
    body: "These cards show your live stats — active projects, competitions entered, unread notifications, and saved favorites. They update in real time as you use the platform.",
    step: "05",
  },
  {
    id: "competitions-card",
    target: "[data-tour-id='competitions-card']",
    type: "spotlight",
    position: "top",
    icon: Trophy,
    iconColor: "#f59e0b",
    title: "My Competitions",
    body: "See all competitions you've entered, their deadlines, and current status. Click 'Browse' to explore new opportunities — DiscoverArch runs several global competitions each year.",
    step: "06",
  },
  {
    id: "notifications-card",
    target: "[data-tour-id='notifications-card']",
    type: "spotlight",
    position: "left",
    icon: Bell,
    iconColor: "#ec4899",
    title: "Notifications & Calendar",
    body: "Stay updated with personalized notifications about competition results, new blog posts, and platform updates. The calendar card tracks upcoming deadlines so you never miss one.",
    step: "07",
  },
  {
    id: "quick-links",
    target: "[data-tour-id='quick-links']",
    type: "spotlight",
    position: "left",
    icon: Bookmark,
    iconColor: "#8b5cf6",
    title: "Quick Links",
    body: "Jump to your Profile, Submissions, and Favorites from here. Keep your profile photo and bio up to date — juries and studios look at your profile when reviewing submissions.",
    step: "08",
  },
  {
    id: "done",
    type: "modal",
    icon: Rocket,
    iconColor: "#10b981",
    iconBg: "linear-gradient(135deg,#10b981,#34d399)",
    badge: "All Set!",
    badgeColor: "#10b981",
    title: "You're ready to go! 🚀",
    subtitle: "Your DiscoverArch account is live.",
    body: "That's everything! Start by building your portfolio, exploring competitions, or just browsing the platform. We're excited to have you here.",
    cta: null,
    actions: [
      { label: "Build My Portfolio", href: "/dashboard/portfolio", color: "#6366f1", icon: LayoutTemplate },
      { label: "Browse Competitions", href: "/competitions", color: "#f59e0b", icon: Trophy },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const PADDING = 12; // px padding around spotlight element

function getElementRect(selector) {
  if (!selector || typeof document === "undefined") return null;
  const el = document.querySelector(selector);
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  return {
    x: rect.x - PADDING,
    y: rect.y - PADDING,
    width: rect.width + PADDING * 2,
    height: rect.height + PADDING * 2,
    el,
  };
}

function scrollToElement(selector) {
  if (!selector || typeof document === "undefined") return;
  const el = document.querySelector(selector);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
}

function computeTooltipPosition(rect, position, tooltipW = 320, tooltipH = 200) {
  if (!rect) return { top: "50%", left: "50%", transform: "translate(-50%,-50%)" };

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const gap = 20;

  let style = {};

  switch (position) {
    case "right": {
      let left = rect.x + rect.width + gap;
      let top = rect.y + rect.height / 2 - tooltipH / 2;
      // Clamp to viewport
      if (left + tooltipW > vw - 16) left = rect.x - tooltipW - gap;
      if (top < 16) top = 16;
      if (top + tooltipH > vh - 16) top = vh - tooltipH - 16;
      style = { top: `${top}px`, left: `${left}px` };
      break;
    }
    case "left": {
      let left = rect.x - tooltipW - gap;
      let top = rect.y + rect.height / 2 - tooltipH / 2;
      if (left < 16) left = rect.x + rect.width + gap;
      if (top < 16) top = 16;
      if (top + tooltipH > vh - 16) top = vh - tooltipH - 16;
      style = { top: `${top}px`, left: `${left}px` };
      break;
    }
    case "bottom": {
      let top = rect.y + rect.height + gap;
      let left = rect.x + rect.width / 2 - tooltipW / 2;
      if (top + tooltipH > vh - 16) top = rect.y - tooltipH - gap;
      if (left < 16) left = 16;
      if (left + tooltipW > vw - 16) left = vw - tooltipW - 16;
      style = { top: `${top}px`, left: `${left}px` };
      break;
    }
    case "top":
    default: {
      let top = rect.y - tooltipH - gap;
      let left = rect.x + rect.width / 2 - tooltipW / 2;
      if (top < 16) top = rect.y + rect.height + gap;
      if (left < 16) left = 16;
      if (left + tooltipW > vw - 16) left = vw - tooltipW - 16;
      style = { top: `${top}px`, left: `${left}px` };
      break;
    }
  }

  return style;
}

// ─── SVG Spotlight Overlay ────────────────────────────────────────────────────

const SpotlightOverlay = ({ rect, onClick }) => {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1920;
  const vh = typeof window !== "undefined" ? window.innerHeight : 1080;

  if (!rect) {
    return (
      <div
        className="fixed inset-0 z-[9990]"
        style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(2px)" }}
        onClick={onClick}
      />
    );
  }

  const rx = Math.min(rect.x, vw);
  const ry = Math.min(rect.y, vh);
  const rw = Math.min(rect.width, vw - rx);
  const rh = Math.min(rect.height, vh - ry);

  return (
    <motion.svg
      key={`${rx}-${ry}-${rw}-${rh}`}
      className="fixed inset-0 z-[9990] pointer-events-none"
      style={{ width: "100vw", height: "100vh" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <defs>
        <mask id="tour-spotlight-mask">
          <rect width="100%" height="100%" fill="white" />
          <motion.rect
            initial={{ x: rx + rw / 2, y: ry + rh / 2, width: 0, height: 0, rx: 12 }}
            animate={{ x: rx, y: ry, width: rw, height: rh, rx: 14 }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            fill="black"
          />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="rgba(0,0,0,0.72)"
        mask="url(#tour-spotlight-mask)"
      />
      {/* Animated ring around the spotlight */}
      <motion.rect
        initial={{ x: rx + rw / 2, y: ry + rh / 2, width: 0, height: 0, rx: 12 }}
        animate={{ x: rx, y: ry, width: rw, height: rh, rx: 14 }}
        transition={{ type: "spring", stiffness: 280, damping: 30 }}
        fill="none"
        stroke="#6366f1"
        strokeWidth="2"
        strokeDasharray="6 4"
        opacity="0.7"
      />
    </motion.svg>
  );
};

// ─── Tooltip Card ─────────────────────────────────────────────────────────────

const TooltipCard = ({ step, stepIndex, totalSteps, onNext, onPrev, onSkip, posStyle }) => {
  const Icon = step.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;

  return (
    <motion.div
      key={stepIndex}
      initial={{ opacity: 0, scale: 0.88, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -6 }}
      transition={{ type: "spring", stiffness: 340, damping: 30 }}
      className="fixed z-[9999] bg-white rounded-2xl shadow-2xl pointer-events-auto"
      style={{
        width: "300px",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.07), 0 20px 60px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.1)",
        ...posStyle,
      }}
    >
      {/* Top accent bar */}
      <div className="h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg,#6366f1,#8b5cf6,#ec4899)" }} />

      <div className="p-4">
        {/* Step indicator + skip */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center"
              style={{ background: step.iconColor + "18", border: `1px solid ${step.iconColor}30` }}
            >
              <Icon size={12} style={{ color: step.iconColor }} />
            </div>
            <span className="text-[9px] font-black tracking-[0.2em] uppercase text-slate-400">
              Step {stepIndex} / {totalSteps - 2}
            </span>
          </div>
          <button
            onClick={onSkip}
            className="text-[9px] font-semibold text-slate-400 hover:text-slate-600 transition-colors px-1.5 py-0.5 rounded"
          >
            Skip tour
          </button>
        </div>

        {/* Title */}
        <h3 className="text-[14.5px] font-black text-slate-900 leading-tight mb-1.5">
          {step.title}
        </h3>

        {/* Body */}
        <p className="text-[11px] text-slate-500 leading-[1.65] mb-4">
          {step.body}
        </p>

        {/* Progress dots */}
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: totalSteps - 2 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === stepIndex - 1 ? 16 : 5,
                background: i === stepIndex - 1 ? "#6366f1" : i < stepIndex - 1 ? "#a5b4fc" : "#e2e8f0",
              }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              className="h-1 rounded-full"
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {!isFirst && (
            <button
              onClick={onPrev}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300 transition-all"
            >
              <ArrowLeft size={11} /> Back
            </button>
          )}
          <button
            onClick={onNext}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
              boxShadow: "0 4px 12px rgba(99,102,241,0.35)",
            }}
          >
            {isLast ? "Finish" : "Next"} <ArrowRight size={11} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Modal Step (Welcome / Done) ──────────────────────────────────────────────

const ModalStep = ({ step, stepIndex, totalSteps, onNext, onSkip }) => {
  const Icon = step.icon;
  const isWelcome = stepIndex === 0;

  return (
    <motion.div
      key={`modal-${stepIndex}`}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: -16 }}
        transition={{ type: "spring", stiffness: 280, damping: 26, delay: 0.05 }}
        className="relative bg-white rounded-3xl overflow-hidden"
        style={{
          width: "min(480px,96vw)",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.06), 0 32px 100px rgba(0,0,0,0.28), 0 8px 24px rgba(0,0,0,0.1)",
        }}
      >
        {/* Top gradient bar */}
        <div className="h-1.5" style={{ background: "linear-gradient(90deg,#6366f1,#8b5cf6,#ec4899,#f59e0b)" }} />

        {/* Skip button */}
        {isWelcome && (
          <button
            onClick={onSkip}
            className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center transition-all"
            style={{ background: "rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.08)" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,0,0,0.12)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.06)"; }}
            aria-label="Skip tour"
          >
            <X size={12} className="text-slate-500" />
          </button>
        )}

        <div className="px-8 py-8 flex flex-col items-center text-center">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.15 }}
            className="mb-5"
          >
            <div
              className="w-18 h-18 rounded-2xl flex items-center justify-center relative"
              style={{
                width: 72,
                height: 72,
                background: step.iconBg,
                boxShadow: `0 16px 40px ${step.iconColor}40`,
              }}
            >
              <Icon size={34} className="text-white" />
              <div
                className="absolute inset-0 rounded-2xl animate-pulse opacity-20"
                style={{ background: step.iconBg }}
              />
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-[0.2em] uppercase mb-3"
            style={{
              background: step.iconColor + "14",
              color: step.iconColor,
              border: `1px solid ${step.iconColor}25`,
            }}
          >
            <CheckCircle2 size={9} />
            {step.badge}
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-2xl font-black text-slate-900 leading-[1.2] mb-2"
          >
            {step.title}
          </motion.h2>

          {/* Subtitle */}
          {step.subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3"
            >
              {step.subtitle}
            </motion.p>
          )}

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="text-[13px] text-slate-500 leading-relaxed max-w-sm"
          >
            {step.body}
          </motion.p>

          {/* Feature pills (Welcome step only) */}
          {isWelcome && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
              className="flex flex-wrap items-center justify-center gap-2 mt-4 mb-2"
            >
              {[
                { icon: Globe, text: "Free Forever" },
                { icon: LayoutTemplate, text: "Portfolio Builder" },
                { icon: Trophy, text: "Competitions" },
                { icon: PenLine, text: "Publish Articles" },
              ].map(({ icon: Ic, text }, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold text-slate-600"
                  style={{ background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.07)" }}
                >
                  <Ic size={9} className="text-indigo-500" />
                  {text}
                </div>
              ))}
            </motion.div>
          )}

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
            className="mt-5 w-full flex flex-col gap-2.5"
          >
            {step.cta ? (
              /* Welcome — single Start Tour button */
              <div className="flex items-center gap-2 justify-center">
                <button
                  onClick={onSkip}
                  className="px-4 py-2.5 rounded-xl text-[12px] font-semibold text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300 transition-all"
                >
                  Skip tour
                </button>
                <button
                  onClick={onNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold text-white transition-all hover:-translate-y-0.5"
                  style={{
                    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                    boxShadow: "0 6px 20px rgba(99,102,241,0.38)",
                  }}
                >
                  <Play size={13} fill="white" /> {step.cta}
                </button>
              </div>
            ) : (
              /* Done — CTA links */
              <>
                {step.actions?.map((action, i) => (
                  <Link
                    key={i}
                    href={action.href}
                    onClick={onSkip}
                    className="group flex items-center gap-3 px-4 py-3 rounded-xl border transition-all hover:-translate-y-0.5"
                    style={{
                      background: i === 0 ? `linear-gradient(135deg,${action.color},${action.color}cc)` : "white",
                      border: i === 0 ? "none" : "1px solid #e2e8f0",
                      boxShadow: i === 0 ? `0 6px 20px ${action.color}35` : "none",
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        background: i === 0 ? "rgba(255,255,255,0.2)" : action.color + "18",
                      }}
                    >
                      <action.icon size={15} style={{ color: i === 0 ? "white" : action.color }} />
                    </div>
                    <span
                      className="text-[13px] font-bold"
                      style={{ color: i === 0 ? "white" : "#1e293b" }}
                    >
                      {action.label}
                    </span>
                    <ArrowRight
                      size={13}
                      className="ml-auto group-hover:translate-x-0.5 transition-transform"
                      style={{ color: i === 0 ? "rgba(255,255,255,0.7)" : "#94a3b8" }}
                    />
                  </Link>
                ))}
                <button
                  onClick={onSkip}
                  className="text-[11.5px] font-semibold text-slate-400 hover:text-slate-600 transition-colors mt-1"
                >
                  Explore dashboard on my own →
                </button>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Main SiteTour Component ──────────────────────────────────────────────────

export default function SiteTour({ userName, onClose }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState(null);
  const [posStyle, setPosStyle] = useState({});
  const rafRef = useRef(null);

  const step = TOUR_STEPS[stepIndex];
  const isModal = step.type === "modal";
  const totalSteps = TOUR_STEPS.length;

  // Compute spotlight rect and tooltip position for current step
  const computeLayout = useCallback(() => {
    if (isModal || !step.target) {
      setRect(null);
      setPosStyle({});
      return;
    }

    const r = getElementRect(step.target);
    setRect(r);

    if (r) {
      const ps = computeTooltipPosition(r, step.position || "bottom", 300, 220);
      setPosStyle(ps);
    }
  }, [isModal, step.target, step.position]);

  // Recompute on step change (after scroll)
  useEffect(() => {
    if (!isModal && step.target) {
      scrollToElement(step.target);
      // Wait for scroll to settle before measuring
      const t = setTimeout(() => {
        computeLayout();
      }, 420);
      return () => clearTimeout(t);
    } else {
      setRect(null);
      setPosStyle({});
    }
  }, [stepIndex, isModal, step.target, computeLayout]);

  // Keep rect updated on resize / scroll
  useEffect(() => {
    const update = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(computeLayout);
    };
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [computeLayout]);

  // Lock body scroll only on modal steps
  useEffect(() => {
    if (isModal) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isModal]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "Enter") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [stepIndex]);

  const goNext = useCallback(() => {
    if (stepIndex < totalSteps - 1) setStepIndex((s) => s + 1);
    else onClose();
  }, [stepIndex, totalSteps, onClose]);

  const goPrev = useCallback(() => {
    if (stepIndex > 0) setStepIndex((s) => s - 1);
  }, [stepIndex]);

  return (
    <AnimatePresence mode="wait">
      {/* ── Overlay / Spotlight ── */}
      <SpotlightOverlay key={`overlay-${stepIndex}`} rect={isModal ? null : rect} onClick={undefined} />

      {/* ── Step Content ── */}
      {isModal ? (
        <ModalStep
          key={`modal-${stepIndex}`}
          step={step}
          stepIndex={stepIndex}
          totalSteps={totalSteps}
          onNext={goNext}
          onSkip={onClose}
        />
      ) : (
        rect && (
          <TooltipCard
            key={`tooltip-${stepIndex}`}
            step={step}
            stepIndex={stepIndex}
            totalSteps={totalSteps}
            onNext={goNext}
            onPrev={goPrev}
            onSkip={onClose}
            posStyle={posStyle}
          />
        )
      )}
    </AnimatePresence>
  );
}
