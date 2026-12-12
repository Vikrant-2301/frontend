// src/components/dashboard/profile-widgets/ProfileHeader.jsx
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Share2,
  Check,
  MapPin,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Pencil,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const ProfileHeader = ({ user, onEdit }) => {
  const [copied, setCopied] = useState(false);

  const userInitials =
    ((user.firstName?.charAt(0) || "") +
      (user.lastName?.charAt(0) || user.email?.charAt(0) || "U")).toUpperCase();

  const avatarSrc = user.avatarUrl || `https://avatar.vercel.sh/${user.email}`;

  const profileLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/u/${user.username || user._id}`
      : "";

  const handleShare = () => {
    if (!profileLink) return;
    navigator.clipboard?.writeText(profileLink);
    setCopied(true);
    toast.success("Profile link copied");
    setTimeout(() => setCopied(false), 2000);
  };

  const stats = [
    { label: "Projects", value: user.projects?.length || 0 },
    { label: "Experience", value: user.workExperience?.length || 0 },
    { label: "Skills", value: user.skills?.length || 0 },
  ];

  return (
    <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
      {/* Subtle architectural blueprint top rule */}
      <div className="h-2 w-full bg-[#121417]" />

      <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Left: Avatar + Identity */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
          <div className="relative flex-shrink-0 w-fit">
            <Avatar className="w-16 h-16 sm:w-20 sm:h-20 border border-[#E5E5E0]">
              <AvatarImage src={avatarSrc} alt={user.firstName || "User"} className="object-cover" />
              <AvatarFallback className="text-xl font-bold bg-[#111315] text-white">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            <span
              className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 bg-[#0D9488] rounded-full border-2 border-white"
              title="Active"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-semibold text-[#111315] tracking-tight truncate">
                {user.firstName} {user.lastName}
              </h2>
              {user.role && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F7F7F5] border border-[#E5E5E0] text-[#5C626B] capitalize">
                  {user.role}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mt-0.5 flex-wrap text-xs">
              {user.username && (
                <span className="text-[#1D4ED8] font-medium">@{user.username}</span>
              )}
              {user.username && <span className="text-[#D1D5DB]">•</span>}
              <span className="text-[#5C626B] font-medium">
                {user.professionalTitle || "Member"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2.5 text-xs text-[#5C626B]">
              {user.currentLocation && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#8B919A]" />
                  {user.currentLocation}
                </span>
              )}
              {user.nameOfOrganisation && (
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#8B919A]" />
                  {user.nameOfOrganisation}
                </span>
              )}
              {user.yearOfGraduation && (
                <span className="inline-flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-[#8B919A]" />
                  Class of {user.yearOfGraduation}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Actions + Compact Stats */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 flex-shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#111315] bg-[#F7F7F5] hover:bg-[#EFEFEA] border border-[#E5E5E0] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#0D9488]" />
              ) : (
                <Share2 className="w-3.5 h-3.5 text-[#5C626B]" />
              )}
              {copied ? "Copied" : "Share link"}
            </button>

            <Link href={`/u/${user.username || user._id}`} target="_blank">
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#111315] bg-white hover:bg-[#F7F7F5] border border-[#E5E5E0] transition-colors cursor-pointer">
                <ExternalLink className="w-3.5 h-3.5 text-[#5C626B]" />
                Public profile
              </button>
            </Link>

            {onEdit && (
              <button
                onClick={onEdit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-white bg-[#111315] hover:bg-black transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit profile
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 border border-[#E5E5E0] rounded-md divide-x divide-[#E5E5E0] bg-[#F7F7F5]">
            {stats.map(({ label, value }) => (
              <div key={label} className="px-4 py-1.5 text-center">
                <p className="text-sm font-bold text-[#111315] tabular-nums">{value}</p>
                <p className="text-[11px] text-[#5C626B]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
