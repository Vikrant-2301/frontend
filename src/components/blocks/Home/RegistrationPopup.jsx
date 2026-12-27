"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, ArrowRight, Loader2, Check } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const WINNER_DATE = new Date("2027-01-31T23:59:59+05:30").getTime();
const POLL_VOTED_KEY = "da_sh2_poll_voted_v1";

// `id` is what gets sent to the API, so keep these values unchanged.
const THEME_OPTIONS = [
  { id: "Adaptive Reuse & Heritage", sub: "Transform historic structures" },
  { id: "Sustainable Urban Housing", sub: "Net-zero community living" },
  { id: "Micro-Living & Tiny Spaces", sub: "High-efficiency compact homes" },
  { id: "Climate-Resilient Coastal", sub: "Flood & heat adaptive design" },
  { id: "Eco-Pavilion & Landscape", sub: "Biophilic civic installations" },
  { id: "Open Thesis / Wildcard", sub: "Any bold spatial manifesto" },
];

const ROLES = ["Student", "Young Architect", "Studio / Team", "Enthusiast"];

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#02091a]";

const FIELD =
  "h-11 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 text-base text-white outline-none transition-colors placeholder:text-slate-500 focus:border-blue-400/60 focus:bg-white/[0.05] sm:text-sm";

function getCountdown() {
  const diff = Math.max(0, WINNER_DATE - Date.now());
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
  };
}

// Escape to close, keep keyboard focus inside, and stop the page scrolling behind.
function useDialogBehaviour(ref, onClose) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeRef.current?.();
      if (e.key !== "Tab" || !ref.current) return;

      const items = ref.current.querySelectorAll(
        "a[href], button:not([disabled]), input:not([disabled])"
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || active === ref.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [ref]);
}

// Architectural line drawing: three nested arches on a ground line.
function Arches() {
  return (
    <svg
      viewBox="0 0 320 175"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      aria-hidden="true"
      className="mx-auto hidden w-full max-w-[250px] text-blue-400/45 lg:block [@media(max-height:720px)]:!hidden"
    >
      {[
        "M40 165V105a120 120 0 0 1 240 0v60",
        "M70 165V105a90 90 0 0 1 180 0v60",
        "M100 165V105a60 60 0 0 1 120 0v60",
      ].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.15 + i * 0.14, ease: "easeInOut" }}
        />
      ))}
      <path d="M8 165h304" />
      <path d="M160 0v165" strokeDasharray="2 5" />
      <circle cx="160" cy="105" r="3.5" fill="currentColor" />
    </svg>
  );
}

