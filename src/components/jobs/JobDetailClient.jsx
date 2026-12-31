"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Briefcase,
  Clock,
  Users,
  Bookmark,
  Share2,
  Check,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Sparkles,
  Send,
  X,
  Calendar,
  Building2,
} from "lucide-react";
import { toast } from "sonner";
import PageHero from "@/components/blocks/Global/PageHero";
import { JOB_OPENINGS } from "@/data/jobsData";

function ApplyModal({ job, onClose, onSubmitted }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    collegeOrFirm: "",
    portfolioUrl: "",
    resumeUrl: "",
    note: "",
  });
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      toast.error("Please enter your name and email address.");
      return;
    }
    setDone(true);
    onSubmitted?.();
    toast.success(`Application preview saved for ${job.firm}!`);
  };

  const labelCls =
    "block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-1.5";
  const inputCls =
    "h-11 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.97 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-slate-200/90 bg-white text-slate-900 shadow-[0_32px_80px_-24px_rgba(15,23,42,0.28)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close application modal"
          className="absolute right-5 top-5 z-10 w-9 h-9 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-900 hover:border-slate-900 hover:text-white flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!done ? (
          <form onSubmit={handleSubmit}>
            <div className="px-6 sm:px-8 pt-7 pb-6 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    job.sourceType === "direct"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : "bg-amber-50 border-amber-200 text-amber-700"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      job.sourceType === "direct" ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  {job.sourceLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Preview Form
                </span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight text-slate-900 pr-8">
                Apply for {job.role}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {job.firm} · {job.city} · {job.type} · {job.workMode}
              </p>

              <div
                className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2.5 ${
                  job.sourceType === "direct"
                    ? "bg-emerald-50/60 border-emerald-200/70 text-emerald-800"
                    : "bg-amber-50/60 border-amber-200/70 text-amber-800"
                }`}
              >
                {job.sourceType === "direct" ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                )}
                <span>{job.sourceNote}</span>
              </div>
            </div>

            <div className="px-6 sm:px-8 py-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aarav Mehta"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="you@studio.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Phone / WhatsApp</label>
                  <input
                    type="text"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>College or Current Studio</label>
                  <input
                    type="text"
                    placeholder="e.g. SPA Delhi / Studio XYZ"
                    value={form.collegeOrFirm}
                    onChange={(e) => setForm({ ...form, collegeOrFirm: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Portfolio URL</label>
                  <input
                    type="url"
                    placeholder="https://discoverarch.org/u/you"
                    value={form.portfolioUrl}
                    onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Resume / CV Link</label>
                  <input
                    type="url"
                    placeholder="https://drive.google.com/..."
                    value={form.resumeUrl}
                    onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Short Pitch</label>
                <textarea
                  rows={3}
                  placeholder="Share your key projects, software strengths, and availability..."
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all resize-none"
                />
              </div>
            </div>

            <div className="px-6 sm:px-8 py-4 bg-slate-50/80 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] text-slate-400">
                Frontend preview — no data leaves your browser yet.
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-full text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#02091a] hover:bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(2,9,26,0.16)] transition-all cursor-pointer"
                >
                  Send Application <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="px-6 sm:px-10 py-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-900">
              Application Saved (Preview)
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
              Thanks, <strong className="text-slate-900">{form.fullName}</strong>. In the
              live launch, your portfolio and details will be forwarded directly to{" "}
              <strong className="text-slate-900">{job.firm}</strong> for{" "}
              <strong className="text-slate-900">{job.role}</strong>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#02091a] hover:bg-blue-700 px-7 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function JobDetailClient({ job }) {
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const [copied, setCopied] = useState(false);

  const relatedJobs = JOB_OPENINGS.filter((j) => j.id !== job.id).slice(0, 3);

  const getShareUrl = () => {
    if (typeof window === "undefined") return `https://www.discoverarch.org/jobs/${job.slug}`;
    return `${window.location.origin}/jobs/${job.slug}`;
  };

  const handleCopyLink = () => {
    const url = getShareUrl();
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    toast.success(`Direct link copied for ${job.role}!`);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleWhatsAppShare = () => {
    const text = `Check out this opening: ${job.role} at ${job.firm} (${job.city}) — ${getShareUrl()}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const handleLinkedInShare = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getShareUrl())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="bg-[#02091a] font-sans overflow-x-hidden">
      {/* DARK — Slim Architectural Hero */}
      <PageHero
        align="left"
        eyebrow={`${job.firm} · ${job.type}`}
        title={job.role}
        highlight=""
        subtitle={`${job.city} · ${job.workMode} · ${job.compensation}`}
        className="pt-28 pb-16 md:pt-36 md:pb-20"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Openings
          </Link>

          <button
            type="button"
            onClick={() => setShowApply(true)}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
              applied
                ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-200"
                : "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_28px_rgba(37,99,235,0.45)]"
            }`}
          >
            {applied ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Applied (Preview)
              </>
            ) : (
              <>
                Apply via DiscoverArch <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            {copied ? "Link Copied" : "Share This Job"}
          </button>

          <button
            type="button"
            onClick={() => {
              setSaved((v) => !v);
              toast.success(!saved ? "Saved role!" : "Removed from saved");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors cursor-pointer"
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-blue-400 text-blue-400" : ""}`} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </PageHero>

      {/* LIGHT — Calm Editorial Full Job Description */}
      <section className="relative bg-slate-50 text-slate-900 py-14 sm:py-20 border-b border-slate-200/80 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT — Rich Editorial Details */}
          <div className="lg:col-span-8 space-y-6">
            {/* Source Transparency Callout */}
            <div
              className={`rounded-2xl border p-5 flex items-start gap-3.5 ${
                job.sourceType === "direct"
                  ? "bg-emerald-50/75 border-emerald-200/80 text-emerald-900"
                  : "bg-amber-50/75 border-amber-200/80 text-amber-900"
              }`}
            >
              {job.sourceType === "direct" ? (
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              ) : (
                <Sparkles className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              )}
              <div className="text-sm leading-relaxed">
                <span className="font-semibold block mb-0.5">
                  {job.sourceType === "direct"
                    ? "Direct Partner Studio Listing"
                    : "Curated Opening — Forwarded by DiscoverArch"}
                </span>
                <span className="opacity-85">{job.sourceNote}</span>
              </div>
            </div>

            {/* Main Role Document Card */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-[0_16px_44px_-24px_rgba(15,23,42,0.12)] space-y-9">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-3">
                  Overview
                </h2>
                <p className="text-sm sm:text-[15.5px] text-slate-600 leading-relaxed">
                  {job.summary}
                </p>
              </div>

              {job.responsibilities?.length > 0 && (
                <div className="pt-7 border-t border-slate-100">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">
                    Key Responsibilities
                  </h2>
                  <ul className="space-y-3">
                    {job.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements?.length > 0 && (
                <div className="pt-7 border-t border-slate-100">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">
                    What We&apos;re Looking For
                  </h2>
                  <ul className="space-y-3">
                    {job.requirements.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0 mt-2.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.niceToHave?.length > 0 && (
                <div className="pt-7 border-t border-slate-100">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">
                    Good to Have
                  </h2>
                  <ul className="space-y-2.5">
                    {job.niceToHave.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.benefits?.length > 0 && (
                <div className="pt-7 border-t border-slate-100">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">
                    Studio Perks &amp; Growth
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {job.benefits.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm text-slate-700 font-medium"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* About the Firm Card */}
            {job.aboutFirm && (
              <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 flex-shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    About {job.firm}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {job.aboutFirm}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT — Sticky Summary & Direct Share Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-[0_16px_44px_-24px_rgba(15,23,42,0.12)] space-y-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Compensation
                </span>
                <p className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
                  {job.compensation}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                {[
                  { icon: MapPin, label: "Location", value: job.city },
                  { icon: Briefcase, label: "Work Mode", value: `${job.type} · ${job.workMode}` },
                  { icon: Clock, label: "Experience", value: job.experience },
                  { icon: Users, label: "Openings", value: job.positions || "1 Opening" },
                  { icon: Calendar, label: "Joining", value: job.timeline || "Flexible" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-slate-500">
                      <Icon className="w-4 h-4 text-slate-400" />
                      {label}
                    </span>
                    <span className="font-medium text-slate-900 text-right">{value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 block mb-2.5">
                  Software &amp; Skills
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowApply(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#02091a] hover:bg-blue-700 py-3.5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {applied ? "Applied (Preview)" : "Apply via DiscoverArch"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Share Card */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 space-y-3.5">
              <h4 className="text-sm font-semibold text-slate-900">
                Share this opportunity
              </h4>
              <p className="text-xs text-slate-500">
                Direct link opens this exact role page for your friends or studio peers.
              </p>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                <span className="text-xs text-slate-500 truncate flex-1 font-mono">
                  /jobs/{job.slug}
                </span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-400 text-[11px] font-semibold text-slate-700 cursor-pointer flex-shrink-0"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="py-2 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-xs font-semibold text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleLinkedInShare}
                  className="py-2 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  LinkedIn
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Openings */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mt-16 pt-12 border-t border-slate-200/80">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              More Open Positions
            </h2>
            <Link
              href="/jobs"
              className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedJobs.map((rj) => (
              <Link
                key={rj.id}
                href={`/jobs/${rj.slug}`}
                className="group rounded-2xl border border-slate-200/90 bg-white p-5 hover:border-blue-300 hover:shadow-[0_14px_30px_-16px_rgba(37,99,235,0.18)] transition-all"
              >
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border mb-3 ${
                    rj.sourceType === "direct"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                      : "bg-amber-50 text-amber-700 border-amber-200/80"
                  }`}
                >
                  {rj.sourceLabel}
                </span>
                <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {rj.role}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {rj.firm} · {rj.city}
                </p>
                <p className="text-xs font-semibold text-slate-800 mt-4 pt-3 border-t border-slate-100">
                  {rj.compensation}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showApply && (
          <ApplyModal
            job={job}
            onClose={() => setShowApply(false)}
            onSubmitted={() => setApplied(true)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
