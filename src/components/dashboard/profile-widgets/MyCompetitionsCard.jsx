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
import { toast } from "react-hot-toast";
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

const CompetitionBanner = ({ title, userRegistration, color = "#2563EB" }) => {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Set progress with a slight delay for smooth animation on load
    const p = calculateVisualProgress();
    setTimeout(() => setProgress(p), 100);
  }, []);

  // --- Logic ---
  const now = new Date();
  const nextNodeIndex = TIMELINE_NODES.findIndex((node) =>
    isFuture(new Date(node.date))
  );
  const nextNode = nextNodeIndex !== -1 ? TIMELINE_NODES[nextNodeIndex] : null;
  // If no next node, we are done
  const activePhaseName =
    nextNodeIndex > 0
      ? TIMELINE_NODES[nextNodeIndex - 1].label
      : nextNodeIndex === -1
      ? "Completed"
      : "Pre-Launch";

  const daysLeft = nextNode
    ? differenceInDays(new Date(nextNode.date), now)
    : 0;

  // --- Team ID Formatting (Full ID) ---
  const rawTeamId = userRegistration ? userRegistration["Payment ID"] : "N/A";
  // Logic: archi_ + (ID without pay_/free_reg_)
  const formattedTeamId = rawTeamId
    ? `archi_${rawTeamId.replace(/^(pay_|free_reg_)/, "")}`
    : "N/A";

  const handleCopyTeamId = () => {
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
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: color }}
            >
              <Trophy size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 leading-none">
                {title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">Official Entry</p>
            </div>
          </div>
        </div>

        {/* Right: Archicode Box */}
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
      </div>

      {/* Middle: Timeline Section */}
      <div className="px-6 py-6">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Current Status
            </span>
            <div className="text-blue-600 font-bold text-lg flex items-center gap-2">
              {activePhaseName}
              <span className="animate-pulse w-2 h-2 rounded-full bg-blue-500"></span>
            </div>
          </div>
          {nextNode && (
            <div className="text-right">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Next Deadline
              </span>
              <div className="text-gray-900 font-bold text-sm flex items-center justify-end gap-1.5">
                <Clock size={14} className="text-gray-500" />
                {daysLeft} Days Left
              </div>
            </div>
          )}
        </div>

        {/* The Professional Timeline */}
        <div className="relative h-14 select-none">
          {/* Track Line */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-100 -translate-y-1/2" />

          {/* Active Progress Line */}
          <div
            className="absolute top-1/2 left-0 h-[2px] bg-blue-600 -translate-y-1/2 transition-all duration-1000 ease-out z-0"
            style={{ width: `${progress}%` }}
          />

          {/* Nodes */}
          <div className="relative w-full h-full flex justify-between items-center z-10">
            {TIMELINE_NODES.map((node, index) => {
              const nodeDate = new Date(node.date);
              const isPastNode = now >= nodeDate;
              const isNext = nextNode && nextNode.id === node.id;

              return (
                <div
                  key={node.id}
                  className="flex flex-col items-center group relative"
                >
                  {/* Dot */}
                  <div
                    className={`w-3 h-3 rounded-full border-2 transition-all duration-300 bg-white ${
                      isPastNode
                        ? "border-blue-600"
                        : isNext
                        ? "border-blue-600 ring-4 ring-blue-50"
                        : "border-gray-300"
                    }`}
                  />

                  {/* Label */}
                  <div
                    className={`absolute top-5 flex flex-col items-center whitespace-nowrap transition-all ${
                      isNext || isPastNode ? "opacity-100" : "opacity-60"
                    }`}
                  >
                    <span className="text-[11px] font-semibold text-gray-800">
                      {node.label}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {format(nodeDate, "MMM d")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom: Action Footer */}
      <div className="bg-gray-50 border-t border-gray-100 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Calendar size={14} />
          <span>Timeline: Oct '25 - Apr '26</span>
        </div>
        <Link href="/dashboard/submissions">
          <Button
            size="sm"
            className="bg-gray-900 hover:bg-black text-white gap-2 font-medium"
          >
            Submission Portal <ArrowRight size={14} />
          </Button>
        </Link>
      </div>
    </div>
  );
};

const MyCompetitionsCard = ({ competitions = [], userRegistration }) => {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <div className="px-1">
        <h2 className="text-2xl font-bold text-gray-900">Active Projects</h2>
        <p className="text-gray-500 text-sm mt-1">
          Manage your ongoing competition entries and deadlines.
        </p>
      </div>

      {competitions.length > 0 ? (
        <div className="flex flex-col">
          {competitions.map((comp) => (
            <CompetitionBanner
              key={comp._id}
              title={comp.name}
              userRegistration={userRegistration}
              color="#2563EB"
            />
          ))}
        </div>
      ) : (
        <div className="w-full bg-white border border-dashed border-gray-300 rounded-xl p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-400">
            <Trophy size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-900">
            No Active Projects
          </h3>
          <p className="text-gray-500 max-w-sm mt-2 mb-6 text-sm">
            You haven't registered for any competitions yet.
          </p>
          <Link href="/competitions/student-project-awards-2025">
            <Button variant="outline">Browse Competitions</Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyCompetitionsCard;
