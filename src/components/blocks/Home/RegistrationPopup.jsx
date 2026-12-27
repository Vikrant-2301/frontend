"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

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
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

const FIELD =
  "h-11 w-full rounded-none border-0 border-b border-stone-300 bg-transparent px-0 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-stone-900 sm:text-sm";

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

// Original line drawing: three nested arches on a ground line.
function Arches() {
  return (
    <svg
      viewBox="0 0 320 190"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className="mx-auto hidden w-full max-w-[280px] text-stone-400 lg:block [@media(max-height:720px)]:!hidden"
    >
      {[
        "M40 180V120a120 120 0 0 1 240 0v60",
        "M70 180V120a90 90 0 0 1 180 0v60",
        "M100 180V120a60 60 0 0 1 120 0v60",
      ].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.15 + i * 0.15, ease: "easeInOut" }}
        />
      ))}
      <path d="M8 180h304" />
      <path d="M160 0v180" strokeDasharray="2 5" />
      <circle cx="160" cy="120" r="3" fill="currentColor" />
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
      className="fixed inset-0 z-[100] flex items-end justify-center bg-stone-950/50 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="poll-popup-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 32 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[94dvh] w-full max-w-[980px] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-[0_40px_120px_-20px_rgba(12,10,9,0.45)] outline-none sm:rounded-[28px] lg:h-[660px]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className={`absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-stone-500 backdrop-blur transition hover:rotate-90 hover:text-stone-950 ${FOCUS}`}
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden">
          {/* Results announcement */}
          <aside className="flex flex-col justify-between gap-6 bg-[#F6F3EE] px-6 pb-7 pt-8 text-center sm:px-10 lg:col-span-5 lg:overflow-y-auto lg:py-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone-500">
                The Social Hub 2.0
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.15] text-stone-950 lg:text-[40px]">
                Winners announced
                <span className="block italic text-blue-800">31 January 2027</span>
              </h2>
              <p className="mx-auto mt-4 max-w-sm text-[13px] leading-relaxed text-stone-600">
                Our global jury is evaluating all shortlisted entries. Official
                results, ₹20,000 prize awards, and the digital publication go
                live on January 31, 2027.
              </p>
            </div>

            <Arches />

            <div>
              {countdown?.done ? (
                <p className="font-serif text-xl italic text-stone-900">
                  Results day has arrived
                </p>
              ) : (
                <dl className="flex justify-center divide-x divide-stone-300">
                  {[
                    ["Days", countdown?.days],
                    ["Hours", countdown?.hours],
                    ["Minutes", countdown?.mins],
                  ].map(([label, value]) => (
                    <div key={label} className="flex w-24 flex-col-reverse">
                      <dt className="mt-1 text-[9px] uppercase tracking-[0.25em] text-stone-500">
                        {label}
                      </dt>
                      <dd className="font-serif text-4xl tabular-nums text-stone-950">
                        {value === undefined ? "–" : String(value).padStart(2, "0")}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-4 text-xs text-stone-500">
                11:59 PM IST ·{" "}
                <Link
                  href="/competitions/socialhub-2"
                  onClick={onClose}
                  className="text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-900"
                >
                  View timeline
                </Link>
              </p>
            </div>
          </aside>

          {/* Poll */}
          <div className="lg:col-span-7 lg:min-h-0 lg:overflow-y-auto">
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
                  <div className="flex-1 px-6 pb-4 pt-8 sm:px-10 lg:pt-10">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-blue-800">
                      Community poll · Next edition
                    </p>
                    <h3 id="poll-popup-title" className="mt-3 max-w-md text-balance font-serif text-2xl leading-tight text-stone-950 sm:text-[30px]">
                      What competition should we host next?
                    </h3>

                    <fieldset className="mt-5">
                      <legend className="sr-only">Choose a theme</legend>
                      <div className="grid border-t border-stone-200 sm:grid-cols-2 sm:gap-x-6">
                        {THEME_OPTIONS.map((opt) => (
                          <label key={opt.id} className="group flex cursor-pointer items-center gap-3 border-b border-stone-200 py-3">
                            <input
                              type="radio"
                              name="theme"
                              value={opt.id}
                              checked={selectedTheme === opt.id}
                              onChange={() => setSelectedTheme(opt.id)}
                              className="peer sr-only"
                            />
                            <span className="min-w-0 flex-1 transition-transform duration-300 group-hover:translate-x-1 peer-checked:translate-x-1 peer-checked:[&>span:first-child]:text-blue-800">
                              <span className="block text-sm font-medium text-stone-900">{opt.id}</span>
                              <span className="block text-xs text-stone-500">{opt.sub}</span>
                            </span>
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-stone-300 transition after:h-1.5 after:w-1.5 after:rounded-full after:bg-white after:content-[''] peer-checked:border-blue-800 peer-checked:bg-blue-800 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-700 peer-focus-visible:ring-offset-2" />
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="mt-5">
                      <legend className="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-500">
                        I am a
                      </legend>
                      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                        {ROLES.map((role) => (
                          <label key={role} className="cursor-pointer">
                            <input
                              type="radio"
                              name="role"
                              value={role}
                              checked={roleType === role}
                              onChange={() => setRoleType(role)}
                              className="peer sr-only"
                            />
                            <span className="block border-b border-transparent py-1.5 text-sm text-stone-500 transition-colors hover:text-stone-900 peer-checked:border-stone-950 peer-checked:font-medium peer-checked:text-stone-950 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-700">
                              {role}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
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

                  <div className="sticky bottom-0 flex items-center justify-between gap-4 bg-white/95 px-6 py-4 backdrop-blur sm:px-10">
                    <button type="button" onClick={onClose} className={`text-sm text-stone-500 hover:text-stone-950 ${FOCUS}`}>
                      Maybe later
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`group inline-flex h-12 items-center gap-3 rounded-full bg-stone-950 px-7 text-sm font-medium text-white transition-colors hover:bg-blue-900 disabled:opacity-60 ${FOCUS}`}
                    >
                      Submit vote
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
                  className="flex min-h-full flex-col justify-center px-6 py-10 sm:px-10"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-blue-800">
                    Vote recorded · {summary?.total || 1} total
                  </p>
                  <h3 id="poll-popup-title" className="mt-3 font-serif text-[30px] leading-tight text-stone-950">
                    What the community wants
                  </h3>

                  <ul className="mt-7 space-y-5">
                    {(summary?.breakdown || []).map((item, i) => (
                      <li key={item.theme}>
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-sm text-stone-900">{item.theme}</span>
                          <span className="shrink-0 font-serif text-lg tabular-nums text-stone-950">
                            {item.percent}%
                            <span className="ml-2 font-sans text-xs text-stone-400">{item.count}</span>
                          </span>
                        </div>
                        <div className="mt-2 h-px bg-stone-200">
                          <motion.div
                            className="h-[3px] -translate-y-px rounded-full bg-blue-800"
                            initial={{ width: 0 }}
                            animate={{ width: `${item.percent}%` }}
                            transition={{ duration: 0.8, delay: i * 0.07, ease: "easeOut" }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href="/competitions/socialhub-2"
                      onClick={onClose}
                      className={`inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-950 ${FOCUS}`}
                    >
                      Social Hub 2.0 timeline <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={onClose}
                      className={`h-12 rounded-full bg-stone-950 px-9 text-sm font-medium text-white hover:bg-blue-900 ${FOCUS}`}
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