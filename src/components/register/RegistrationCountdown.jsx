// src/components/register/RegistrationCountdown.jsx
"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  Trophy, 
  ArrowRight, 
  FileText, 
  Globe, 
  Tag, 
  Lock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/**
 * Calculates the exact official registration start time for a competition.
 */
export const getCompetitionStartTime = (comp) => {
  if (!comp) return null;

  // Specific launch time for Social Hub 2.0 (matches marketing landing page: 2:00 PM IST, Sep 7, 2026)
  if (
    comp.slug === "socialhub-2" ||
    (comp.name && comp.name.toLowerCase().includes("social hub 2"))
  ) {
    const dbDate = comp.startDate ? new Date(comp.startDate) : null;
    // If DB date is default midnight UTC or not set, use 14:00 IST as specified in competition brief
    if (!dbDate || isNaN(dbDate.getTime()) || dbDate.toISOString().startsWith("2026-09-07")) {
      return new Date("2026-09-07T14:00:00+05:30");
    }
    return dbDate;
  }

  if (!comp.startDate) return null;
  const d = new Date(comp.startDate);
  return isNaN(d.getTime()) ? null : d;
};

/**
 * Single countdown digit block with flip animation.
 */
function CountdownBlock({ value, label }) {
  const formattedValue = String(Math.max(0, value)).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <div className="w-full relative group">
        {/* Glow backdrop on hover */}
        <div className="absolute -inset-0.5 bg-gradient-to-b from-blue-500/20 to-sky-500/0 rounded-2xl blur-xs opacity-50 group-hover:opacity-100 transition duration-300 pointer-events-none" />
        
        {/* Card */}
        <div className="relative bg-neutral-900 border border-neutral-800 rounded-xl sm:rounded-2xl p-3 sm:p-5 flex items-center justify-center shadow-xl shadow-black/20 overflow-hidden">
          {/* Subtle architectural grid lines */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
              backgroundSize: "16px 16px"
            }}
          />
          
          {/* Central subtle line separating top/bottom half */}
          <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-neutral-800/80 pointer-events-none" />

          {/* Number */}
          <AnimatePresence mode="popLayout">
            <motion.span
              key={formattedValue}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="font-mono text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight tabular-nums relative z-10"
            >
              {formattedValue}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <span className="mt-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-neutral-500">
        {label}
      </span>
    </div>
  );
}

export default function RegistrationCountdown({
  competition,
  competitions = [],
  onSelectCompetition,
  onTimeUp
}) {
  const targetDate = useMemo(() => {
    return getCompetitionStartTime(competition);
  }, [competition]);

  const [timeLeft, setTimeLeft] = useState(() => {
    if (!targetDate) return null;
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      isPassed: false,
    };
  });

  useEffect(() => {
    if (!targetDate) return;

    const calculate = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        if (onTimeUp) onTimeUp();
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        isPassed: false,
      });
    };

    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, [targetDate, onTimeUp]);

  // Formatted date string for user display
  const formattedLaunchString = useMemo(() => {
    if (!targetDate) return "";
    return targetDate.toLocaleString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZoneName: "short"
    });
  }, [targetDate]);

  const competitionLink = useMemo(() => {
    if (!competition) return "/competitions";
    if (competition.slug) return `/competitions/${competition.slug}`;
    if (competition.name && competition.name.toLowerCase().includes("social hub")) {
      return "/competitions/socialhub-2";
    }
    return "/competitions";
  }, [competition]);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-neutral-200/90 shadow-xl relative overflow-hidden">
      {/* Background Decorative Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />

      {/* Top Header & Competition Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-100 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200/80 mb-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-amber-500 -ml-4" />
            <span>Registration Opening Soon</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
            {competition?.name || "Competition Registration"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Official registrations open globally when the countdown finishes.
          </p>
        </div>

        {/* Competition Dropdown (if multiple competitions) */}
        {competitions && competitions.length > 1 && (
          <div className="w-full sm:w-auto min-w-[220px]">
            <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block mb-1.5">
              Select Competition
            </label>
            <Select
              value={competition?._id}
              onValueChange={(val) => onSelectCompetition && onSelectCompetition(val)}
            >
              <SelectTrigger className="w-full bg-neutral-50 border-neutral-200 rounded-xl text-xs font-semibold h-10">
                <SelectValue placeholder="Choose competition" />
              </SelectTrigger>
              <SelectContent>
                {competitions.map((c) => (
                  <SelectItem key={c._id} value={c._id} className="text-xs font-medium">
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Main Countdown Timer Container */}
      <div className="py-8 sm:py-10 relative z-10">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">
            <Clock className="w-3.5 h-3.5 text-neutral-600" />
            <span>Registration Starting In</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 max-w-xl mx-auto">
          <CountdownBlock value={timeLeft?.days || 0} label="Days" />
          <CountdownBlock value={timeLeft?.hours || 0} label="Hours" />
          <CountdownBlock value={timeLeft?.minutes || 0} label="Minutes" />
          <CountdownBlock value={timeLeft?.seconds || 0} label="Seconds" />
        </div>

        {/* Official Scheduled Date Badge */}
        {formattedLaunchString && (
          <div className="mt-8 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-50 border border-neutral-200/80 text-xs sm:text-sm font-semibold text-neutral-700 shadow-2xs text-center">
              <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span>
                Official Launch: <strong className="text-neutral-900">{formattedLaunchString}</strong>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Key Information & Preparation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-neutral-100 relative z-10">
        {/* Tier Pricing Info */}
        <div className="bg-neutral-50/80 rounded-2xl p-4 border border-neutral-200/70">
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-800 mb-1">
            <Tag className="w-3.5 h-3.5 text-neutral-600" />
            <span>Registration Pass</span>
          </div>
          <p className="text-xs text-neutral-500">
            National: <strong className="text-neutral-900 font-bold">₹{competition?.priceNational ?? 150}</strong>
            {" • "}
            Intl: <strong className="text-neutral-900 font-bold">${competition?.priceInternational ?? 2}</strong>
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-1 inline-block">
            Early Bird Tier Available at Launch
          </span>
        </div>

        {/* Eligibility & Modes */}
        <div className="bg-neutral-50/80 rounded-2xl p-4 border border-neutral-200/70">
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-800 mb-1">
            <Globe className="w-3.5 h-3.5 text-neutral-600" />
            <span>Eligibility</span>
          </div>
          <p className="text-xs text-neutral-500">
            Open worldwide to students & young professionals. Individual or team (up to 4).
          </p>
        </div>

        {/* Safe Lock Security */}
        <div className="bg-neutral-50/80 rounded-2xl p-4 border border-neutral-200/70">
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-800 mb-1">
            <Lock className="w-3.5 h-3.5 text-amber-600" />
            <span>Form Locked</span>
          </div>
          <p className="text-xs text-neutral-500">
            Form unlocks automatically when the timer reaches 00:00. No refresh required.
          </p>
        </div>
      </div>

      {/* Action Links & Brief Download */}
      <div className="mt-6 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
          <span>Prepare your credentials and team details in advance.</span>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            href={competitionLink}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-bold shadow-sm transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View Competition Brief</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
