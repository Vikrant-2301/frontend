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
import { useRouter, usePathname } from "next/navigation";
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
  Palette,
  Loader2,
} from "lucide-react";

// ─── Tour step definitions ────────────────────────────────────────────────────
// target: CSS selector pointing to a real DOM element (using data-tour-id attrs)
// type: 'spotlight' (highlights element) | 'modal' (full-screen overlay, no element)
// position: where the tooltip appears relative to the element: top | bottom | left | right

export const TOUR_STEPS = [
  {
    id: "welcome",
    type: "modal",
    path: "/",
    icon: Sparkles,
    iconColor: "#6366f1",
    iconBg: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    badge: "Welcome",
    badgeColor: "#6366f1",
    title: "Welcome to DiscoverArch! 🎉",
    subtitle: "Your architecture platform is ready.",
    body: "You've joined a global community of architects building portfolios, winning competitions, and publishing work — all free, forever. Let us give you a quick tour of everything you can do here.",
    cta: "Start Tour",
  },
  {
    id: "nav-blog",
    path: "/",
    target: "[data-tour-id='nav-blog']",
    type: "spotlight",
    position: "bottom",
    icon: PenLine,
    iconColor: "#ec4899",
    title: "Read & Write Blogs",
    body: "Explore insightful articles written by architects worldwide. Once you sign up, you can also publish your own architectural blogs and share your ideas with the community.",
    step: "01",
  },
  {
    id: "nav-resources",
    path: "/",
    target: "[data-tour-id='nav-resources']",
    type: "spotlight",
    position: "bottom",
    icon: Bookmark,
    iconColor: "#10b981",
    title: "Download Resources",
    body: "Access our library of high-quality architectural resources. Download CAD blocks, 3D models, textures, and templates to speed up your workflow.",
    step: "02",
  },
  {
    id: "nav-competitions",
    path: "/",
    target: "[data-tour-id='nav-competitions']",
    type: "spotlight",
    position: "bottom",
    icon: Trophy,
    iconColor: "#f59e0b",
    title: "Global Competitions",
    body: "Participate in international architecture competitions like ARCHITOPIA and Student Project Awards. Win cash prizes, get your work featured, and build your resume.",
    step: "03",
  },
  {
    id: "nav-featured",
    path: "/",
    target: "[data-tour-id='nav-featured']",
    type: "spotlight",
    position: "bottom",
    icon: LayoutDashboard,
    iconColor: "#38bdf8",
    title: "Featured Projects",
    body: "Check out the best projects curated from around the world. Get inspired by top architects and students.",
    step: "04",
  },
  {
    id: "nav-tools",
    path: "/",
    target: "[data-tour-id='nav-tools']",
    type: "spotlight",
    position: "bottom",
    icon: LayoutTemplate,
    iconColor: "#38bdf8",
    title: "Architectural Tools",
    body: "Discover our suite of free tools designed specifically for architects and students to help with design calculations, planning, and visualization.",
    step: "05",
  },
  {
    id: "nav-certificate",
    path: "/",
    target: "[data-tour-id='nav-certificate']",
    type: "spotlight",
    position: "bottom",
    icon: Star,
    iconColor: "#8b5cf6",
    title: "Download Certificates",
    body: "Participated in a competition? You can easily verify and download your participation or winning certificates from here to add to your CV.",
    step: "06",
  },
  {
    id: "nav-contact",
    path: "/",
    target: "[data-tour-id='nav-contact']",
    type: "spotlight",
    position: "bottom",
    icon: User,
    iconColor: "#64748b",
    title: "Get in Touch",
    body: "Have a question, need support, or want to collaborate? Our contact page is just a click away. We usually respond within 24 hours.",
    step: "07",
  },
  {
    id: "nav-auth",
    path: "/",
    target: "[data-tour-id='nav-auth']",
    type: "spotlight",
    position: "bottom",
    icon: Rocket,
    iconColor: "#10b981",
    title: "Join DiscoverArch",
    body: "Log in or sign up to unlock your personal dashboard, build your free portfolio, and start participating in competitions.",
    step: "08",
  },
  {
    id: "sidebar",
    path: "/dashboard",
    target: "[data-tour-id='sidebar']",
    type: "spotlight",
    position: "right",
    icon: LayoutDashboard,
    iconColor: "#38bdf8",
    title: "Your Dashboard",
    body: "Welcome to your personal command center! From here you can manage your portfolio, track competition submissions, view favorites, and update account settings.",
    step: "09",
  },
  {
    id: "stats-row",
    path: "/dashboard",
    target: "[data-tour-id='stats-row']",
    type: "spotlight",
    position: "bottom",
    icon: Star,
    iconColor: "#f59e0b",
    title: "Your Live Stats",
    body: "Keep track of your active projects, total competitions entered, and unread notifications at a glance. These update in real time.",
    step: "10",
  },
  {
    id: "portfolio-sidebar",
    path: "/dashboard/portfolio",
    target: "[data-tour-id='portfolio-sidebar']",
    type: "spotlight",
    position: "right",
    icon: Palette,
    iconColor: "#ec4899",
    title: "Portfolio Builder",
    body: "This is the Portfolio Builder. Use the left sidebar to navigate between your Bio, Experience, Education, and Projects. You can customize your theme and layout here.",
    step: "11",
  },
  {
    id: "portfolio-content",
    path: "/dashboard/portfolio",
    target: "[data-tour-id='portfolio-content']",
    type: "spotlight",
    position: "left",
    icon: PenLine,
    iconColor: "#6366f1",
    title: "Edit Content",
    body: "This central area is where you add your details. Fill it out completely—studios and competition juries often look at your DiscoverArch portfolio when evaluating your work.",
    step: "12",
  },
  {
    id: "done",
    type: "modal",
    path: "/dashboard",
    icon: CheckCircle2,
    iconColor: "#10b981",
    iconBg: "linear-gradient(135deg,#10b981,#34d399)",
    badge: "All Set!",
    badgeColor: "#10b981",
    title: "You're ready to go! 🚀",
    subtitle: "Your DiscoverArch journey begins now.",
    body: "That's everything! Start by building your portfolio, exploring competitions, or reading some blogs. We're excited to see what you create.",
    cta: null,
    actions: [
      { label: "Build My Portfolio", href: "/dashboard/portfolio", color: "#6366f1", icon: LayoutTemplate },
      { label: "Browse Competitions", href: "/competitions", color: "#f59e0b", icon: Trophy },
    ],
  },
  {
    id: "unauth-done",
    type: "modal",
    path: "/",
    icon: Rocket,
    iconColor: "#6366f1",
    iconBg: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    badge: "Next Step",
    badgeColor: "#6366f1",
    title: "Unlock Your Dashboard 🔓",
    subtitle: "Sign up for free",
    body: "To see the personalized dashboard and start building your portfolio, you'll need to create an account. It takes less than 30 seconds!",
    cta: null,
    actions: [
      { label: "Sign Up Now", href: "/auth/signup", color: "#6366f1", icon: User },
      { label: "Log In", href: "/auth/login", color: "#10b981", icon: LayoutDashboard },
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
  
  const rect = el.getBoundingClientRect();
  // Only scroll if the element is mostly off-screen
  const isVisible = rect.top < window.innerHeight - 100 && rect.bottom > 100;
  
  if (!isVisible) {
    el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
  }
}

function computeTooltipPosition(rect, position, defaultTooltipW = 320, tooltipH = 200) {
  if (!rect) return { top: "50%", left: "50%", transform: "translate(-50%,-50%)" };

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const gap = 20;

  const tooltipW = Math.min(defaultTooltipW, vw - 32);
  let style = {};

  let pos = position;
  if (vw < 768 && (pos === "left" || pos === "right")) {
    pos = "bottom";
  }

  switch (pos) {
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
        width: "min(300px, calc(100vw - 32px))",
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
              <div className="flex flex-wrap items-center gap-2 justify-center">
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

// ─── Internal Tour Engine ──────────────────────────────────────────────────────

function TourEngine({ user, onClose }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState(null);
  const [posStyle, setPosStyle] = useState({});
  const [isNavigating, setIsNavigating] = useState(false);
  const rafRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  // Filter out steps based on auth status and screen size
  const filteredSteps = TOUR_STEPS.filter((s) => {
    if (!user && (s.path === "/dashboard" || s.path === "/dashboard/portfolio" || s.id === "done")) return false;
    if (user && (s.id === "unauth-done" || s.id === "nav-auth")) return false;
    
    // In mobile view, directly start from dashboard steps (skip nav menu steps)
    if (typeof window !== "undefined" && window.innerWidth < 1280) {
      if (s.id.startsWith("nav-")) return false;
    }
    
    return true;
  });

  const step = filteredSteps[stepIndex];
  const isModal = step?.type === "modal";
  const totalSteps = filteredSteps.length;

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

  // Cross-page navigation and recompute on step change
  useEffect(() => {
    if (!step) return;

    // Immediately clear rect so the tooltip doesn't linger in the old position
    setRect(null);
    setPosStyle({});
    
    // Check if we need to navigate to a different page for this step
    const isExactMatch = pathname === step.path;
    const isSubPath = step.path !== "/" && pathname.startsWith(step.path);
    if (step.path && !isExactMatch && !isSubPath) {
      setIsNavigating(true);
      router.push(step.path);
      return; // Will re-run when pathname changes
    }
    
    setIsNavigating(false);

    if (!isModal && step.target) {
      // Use robust polling to wait for the element to appear in DOM
      // This handles dashboard data loading delays
      let attempts = 0;
      const poll = setInterval(() => {
        // Keep ensuring mobile nav is open while searching for a nav element
        if (typeof window !== "undefined" && window.innerWidth < 1280 && step.id.startsWith("nav-")) {
          window.dispatchEvent(new Event("openMobileNav"));
        }
        
        const el = document.querySelector(step.target);
        if (el || attempts > 20) { // Max 5 seconds
          clearInterval(poll);
          if (el) {
            scrollToElement(step.target);
            setTimeout(() => {
              computeLayout();
            }, 300);
          }
        }
        attempts++;
      }, 250);
      return () => clearInterval(poll);
    }
  }, [stepIndex, isModal, step, pathname, router, computeLayout]);

  // When on mobile, automatically close the nav menu when moving past the nav steps
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1280 && step) {
      if (step.id.startsWith("nav-")) {
        window.dispatchEvent(new Event("openMobileNav"));
      } else if (step.id !== "welcome") {
        window.dispatchEvent(new Event("closeMobileNav"));
      }
    }
  }, [step]);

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

  if (!step) return null;

  return (
    <AnimatePresence mode="wait">
      {/* If we are navigating, just show the dark overlay without the mask */}
      {isNavigating ? (
         <motion.div
           key="navigating-overlay"
           className="fixed inset-0 z-[9990] flex flex-col items-center justify-center"
           style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(4px)" }}
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
         >
           <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
           <p className="text-white font-medium tracking-wide">Navigating to next step...</p>
         </motion.div>
      ) : (
        <>
          {/* ── Overlay / Spotlight ── */}
          <SpotlightOverlay key={`overlay-${step.id}`} rect={isModal ? null : rect} onClick={undefined} />

          {/* ── Step Content ── */}
          {isModal ? (
            <ModalStep
              key={`modal-${step.id}`}
              step={step}
              stepIndex={stepIndex}
              totalSteps={totalSteps}
              onNext={goNext}
              onSkip={onClose}
            />
          ) : (
            rect && (
              <TooltipCard
                key={`tooltip-${step.id}`}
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
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Main GlobalTour Component ──────────────────────────────────────────────────

export default function GlobalTour({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Listen for manual trigger event
  useEffect(() => {
    const handleStart = () => setIsOpen(true);
    window.addEventListener("startGlobalTour", handleStart);
    return () => window.removeEventListener("startGlobalTour", handleStart);
  }, []);

  // Check for auto-start (?new=true or first visit)
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const params = new URLSearchParams(window.location.search);
    const isNew = params.get("new") === "true";
    const globalSeen = localStorage.getItem("da_global_tour_seen") === "true";

    // Auto-start for new signups
    if (isNew && !globalSeen) {
      const t = setTimeout(() => setIsOpen(true), 800);
      return () => clearTimeout(t);
    }
  }, [pathname]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    localStorage.setItem("da_global_tour_seen", "true");
    
    // Clean up URL param if present
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (url.searchParams.has("new")) {
        url.searchParams.delete("new");
        window.history.replaceState({}, "", url.toString());
      }
    }
  }, []);

  if (!isOpen) return null;

  return <TourEngine user={user} onClose={handleClose} />;
}
