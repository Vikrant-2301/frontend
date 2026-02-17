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
  Fingerprint,
  Copy,
  CheckCircle2,
  ExternalLink,
  Calendar,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// --- Configuration: Precise Competition Timeline ---
const TIMELINE_NODES = [
  { id: "start", label: "Launch", date: "2025-10-12T00:00:00" },
  { id: "reg", label: "Registration", date: "2026-01-15T23:59:00" },
  { id: "sub", label: "Submission", date: "2026-01-20T23:59:00" },
  { id: "vote", label: "Voting", date: "2026-03-08T00:00:00" },
  { id: "res", label: "Results", date: "2026-04-10T12:00:00" },
];

/**
 * Calculates the visual progress percentage (0-100)
 * visualizes time segments equally for better UI readability.
 */
const calculateVisualProgress = () => {
  const now = new Date();
  const totalSegments = TIMELINE_NODES.length - 1;
  const segmentSize = 100 / totalSegments;

  let currentSegmentIndex = -1;
  for (let i = 0; i < totalSegments; i++) {
    const startNode = new Date(TIMELINE_NODES[i].date);
    const endNode = new Date(TIMELINE_NODES[i + 1].date);
    if (now >= startNode && now <= endNode) {
      currentSegmentIndex = i;
      break;
    }
  }

  if (now < new Date(TIMELINE_NODES[0].date)) return 0;
  if (now > new Date(TIMELINE_NODES[TIMELINE_NODES.length - 1].date))
    return 100;

  if (currentSegmentIndex !== -1) {
    const segmentStart = new Date(TIMELINE_NODES[currentSegmentIndex].date);
    const segmentEnd = new Date(TIMELINE_NODES[currentSegmentIndex + 1].date);
    const total = differenceInMilliseconds(segmentEnd, segmentStart);
    const elapsed = differenceInMilliseconds(now, segmentStart);
    const percentInSegment = total > 0 ? elapsed / total : 1;
    return currentSegmentIndex * segmentSize + percentInSegment * segmentSize;
  }
  return 100;
};

// --- Dynamic Status Helper ---
// --- Dynamic Status Helper ---
const getCompetitionStatus = (comp) => {
  if (!comp) return { status: 'Unknown', isEnded: false, isSubmissionClosed: false };
  
  const now = new Date();
  // Dates
  const endDate = new Date(comp.endDate); // Submission Deadline
  const resultDate = comp.resultDate ? new Date(comp.resultDate) : endDate;
  
  // 1. Explicitly Previous or Past Result Date -> ENDED
  if (comp.status === 'previous' || isPast(resultDate)) {
    return { status: 'Ended', isEnded: true, isSubmissionClosed: true, label: 'Competition Closed' };
  }
  
  // 2. Voting / Under Review (Past Submission, Before Results) -> ACTIVE but CLOSED SUBMISSION
  if (isPast(endDate)) {
      return { status: 'Voting', isEnded: false, isSubmissionClosed: true, label: 'Under Review / Voting' };
  }
  
  // 3. Active & Open
  return { status: 'Active', isEnded: false, isSubmissionClosed: false, label: 'Submission Open' };
};

