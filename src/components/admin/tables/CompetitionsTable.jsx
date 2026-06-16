"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Plus, Loader2, Calendar, Globe, IndianRupee, MoreHorizontal,
  Pencil, Trash2, FileSpreadsheet, Trophy, Zap, Clock, CheckCheck,
  ExternalLink,
} from "lucide-react";
import { format, differenceInDays } from "date-fns";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";

// ── Status helper ─────────────────────────────────────────────────────────────
const getStatus = (startDate, endDate) => {
  const now = new Date();
  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;
  if (!start || !end) return "Unknown";
  if (now < start) return "Upcoming";
  if (now >= start && now <= end) return "Active";
  return "Ended";
};

const statusConfig = {
  Active:   { label: "Active",   dot: "bg-emerald-500", bg: "bg-emerald-50",  text: "text-emerald-700",  border: "border-emerald-200", accent: "#10b981", icon: Zap },
  Upcoming: { label: "Upcoming", dot: "bg-blue-500",    bg: "bg-blue-50",     text: "text-blue-700",     border: "border-blue-200",    accent: "#0071e3", icon: Clock },
  Ended:    { label: "Ended",    dot: "bg-gray-400",    bg: "bg-gray-100",    text: "text-gray-600",     border: "border-gray-200",    accent: "#9ca3af", icon: CheckCheck },
  Unknown:  { label: "Unknown",  dot: "bg-gray-400",    bg: "bg-gray-100",    text: "text-gray-500",     border: "border-gray-200",    accent: "#9ca3af", icon: Clock },
};

// ── Mini progress bar ─────────────────────────────────────────────────────────
const TimelineBar = ({ startDate, endDate, status }) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const now = new Date();
  const total = end - start;
  const elapsed = now - start;
  const progress = status === "Ended" ? 100 : status === "Upcoming" ? 0 : Math.min(100, Math.max(0, (elapsed / total) * 100));
  const daysLeft = differenceInDays(end, now);
  const sc = statusConfig[status] || statusConfig.Unknown;

  return (
    <div className="space-y-1.5 min-w-[160px]">
      <div className="flex justify-between text-[10px] font-medium text-gray-400">
        <span>{format(start, "MMM d")}</span>
        <span>{format(end, "MMM d, yyyy")}</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          style={{ background: sc.accent }}
        />
      </div>
      {status === "Active" && daysLeft >= 0 && (
        <p className="text-[10px] font-semibold text-gray-500">{daysLeft}d remaining</p>
      )}
    </div>
  );
};

// ── Competition Row Card ──────────────────────────────────────────────────────
const CompetitionRow = ({ comp, index, onEdit, handleDeleteCompetition }) => {
  const status = getStatus(comp.startDate, comp.endDate);
  const sc = statusConfig[status] || statusConfig.Unknown;
  const StatusIcon = sc.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      {/* Colored left accent */}
      <div className="flex items-stretch">
        <div className="w-1 flex-shrink-0 rounded-l-2xl" style={{ background: sc.accent }} />

        <div className="flex-1 px-5 py-4">
          <div className="flex flex-wrap items-start gap-4">

            {/* Competition icon + name */}
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-sm"
                style={{ background: `linear-gradient(135deg, ${sc.accent}, ${sc.accent}99)` }}
              >
                <Trophy className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-gray-900 text-sm leading-tight truncate">{comp.name}</h3>
                {comp.slug && (
                  <p className="text-[10px] text-gray-400 font-mono mt-0.5">/{comp.slug}</p>
                )}
              </div>
            </div>

            {/* Status badge */}
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-semibold flex-shrink-0 ${sc.bg} ${sc.text} ${sc.border}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${status === "Active" ? "animate-pulse" : ""}`} />
              {sc.label}
            </div>
          </div>

          {/* Timeline + Prices + Links row */}
          <div className="mt-4 flex flex-wrap items-center gap-6">

            {/* Timeline bar */}
            <TimelineBar startDate={comp.startDate} endDate={comp.endDate} status={status} />

            {/* Prices */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-lg">
                <IndianRupee className="w-3 h-3 text-gray-500" />
                <span className="text-xs font-bold text-gray-700">{comp.priceNational || 0}</span>
              </div>
              <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-lg">
                <Globe className="w-3 h-3 text-gray-500" />
                <span className="text-xs font-bold text-gray-700">${comp.priceInternational || 0}</span>
              </div>
            </div>

            {/* Sheet link */}
            {comp.googleSheetLink && (
              <a
                href={comp.googleSheetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Sheet
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}

            {/* Actions */}
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={() => onEdit(comp)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-blue-50 hover:text-blue-700 rounded-lg text-xs font-semibold text-gray-600 transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => handleDeleteCompetition(comp._id)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-red-50 hover:text-red-600 rounded-lg text-xs font-semibold text-gray-600 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
function CompetitionsTable({ competitionsData, onEdit, handleDeleteCompetition, handleOpenAddCompetitionModal, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-28 bg-white rounded-2xl animate-pulse border border-gray-100" />
        ))}
      </div>
    );
  }

  const active   = competitionsData.filter(c => getStatus(c.startDate, c.endDate) === "Active");
  const upcoming = competitionsData.filter(c => getStatus(c.startDate, c.endDate) === "Upcoming");
  const ended    = competitionsData.filter(c => getStatus(c.startDate, c.endDate) === "Ended");

  const Section = ({ title, items, dot }) => {
    if (items.length === 0) return null;
    return (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-2 h-2 rounded-full ${dot}`} />
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">{title}</h3>
          <span className="text-xs font-bold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">{items.length}</span>
        </div>
        <div className="space-y-3">
          {items.map((comp, i) => (
            <CompetitionRow
              key={comp._id}
              comp={comp}
              index={i}
              onEdit={onEdit}
              handleDeleteCompetition={handleDeleteCompetition}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Competitions</h2>
          <p className="text-sm text-gray-500 mt-0.5">{competitionsData.length} total • {active.length} active</p>
        </div>
        <button
          onClick={handleOpenAddCompetitionModal}
          className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Competition
        </button>
      </div>

      {competitionsData.length > 0 ? (
        <div className="space-y-8">
          <Section title="Active" items={active} dot="bg-emerald-500 animate-pulse" />
          <Section title="Upcoming" items={upcoming} dot="bg-blue-500" />
          <Section title="Ended" items={ended} dot="bg-gray-400" />
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
          <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-6 h-6 text-gray-400" />
          </div>
          <h3 className="text-base font-bold text-gray-900 mb-1">No competitions yet</h3>
          <p className="text-sm text-gray-500 mb-5">Create your first competition to get started.</p>
          <button
            onClick={handleOpenAddCompetitionModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Competition
          </button>
        </div>
      )}
    </div>
  );
}

export default CompetitionsTable;
