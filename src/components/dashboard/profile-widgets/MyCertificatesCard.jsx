"use client";

import React from "react";
import Link from "next/link";
import { Award, ArrowRight, Trophy, Star, Sparkles, ExternalLink, ShieldCheck } from "lucide-react";

const getBadgeConfig = (type, position) => {
  const t = (type || "").toLowerCase();
  if (t === "winner") {
    return {
      label: position ? `${position} Place` : "Winner",
      icon: Trophy,
      bg: "bg-amber-50 text-amber-700 border-amber-200",
      accent: "from-amber-400 to-amber-600",
      iconBg: "bg-amber-50 text-amber-600",
    };
  }
  if (t === "honorablemention" || t === "honorable mention") {
    return {
      label: "Honorable Mention",
      icon: Star,
      bg: "bg-purple-50 text-purple-700 border-purple-200",
      accent: "from-purple-500 to-indigo-600",
      iconBg: "bg-purple-50 text-purple-600",
    };
  }
  if (t === "top50" || t === "top 50") {
    return {
      label: "Top 50",
      icon: Sparkles,
      bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      accent: "from-emerald-500 to-teal-600",
      iconBg: "bg-emerald-50 text-emerald-600",
    };
  }
  return {
    label: "Participation",
    icon: Award,
    bg: "bg-blue-50 text-blue-700 border-blue-200",
    accent: "from-blue-500 to-indigo-500",
    iconBg: "bg-blue-50 text-blue-600",
  };
};

const MyCertificatesCard = ({ certificates = [] }) => {
  const safeCertificates = Array.isArray(certificates) ? certificates : [];

  if (safeCertificates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 px-4 text-center bg-gray-50/60 rounded-2xl border border-dashed border-gray-200">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-3 shadow-xs">
          <Award className="w-6 h-6 text-blue-500" />
        </div>
        <p className="text-sm font-bold text-gray-900 mb-1">
          No Certificates Found For This Email
        </p>
        <p className="text-xs text-gray-500 max-w-sm mb-4 leading-relaxed">
          If you registered with a different team or email, you can look up your certificate directly in the certificate portal.
        </p>
        <Link
          href="/competitions/get-certificate"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm active:scale-95"
        >
          <span>Find Certificate</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {safeCertificates.map((cert, index) => {
        const serial = cert.certificateSerialNumber || cert.certificateId || `CERT-${index}`;
        const title = cert.event || "Architopia 2.0";
        const badge = getBadgeConfig(cert.type, cert.position);
        const BadgeIcon = badge.icon;
        const certLink = cert.fileUrl || `/competitions/get-certificate/${serial}`;

        return (
          <div
            key={cert._id || serial}
            className="group relative flex flex-col p-4 sm:p-5 bg-white border border-gray-100/90 rounded-2xl hover:border-blue-300 hover:shadow-lg transition-all duration-300"
          >
            {/* Top Accent Line on Hover */}
            <div className={`absolute top-0 left-4 right-4 h-1 rounded-full bg-gradient-to-r ${badge.accent} opacity-0 group-hover:opacity-100 transition-opacity`} />

            <div className="flex items-start justify-between gap-2 mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${badge.iconBg} flex items-center justify-center flex-shrink-0 shadow-xs`}>
                  <BadgeIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-gray-900 leading-tight">
                    {title}
                  </h4>
                  <p className="text-[11px] font-medium text-gray-500 mt-0.5">
                    Issued to {cert.name}
                  </p>
                </div>
              </div>

              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${badge.bg}`}>
                {badge.label}
              </span>
            </div>

            <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>ID: {serial}</span>
              </div>
              <a
                href={certLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors py-1 px-2.5 rounded-lg hover:bg-blue-50"
              >
                <span>View &amp; Download</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyCertificatesCard;
