"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Trophy,
  Users,
  Globe2,
  Check,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
} from "lucide-react";

const competitionUrl = "/competitions/socialhub-2";
const liveStreamUrl = "https://youtube.com/live/DHFct39EK_Q?feature=share";

const socials = [
  { href: "https://instagram.com/discoverarch", label: "Instagram", Icon: Instagram },
  { href: "https://www.linkedin.com/company/discoverarch/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.youtube.com/@discoverarch", label: "YouTube", Icon: Youtube },
  { href: "https://x.com/discoverarch", label: "X", Icon: Twitter },
];

const facts = [
  { icon: Trophy, value: "₹20,000", label: "Total prize pool" },
  { icon: Globe2, value: "06", label: "Global jury members" },
  { icon: Users, value: "Mailed", label: "Shortlisted entrants" },
  { icon: Youtube, value: "1:00 PM", label: "IST Live · 13 Dec" },
];

const stages = [
  { number: "01", label: "The brief", complete: true },
  { number: "02", label: "Design", complete: true },
  { number: "03", label: "Submission", complete: true },
  { number: "04", label: "Final jury", complete: false },
];

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function RegistrationPopup({ onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const close = () => onClose?.();

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#030817]/85 p-3 backdrop-blur-xl sm:p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {/* Ambient light */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(37,99,235,.20), transparent 52%), radial-gradient(ellipse at 12% 90%, rgba(14,165,233,.10), transparent 35%)",
          }}
        />

        <motion.section
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-hub-popup-title"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 240, damping: 26 }}
          className="relative z-10 my-auto grid w-full overflow-hidden rounded-[22px] border border-white/15 bg-[#f8faff] shadow-[0_35px_120px_rgba(0,0,0,.55)] sm:rounded-[26px] portrait:max-w-[480px] portrait:grid-cols-1 landscape:max-w-[min(1060px,94vw)] landscape:grid-cols-[1.04fr_.96fr]"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close popup"
            className="absolute right-3.5 top-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-slate-700 shadow-sm backdrop-blur transition hover:rotate-90 hover:bg-white hover:text-slate-950 sm:right-4 sm:top-4"
          >
            <X size={16} />
          </button>

          {/* LEFT / TOP: architectural visual */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#050d22] p-5 text-white sm:p-6 landscape:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.10]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
                backgroundSize: "42px 42px",
                maskImage:
                  "linear-gradient(to bottom, black, transparent 90%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-blue-600/30 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-[100px]"
            />

            <div className="relative z-10 flex items-center justify-between gap-4 portrait:pr-11">
              <img
                src="/assets/ui/full_logo.png"
                alt="DiscoverArch"
                className="h-5 w-auto object-contain brightness-0 invert sm:h-6"
              />
              <span className="rounded-full border border-blue-300/30 bg-blue-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[.2em] text-blue-200 sm:px-3 sm:py-1.5">
                Edition 02
              </span>
            </div>

            <div className="relative z-10 mt-4 flex flex-1 flex-col justify-center">
              <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.28em] text-blue-300">
                <span className="h-px w-7 bg-blue-400" />
                The Social Hub 2.0
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b1730] p-1.5 shadow-[0_25px_70px_rgba(0,0,0,.45)] sm:p-2">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[#071126] landscape:aspect-[16/10]">
                  <img
                    src="/assets/competitions/socialhub-2/socialhub2.png"
                    alt="The Social Hub 2.0 architectural concept"
                    className="h-full w-full object-contain p-2 transition duration-700 hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030a19]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 sm:bottom-3.5 sm:left-4">
                    <p className="text-[8px] font-semibold uppercase tracking-[.24em] text-blue-200 sm:text-[9px]">
                      Reimagining community spaces
                    </p>
                    <p className="mt-0.5 text-lg font-semibold tracking-tight text-white sm:text-xl">
                      Ideas move us forward.
                    </p>
                  </div>
                  <div className="absolute right-2.5 top-2.5 rounded-full border border-white/20 bg-[#061126]/75 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[.16em] text-white backdrop-blur sm:right-3 sm:top-3 sm:px-3 sm:text-[9px]">
                    Architecture · 2026
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-4 border-t border-white/10 pt-3.5 sm:pt-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[9px] font-bold uppercase tracking-[.25em] text-slate-400">
                  The competition journey
                </span>
                <span className="text-[9px] font-medium uppercase tracking-[.16em] text-blue-300">
                  Final stage
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {stages.map((stage, index) => (
                  <div key={stage.number} className="min-w-0">
                    <div className="mb-2 flex items-center gap-1.5">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                          stage.complete
                            ? "bg-blue-500 text-white"
                            : "border border-blue-300 bg-blue-300/10 text-blue-200"
                        }`}
                      >
                        {stage.complete ? <Check size={11} /> : stage.number}
                      </span>
                      {index < stages.length - 1 && (
                        <span className="h-px flex-1 bg-white/15" />
                      )}
                    </div>
                    <p
                      className={`text-[9px] leading-tight sm:text-[10px] ${
                        stage.complete ? "text-slate-400" : "font-semibold text-white"
                      }`}
                    >
                      {stage.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-[9px] font-bold uppercase tracking-[.24em] text-slate-500">
                  DiscoverArch
                </span>
                <div className="flex items-center gap-3 text-slate-400">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="transition hover:-translate-y-0.5 hover:text-blue-300"
                    >
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / BOTTOM: final jury announcement */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#fbfcff] px-5 py-5 sm:px-7 sm:py-6 landscape:px-7 landscape:py-6 lg:landscape:px-9 lg:landscape:py-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-100/70 blur-[90px]"
            />

            <div className="relative z-10">
              <motion.div
                variants={reveal}
                initial="hidden"
                animate="visible"
                className="mb-3.5 flex flex-wrap items-center gap-2 landscape:pr-11"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[9px] font-bold uppercase tracking-[.18em] text-red-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-600" />
                  Live tomorrow · 1:00 PM IST
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[.2em] text-slate-400">
                  13 December 2026
                </span>
              </motion.div>

              <motion.div
                variants={reveal}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.06 }}
              >
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[.28em] text-blue-700">
                  The Social Hub 2.0 · Final Stage
                </p>
                <h2
                  id="social-hub-popup-title"
                  className="max-w-[520px] text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-[.95] tracking-[-.055em] text-[#07132c]"
                >
                  THE FINAL
                  <span className="block text-blue-700">JURY LIVE.</span>
                </h2>
                <p className="mt-2.5 max-w-[440px] text-xs leading-relaxed text-slate-600 sm:text-[13.5px] sm:leading-6">
                  The final jury for The Social Hub 2.0 goes live tomorrow at{" "}
                  <span className="font-semibold text-slate-900">1:00 PM IST</span>.
                  Shortlisted participants have been mailed—join the YouTube
                  livestream as our global jury evaluates the top entries.
                </p>
              </motion.div>

              <motion.div
                variants={reveal}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.12 }}
                className="my-4 grid grid-cols-2 gap-2.5 sm:my-5"
              >
                {facts.map(({ icon: Icon, value, label }) => (
                  <div
                    key={label}
                    className="group flex min-h-[64px] items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/80 p-2.5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_28px_rgba(30,64,175,.08)] sm:p-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={17} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-base font-bold tracking-tight text-[#101b32] sm:text-lg">
                        {value}
                      </span>
                      <span className="mt-0.5 block text-[9px] font-semibold uppercase leading-tight tracking-[.12em] text-slate-400 sm:text-[10px]">
                        {label}
                      </span>
                    </span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                variants={reveal}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.18 }}
                className="border-l-2 border-blue-600 pl-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-slate-500">
                  Shortlisted participants mailed · Watch live
                </p>
                <p className="mt-1.5 text-xs leading-6 text-slate-600">
                  All shortlisted entrants have received their jury schedule via
                  email. Everyone is welcome to watch the live jury session on
                  YouTube.
                </p>
              </motion.div>
            </div>

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.22 }}
              className="relative z-10 mt-4 sm:mt-5"
            >
              <a
                href={liveStreamUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="group flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1749d1] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(23,73,209,.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#103db9] hover:shadow-[0_16px_34px_rgba(23,73,209,.32)] sm:min-h-[48px] sm:px-6"
              >
                <Youtube size={18} />
                <span>Watch Jury Live on YouTube</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <div className="mt-4 flex items-center justify-between gap-4">
                <Link
                  href={competitionUrl}
                  onClick={close}
                  className="text-[11px] font-medium text-slate-500 transition hover:text-blue-700"
                >
                  Discover the jury & competition details
                </Link>
                <button
                  type="button"
                  onClick={close}
                  className="text-[11px] font-medium text-slate-400 transition hover:text-slate-800"
                >
                  Maybe later
                </button>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  );
}