export default function RegistrationPopup({ onClose }) {
  const { user } = useAuth();
  const [selectedTheme, setSelectedTheme] = useState(THEME_OPTIONS[0].id);
  const [customIdea, setCustomIdea] = useState("");
  const [roleType, setRoleType] = useState(ROLES[0]);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [summary, setSummary] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const dialogRef = useRef(null);

  useDialogBehaviour(dialogRef, onClose);

  useEffect(() => {
    if (user?.email) setEmail(user.email);
  }, [user?.email]);

  useEffect(() => {
    try {
      if (localStorage.getItem(POLL_VOTED_KEY) === "true") {
        fetch("/api/competition-poll?summary=true")
          .then((r) => r.json())
          .then((d) => {
            if (d?.breakdown) {
              setSummary(d);
              setSubmitted(true);
            }
          })
          .catch(() => {});
      }
    } catch {}
  }, []);

  useEffect(() => {
    const tick = () => setCountdown(getCountdown());
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTheme) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/competition-poll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selectedTheme, customIdea, roleType, email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit vote");
      setSummary(data.summary);
      setSubmitted(true);
      try {
        localStorage.setItem(POLL_VOTED_KEY, "true");
      } catch {}
      toast.success("Vote recorded! Thanks for shaping our next competition.");
    } catch (err) {
      toast.error(err.message || "Failed to submit vote");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[#02091a]/75 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="poll-popup-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`${spaceGrotesk.className} relative flex max-h-[94dvh] w-full max-w-[980px] flex-col overflow-hidden rounded-t-[28px] border border-white/15 bg-[#02091a] text-white shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)] outline-none sm:rounded-[28px] lg:h-[650px]`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className={`absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-300 backdrop-blur-md transition hover:rotate-90 hover:bg-white hover:text-[#02091a] ${FOCUS}`}
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden">
          {/* Left Panel: Results Announcement + Architectural Grid & Glow */}
          <aside className="relative flex flex-col justify-between gap-6 overflow-hidden border-b border-white/10 bg-[#030d24] px-6 pb-7 pt-8 text-center sm:px-9 lg:col-span-5 lg:border-b-0 lg:border-r lg:overflow-y-auto lg:py-9">
            {/* Subtle Architectural Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            {/* Ambient Cobalt Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, transparent 70%)",
                filter: "blur(36px)",
              }}
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-950/50 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200">
                  The Social Hub 2.0
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight leading-[1.12] text-white lg:text-[36px]">
                Winners announced
                <span className="mt-1 block bg-gradient-to-r from-blue-300 via-sky-200 to-blue-400 bg-clip-text text-transparent">
                  31 January 2027
                </span>
              </h2>

              <p className="mx-auto mt-3.5 max-w-sm text-[13px] leading-relaxed text-slate-400">
                Our global jury is evaluating all shortlisted entries. Official
                results, ₹20,000 prize awards, and the digital publication go
                live on January 31, 2027.
              </p>
            </div>

            <div className="relative z-10">
              <Arches />
            </div>

            <div className="relative z-10">
              {countdown?.done ? (
                <p className="text-lg font-medium text-blue-300">
                  Results day has arrived
                </p>
              ) : (
                <dl className="grid grid-cols-3 gap-2.5 max-w-[290px] mx-auto">
                  {[
                    ["Days", countdown?.days],
                    ["Hours", countdown?.hours],
                    ["Mins", countdown?.mins],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-col-reverse rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-3 backdrop-blur-md"
                    >
                      <dt className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                        {label}
                      </dt>
                      <dd className="text-3xl font-semibold tabular-nums text-white">
                        {value === undefined ? "–" : String(value).padStart(2, "0")}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-4 text-xs text-slate-400">
                11:59 PM IST ·{" "}
                <Link
                  href="/competitions/socialhub-2"
                  onClick={onClose}
                  className="font-medium text-blue-300 underline decoration-blue-400/40 underline-offset-4 hover:text-white hover:decoration-white"
                >
                  View timeline
                </Link>
              </p>
            </div>
          </aside>

          {/* Right Panel: Community Poll */}
          <div className="relative lg:col-span-7 lg:min-h-0 lg:overflow-y-auto bg-[#02091a]">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="poll-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex min-h-full flex-col"
                >
                  <div className="flex-1 px-6 pb-4 pt-8 sm:px-9 lg:pt-9">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-blue-400">
                      Community poll · Next edition
                    </p>
                    <h3
                      id="poll-popup-title"
                      className="mt-2.5 max-w-md text-balance text-2xl font-semibold tracking-tight leading-tight text-white sm:text-[28px]"
                    >
                      What competition should we host next?
                    </h3>

                    <fieldset className="mt-5">
                      <legend className="sr-only">Choose a theme</legend>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {THEME_OPTIONS.map((opt) => {
                          const active = selectedTheme === opt.id;
                          return (
                            <label
                              key={opt.id}
                              className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 transition-all ${
                                active
                                  ? "border-blue-400/60 bg-blue-500/15 shadow-[0_0_24px_rgba(37,99,235,0.18)]"
                                  : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]"
                              }`}
                            >
                              <input
                                type="radio"
                                name="theme"
                                value={opt.id}
                                checked={active}
                                onChange={() => setSelectedTheme(opt.id)}
                                className="peer sr-only"
                              />
                              <span className="min-w-0 flex-1">
                                <span
                                  className={`block text-sm font-medium transition-colors ${
                                    active ? "text-white" : "text-slate-200"
                                  }`}
                                >
                                  {opt.id}
                                </span>
                                <span className="block text-[11.5px] text-slate-400">
                                  {opt.sub}
                                </span>
                              </span>
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                                  active
                                    ? "border-blue-400 bg-blue-500 text-white"
                                    : "border-white/20 bg-transparent text-transparent"
                                }`}
                              >
                                <Check className="h-3 w-3" strokeWidth={2.5} />
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset className="mt-5">
                      <legend className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                        I am a
                      </legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {ROLES.map((role) => {
                          const active = roleType === role;
                          return (
                            <label key={role} className="cursor-pointer">
                              <input
                                type="radio"
                                name="role"
                                value={role}
                                checked={active}
                                onChange={() => setRoleType(role)}
                                className="peer sr-only"
                              />
                              <span
                                className={`block rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                                  active
                                    ? "border-blue-400/60 bg-blue-500/20 text-white"
                                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                                }`}
                              >
                                {role}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        aria-label="Suggest a brief or topic (optional)"
                        value={customIdea}
                        onChange={(e) => setCustomIdea(e.target.value)}
                        placeholder="Suggest a topic (optional)"
                        className={FIELD}
                      />
                      <input
                        type="email"
                        aria-label="Email for early alert (optional)"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email for early alert (optional)"
                        className={FIELD}
                      />
                    </div>
                  </div>

                  <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-white/10 bg-[#02091a]/95 px-6 py-4 backdrop-blur-md sm:px-9">
                    <button
                      type="button"
                      onClick={onClose}
                      className={`text-sm text-slate-400 transition-colors hover:text-white ${FOCUS}`}
                    >
                      Maybe later
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`btn-apple-glow group inline-flex h-11 items-center gap-2.5 rounded-full px-6 text-sm font-semibold text-white disabled:opacity-60 ${FOCUS}`}
                    >
                      <span>Submit vote</span>
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="poll-results"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-full flex-col justify-center px-6 py-9 sm:px-9"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-blue-400">
                    Vote recorded · {summary?.total || 1} total
                  </p>
                  <h3
                    id="poll-popup-title"
                    className="mt-2.5 text-[28px] font-semibold tracking-tight leading-tight text-white"
                  >
                    What the community wants
                  </h3>

                  <ul className="mt-6 space-y-4">
                    {(summary?.breakdown || []).map((item, i) => (
                      <li key={item.theme}>
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-sm font-medium text-slate-200">
                            {item.theme}
                          </span>
                          <span className="shrink-0 text-base font-semibold tabular-nums text-white">
                            {item.percent}%
                            <span className="ml-2 text-xs font-normal text-slate-400">
                              {item.count}
                            </span>
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                            initial={{ width: 0 }}
                            animate={{ width: `${item.percent}%` }}
                            transition={{ duration: 0.8, delay: i * 0.07, ease: "easeOut" }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <Link
                      href="/competitions/socialhub-2"
                      onClick={onClose}
                      className={`inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white ${FOCUS}`}
                    >
                      Social Hub 2.0 timeline <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={onClose}
                      className={`btn-apple-glow h-11 rounded-full px-8 text-sm font-semibold text-white ${FOCUS}`}
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
