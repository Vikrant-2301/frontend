"use client";

import React from "react";
import { usePortfolio } from "../layout";
import { motion } from "framer-motion";
import {
  Mail, Linkedin, Phone, MessageSquare, ToggleLeft,
  CheckCircle2, Clock, Coffee, BanIcon,
} from "lucide-react";

const AVAILABILITY_OPTIONS = [
  { value: "available",        label: "Available for work",  icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  { value: "open",             label: "Open to opportunities", icon: Coffee,    color: "text-blue-600 bg-blue-50 border-blue-200" },
  { value: "busy",             label: "Currently busy",      icon: Clock,        color: "text-amber-600 bg-amber-50 border-amber-200" },
  { value: "prefer-not-to-say", label: "Prefer not to say", icon: BanIcon,      color: "text-gray-500 bg-gray-50 border-gray-200" },
];

const Toggle = ({ checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    className={`relative w-10 h-[22px] rounded-full transition-colors duration-200 focus:outline-none ${checked ? "bg-violet-500" : "bg-gray-200"}`}
  >
    <motion.div
      layout
      className="absolute top-[3px] left-[3px] w-4 h-4 bg-white rounded-full shadow"
      animate={{ x: checked ? 16 : 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    />
  </button>
);

export default function ContactConfigPage() {
  const { portfolio, updatePortfolio } = usePortfolio();
  if (!portfolio) return null;

  const update = (patch) => updatePortfolio(patch);

  return (
    <div className="space-y-6 max-w-2xl">

      {/* ── Availability ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <h2 className="text-sm font-bold text-gray-900 mb-1">Availability Status</h2>
        <p className="text-xs text-gray-500 mb-4">Shown as a badge on your contact section</p>
        <div className="grid grid-cols-2 gap-3">
          {AVAILABILITY_OPTIONS.map(({ value, label, icon: Icon, color }) => {
            const isSelected = portfolio.contactAvailability === value;
            return (
              <button
                key={value}
                onClick={() => update({ contactAvailability: value })}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? `${color} border-current ring-2 ring-offset-1 ring-current/20`
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Contact Links ────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <h2 className="text-sm font-bold text-gray-900 mb-1">Contact Methods</h2>
        <p className="text-xs text-gray-500 mb-4">Choose which contact buttons appear on your portfolio</p>

        <div className="space-y-4">
          {[
            { key: "contactShowEmail",    label: "Email Button",    sub: "Links to your profile email", icon: Mail },
            { key: "contactShowLinkedin", label: "LinkedIn Button", sub: "Links to your LinkedIn profile", icon: Linkedin },
          ].map(({ key, label, sub, icon: Icon }) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
              </div>
              <Toggle checked={portfolio[key] !== false} onChange={(v) => update({ [key]: v })} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Contact Form ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-bold text-gray-900">Contact Form</h2>
          <Toggle
            checked={portfolio.contactFormEnabled !== false}
            onChange={(v) => update({ contactFormEnabled: v })}
          />
        </div>
        <p className="text-xs text-gray-500 mb-4">
          {portfolio.contactFormEnabled !== false
            ? "A contact form is visible on your portfolio. Messages go to your Inbox."
            : "Contact form is hidden. Enable it to receive messages from visitors."}
        </p>

        {portfolio.contactFormEnabled !== false && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Form Title</label>
              <input
                key="title"
                defaultValue={portfolio.contactFormTitle || "Get In Touch"}
                onBlur={(e) => update({ contactFormTitle: e.target.value })}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-violet-400"
                placeholder="Get In Touch"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Subtitle / Tagline</label>
              <input
                key="subtitle"
                defaultValue={portfolio.contactFormSubtitle || "Let's work together"}
                onBlur={(e) => update({ contactFormSubtitle: e.target.value })}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-violet-400"
                placeholder="Let's work together"
              />
            </div>
          </div>
        )}
      </div>

      {/* ── SEO ──────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <h2 className="text-sm font-bold text-gray-900 mb-1">SEO Settings</h2>
        <p className="text-xs text-gray-500 mb-4">Override the default page title and description for search engines</p>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Page Title</label>
            <input
              defaultValue={portfolio.seoTitle || ""}
              onBlur={(e) => update({ seoTitle: e.target.value })}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-violet-400"
              placeholder="John Doe — Architect & Designer"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Meta Description</label>
            <textarea
              rows={2}
              defaultValue={portfolio.seoDescription || ""}
              onBlur={(e) => update({ seoDescription: e.target.value })}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-violet-400 resize-none"
              placeholder="Award-winning architect based in…"
            />
          </div>
        </div>
      </div>

    </div>
  );
}