const CompetitionBanner = ({ comp, userRegistration, color = "#2563EB" }) => {
  const [copied, setCopied] = useState(false);
  const { status, isEnded, isSubmissionClosed, label } = getCompetitionStatus(comp);

  // Use DB dates or fallbacks
  const startDate = comp.startDate ? new Date(comp.startDate) : new Date();
  const endDate = comp.endDate ? new Date(comp.endDate) : new Date();
  const resultDate = comp.resultDate ? new Date(comp.resultDate) : null;

  // Visual Dates for Display
  // If isSubmissionClosed but not Ended, we are in Voting phase.
  // show End Date as "Submission Closed: [Date]"
  
  // Timeline Logic
  // If submission closed, progress is 100% of submission phase.
  const totalDuration = differenceInMilliseconds(endDate, startDate);
  const elapsed = differenceInMilliseconds(new Date(), startDate);
  let progress = 100;
  if (!isSubmissionClosed) {
       const rawProgress = totalDuration > 0 ? (elapsed / totalDuration) * 100 : 100;
       progress = Math.min(Math.max(rawProgress, 0), 100);
  }

  // --- Team ID Formatting (Full ID) ---
  const getVal = (keys) => {
      if (!userRegistration) return null;
      for (const k of keys) {
          // Check for exact key
          if (userRegistration[k]) return userRegistration[k];
          // Check Object keys case-insensitively
          const matchingKey = Object.keys(userRegistration).find(objKey => objKey.toLowerCase() === k.toLowerCase());
          if (matchingKey) return userRegistration[matchingKey];
      }
      return null;
  };
  
  const rawTeamId = getVal(["Payment ID", "PAYMENT ID", "Transaction ID"]);
  const formattedTeamId = rawTeamId && rawTeamId !== "N/A"
    ? `archi_${rawTeamId.replace(/^(pay_|free_reg_)/, "")}`
    : "N/A";

  const handleCopyTeamId = () => {
    if (formattedTeamId === "N/A") return;
    navigator.clipboard.writeText(formattedTeamId);
    setCopied(true);
    toast.success("Archicode copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden mb-6">
      {/* Top Section: Header & Meta */}
      <div className="p-6 pb-2 md:flex md:justify-between md:items-start gap-6">
        {/* Left: Title & ID */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0 ${isEnded ? 'bg-gray-400' : ''}`}
              style={{ backgroundColor: isEnded ? undefined : color }}
            >
              <Trophy size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 leading-none">
                {comp.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {isEnded 
                    ? `Ended on ${resultDate ? format(resultDate, "MMMM d, yyyy") : format(endDate, "MMMM d, yyyy")}` 
                    : isSubmissionClosed 
                        ? `Voting Starts: March 8, 2026` 
                        : `Deadline: ${format(endDate, "MMMM d, yyyy")}`
                }
              </p>
            </div>
          </div>
        </div>

        {/* Right: Archicode Box */}
        {formattedTeamId !== "N/A" && (
            <div className="mt-4 md:mt-0">
            <div
                onClick={handleCopyTeamId}
                className="group cursor-pointer flex items-center justify-between gap-3 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 hover:border-gray-300 transition-colors w-full md:w-auto"
            >
                <div className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">
                    Archicode
                </span>
                <span className="font-mono text-sm font-medium text-gray-700">
                    {formattedTeamId}
                </span>
                </div>
                <div className="text-gray-400 group-hover:text-blue-600 transition-colors">
                {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                </div>
            </div>
            </div>
        )}
      </div>

      {/* Middle: Timeline Section */}
      <div className="px-6 py-6">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Status
            </span>
            <div className={`font-bold text-lg flex items-center gap-2 ${isEnded ? 'text-gray-600' : 'text-blue-600'}`}>
              {label}
              {!isEnded && !isSubmissionClosed && <span className="animate-pulse w-2 h-2 rounded-full bg-blue-500"></span>}
            </div>
          </div>
          {!isEnded && !isSubmissionClosed && (
            <div className="text-right">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Time Remaining
              </span>
              <div className="text-gray-900 font-bold text-sm flex items-center justify-end gap-1.5">
                <Clock size={14} className="text-gray-500" />
                {differenceInDays(endDate, new Date())} Days Left
              </div>
            </div>
          )}
        </div>

        {/* Simple Progress Bar */}
        <div className="relative h-2 w-full bg-gray-100 rounded-full overflow-hidden">
             <div
                className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out ${isEnded ? 'bg-gray-400' : 'bg-blue-600'}`}
                style={{ width: `${isEnded ? 100 : progress}%` }}
            />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
            <span>Launch</span>
            <span>{isEnded ? 'Closed' : 'Submission'}</span>
        </div>
      </div>

      {/* Bottom: Action Footer */}
      <div className="bg-gray-50 border-t border-gray-100 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Calendar size={14} />
          <span>{format(startDate, "MMM yyyy")} - {resultDate ? format(resultDate, "MMM yyyy") : format(endDate, "MMM yyyy")}</span>
        </div>
        {isEnded ? (
            <Button size="sm" disabled variant="secondary" className="items-center gap-2">
                Competition Ended <CheckCircle2 size={14} />
            </Button>
        ) : isSubmissionClosed ? (
            <Button size="sm" disabled variant="secondary" className="items-center gap-2">
                Submission Closed <CheckCircle2 size={14} />
            </Button>
        ) : (
            <Link href={comp.submissionLink || `/dashboard/submissions`}>
            <Button
                size="sm"
                className="bg-gray-900 hover:bg-black text-white gap-2 font-medium"
            >
                Submission Portal <ArrowRight size={14} />
            </Button>
            </Link>
        )}
      </div>
    </div>
  );
};

const MyCompetitionsCard = ({ competitions = [], registrationsMap = {} }) => {
  // Separate competitions
  const activeCompetitions = competitions.filter(c => {
      // It's active if it's NOT (status='previous' OR past resultDate)
      const closingDate = c.resultDate ? new Date(c.resultDate) : new Date(c.endDate);
      return !isPast(closingDate) && c.status !== 'previous';
  });

  const previousCompetitions = competitions.filter(c => {
      const closingDate = c.resultDate ? new Date(c.resultDate) : new Date(c.endDate);
      return isPast(closingDate) || c.status === 'previous';
  });

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Active Section */}
      <div className="space-y-6">
        <div className="px-1 border-b border-gray-100 pb-2">
            <h2 className="text-2xl font-bold text-gray-900">Active Projects</h2>
            <p className="text-gray-500 text-sm mt-1">
            Manage your ongoing competition entries.
            </p>
        </div>

        {activeCompetitions.length > 0 ? (
            <div className="flex flex-col">
            {activeCompetitions.map((comp) => (
                <CompetitionBanner
                key={comp._id}
                comp={comp}
                userRegistration={registrationsMap[comp._id]}
                color="#2563EB"
                />
            ))}
            </div>
        ) : (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                <p className="text-gray-500 text-sm">No active competitions.</p>
                <Link href="/competitions" className="text-blue-600 text-sm font-semibold hover:underline mt-2 inline-block">
                    Browse Competitions
                </Link>
            </div>
        )}
      </div>

      {/* Previous Section */}
      {previousCompetitions.length > 0 && (
          <div className="space-y-6 opacity-80 hover:opacity-100 transition-opacity">
            <div className="px-1 border-b border-gray-100 pb-2">
                <h2 className="text-xl font-bold text-gray-700">Previous Competitions</h2>
                <p className="text-gray-500 text-sm mt-1">
                Competitions that have ended.
                </p>
            </div>
            <div className="flex flex-col">
                {previousCompetitions.map((comp) => (
                    <CompetitionBanner
                    key={comp._id}
                    comp={comp}
                    userRegistration={registrationsMap[comp._id]}
                    color="#64748B" // Slate color for past
                    />
                ))}
            </div>
          </div>
      )}
    </div>
  );
};

export default MyCompetitionsCard;




