import React, { useState, useEffect } from "react";
import {
  differenceInDays,
  isFuture,
  isPast,
  format,
  differenceInMilliseconds,
} from "date-fns";
import {
  Trophy,
  Clock,
  Copy,
  CheckCircle2,
  ArrowRight,
  Calendar,
  ChevronRight,
  Zap,
  CheckCheck,
  Timer,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "sonner";

// ── Status Helper ─────────────────────────────────────────────────────────────
const getCompetitionStatus = (comp) => {
  if (!comp) return { status: "Unknown", isEnded: false, isSubmissionClosed: false };
  const now = new Date();
  const endDate = new Date(comp.endDate);
  const resultDate = comp.resultDate ? new Date(comp.resultDate) : endDate;

  if (comp.status === "previous" || isPast(resultDate)) {
    return { status: "Ended", isEnded: true, isSubmissionClosed: true, label: "Competition Closed" };
  }
  if (isPast(endDate)) {
    return { status: "Voting", isEnded: false, isSubmissionClosed: true, label: "Under Review / Voting" };
  }
  return { status: "Active", isEnded: false, isSubmissionClosed: false, label: "Submission Open" };
};

// ── Countdown Timer ───────────────────────────────────────────────────────────
const CountdownBadge = ({ endDate }) => {
  const [days, setDays] = useState(0);

  useEffect(() => {
    const update = () => setDays(differenceInDays(new Date(endDate), new Date()));
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, [endDate]);

  const urgency = days <= 7 ? "bg-red-50 border-red-200 text-red-600" : days <= 30 ? "bg-amber-50 border-amber-200 text-amber-700" : "bg-blue-50 border-blue-200 text-blue-600";

  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${urgency}`}>
      <Timer className="w-3.5 h-3.5" />
      {days > 0 ? `${days}d left` : "Ending today"}
    </div>
  );
};

// ── Archicode Badge ───────────────────────────────────────────────────────────
const ArchicodeBadge = ({ rawTeamId }) => {
  const [copied, setCopied] = useState(false);

  const formattedTeamId =
    rawTeamId && rawTeamId !== "N/A"
      ? `archi_${rawTeamId.replace(/^(pay_|free_reg_)/, "")}`
      : null;

  if (!formattedTeamId) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedTeamId);
    setCopied(true);
    toast.success("Archicode copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      onClick={handleCopy}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="group flex items-center gap-2.5 bg-gray-900 hover:bg-black text-white px-3.5 py-2 rounded-xl transition-colors"
    >
      <div className="text-left">
        <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold leading-none mb-0.5">
          Archicode
        </p>
        <p className="font-mono text-xs font-bold leading-none">{formattedTeamId}</p>
      </div>
      <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
        {copied ? (
          <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" />
        )}
      </div>
    </motion.button>
  );
};

// ── Competition Banner Card ───────────────────────────────────────────────────
const CompetitionBanner = ({ comp, userRegistration, color = "#0071e3", index }) => {
  const { status, isEnded, isSubmissionClosed, label } = getCompetitionStatus(comp);
  const startDate = comp.startDate ? new Date(comp.startDate) : new Date();
  const endDate = comp.endDate ? new Date(comp.endDate) : new Date();
  const resultDate = comp.resultDate ? new Date(comp.resultDate) : null;

  // Progress
  const totalDuration = differenceInMilliseconds(endDate, startDate);
  const elapsed = differenceInMilliseconds(new Date(), startDate);
  let progress = 100;
  if (!isSubmissionClosed) {
    const rawProgress = totalDuration > 0 ? (elapsed / totalDuration) * 100 : 100;
    progress = Math.min(Math.max(rawProgress, 0), 100);
  }

  // Registration data
  const getVal = (keys) => {
    if (!userRegistration) return null;
    for (const k of keys) {
      if (userRegistration[k]) return userRegistration[k];
      const matchingKey = Object.keys(userRegistration).find(
        (objKey) => objKey.toLowerCase() === k.toLowerCase()
      );
      if (matchingKey) return userRegistration[matchingKey];
    }
    // Also scan all object values in userRegistration for pay_ or payment ID pattern
    for (const val of Object.values(userRegistration)) {
      if (typeof val === 'string') {
        const pm = val.match(/(pay_[a-zA-Z0-9]+|free_reg_[a-zA-Z0-9]+)/i);
        if (pm) return pm[0].trim();
      }
    }
    return null;
  };
  const rawTeamId = getVal(["Payment ID", "PAYMENT ID", "Transaction ID"]);

  const statusConfig = {
    Active: { icon: Zap, bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100", dot: "bg-blue-500" },
    Voting: { icon: Clock, bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100", dot: "bg-amber-500" },
    Ended: { icon: CheckCheck, bg: "bg-gray-50", text: "text-gray-500", border: "border-gray-100", dot: "bg-gray-400" },
  };
  const sc = statusConfig[status] || statusConfig.Active;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.35 }}
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      {/* Colored top accent */}
      <div className="h-1 w-full" style={{ background: isEnded ? "#9ca3af" : color }} />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-sm"
              style={{ background: isEnded ? "#9ca3af" : color }}
            >
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm leading-tight">{comp.name}</h3>
              <p className="text-xs text-gray-400 mt-0.5">
                {isEnded
                  ? `Ended ${resultDate ? format(resultDate, "MMM d, yyyy") : format(endDate, "MMM d, yyyy")}`
                  : isSubmissionClosed
                  ? "Voting & Review Phase"
                  : `Deadline: ${format(endDate, "MMM d, yyyy")}`}
              </p>
            </div>
          </div>

          {/* Status badge */}
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-semibold ${sc.bg} ${sc.text} ${sc.border} flex-shrink-0`}>
            <div className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${status === "Active" ? "animate-pulse" : ""}`} />
            {label}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              {isEnded ? "Completed" : isSubmissionClosed ? "Voting Phase" : "Submission Progress"}
            </span>
            {!isEnded && !isSubmissionClosed && <CountdownBadge endDate={endDate} />}
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${isEnded ? 100 : progress}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              style={{
                background: isEnded
                  ? "#9ca3af"
                  : `linear-gradient(90deg, ${color}, ${color}aa)`,
              }}
            />
          </div>
          <div className="flex justify-between mt-1 text-[10px] text-gray-400 font-medium">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {format(startDate, "MMM yyyy")}
            </span>
            <span>{isEnded ? "Closed" : resultDate ? format(resultDate, "MMM yyyy") : format(endDate, "MMM yyyy")}</span>
          </div>
        </div>

        {/* Footer row */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
          <ArchicodeBadge rawTeamId={rawTeamId} />

          <div className="ml-auto">
            {isEnded ? (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 bg-gray-100 px-3.5 py-2 rounded-xl">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ended
              </div>
            ) : comp.submissionLink ? (
              <a
                href={comp.submissionLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                  style={{ background: color }}
                >
                  {isSubmissionClosed ? "Submission Form" : "Submit Now"}{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </a>
            ) : isSubmissionClosed ? (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-100 px-3.5 py-2 rounded-xl">
                <Clock className="w-3.5 h-3.5" /> In Review
              </div>
            ) : (
              <Link href="/dashboard/submissions">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                  style={{ background: color }}
                >
                  Submit Now <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
const MyCompetitionsCard = ({ competitions = [], registrationsMap = {} }) => {
  const activeCompetitions = competitions.filter((c) => {
    const closingDate = c.resultDate ? new Date(c.resultDate) : new Date(c.endDate);
    return !isPast(closingDate) && c.status !== "previous";
  });

  const previousCompetitions = competitions.filter((c) => {
    const closingDate = c.resultDate ? new Date(c.resultDate) : new Date(c.endDate);
    return isPast(closingDate) || c.status === "previous";
  });

  const accentColors = ["#0071e3", "#ff375f", "#af52de", "#34c759", "#ff9500"];

  return (
    <div className="w-full space-y-6">
      {/* Active Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-gray-900">Active Projects</h2>
            <p className="text-xs text-gray-400 font-medium mt-0.5">Manage your ongoing entries</p>
          </div>
          {activeCompetitions.length > 0 && (
            <span className="bg-blue-50 text-blue-600 border border-blue-100 text-xs font-bold px-2.5 py-1 rounded-full">
              {activeCompetitions.length} active
            </span>
          )}
        </div>

        {activeCompetitions.length > 0 ? (
          <div className="space-y-4">
            {activeCompetitions.map((comp, i) => (
              <CompetitionBanner
                key={comp._id}
                comp={comp}
                userRegistration={
                  registrationsMap[comp._id] ||
                  (comp.slug && registrationsMap[comp.slug]) ||
                  (comp.name && registrationsMap[comp.name])
                }
                color={accentColors[i % accentColors.length]}
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 border border-dashed border-gray-200 rounded-2xl">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-5 h-5 text-gray-300" />
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-1">No active competitions</p>
            <p className="text-xs text-gray-400 mb-4">Start your architecture journey today.</p>
            <Link href="/competitions">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
              >
                Browse Competitions <ChevronRight className="w-3.5 h-3.5" />
              </motion.button>
            </Link>
          </div>
        )}
      </div>

      {/* Previous Section */}
      {previousCompetitions.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-sm font-bold text-gray-500">Previous Competitions</h2>
            <div className="h-px flex-1 bg-gray-100" />
          </div>
          <div className="space-y-3 opacity-70 hover:opacity-100 transition-opacity duration-300">
            {previousCompetitions.map((comp, i) => (
              <CompetitionBanner
                key={comp._id}
                comp={comp}
                userRegistration={
                  registrationsMap[comp._id] ||
                  (comp.slug && registrationsMap[comp.slug]) ||
                  (comp.name && registrationsMap[comp.name])
                }
                color="#9ca3af"
                index={i}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCompetitionsCard;
