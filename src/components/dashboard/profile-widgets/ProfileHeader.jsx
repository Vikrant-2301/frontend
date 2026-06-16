// src/components/dashboard/profile-widgets/ProfileHeader.jsx
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Eye,
  Share2,
  Check,
  MapPin,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Edit3,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { motion } from "framer-motion";

const ProfileHeader = ({ user, onEdit }) => {
  const [copied, setCopied] = useState(false);

  const userInitials =
    (user.firstName?.charAt(0) || "") +
    (user.lastName?.charAt(0) || user.email.charAt(0) || "U").toUpperCase();

  const avatarSrc = user.avatarUrl || `https://avatar.vercel.sh/${user.email}`;

  const profileLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/profile/${user.username || user._id}`
      : "";

  const handleShare = () => {
    if (!profileLink) return;
    navigator.clipboard.writeText(profileLink);
    setCopied(true);
    toast.success("Public profile link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  // Stats
  const stats = [
    { label: "Projects", value: user.projects?.length || 0 },
    { label: "Experience", value: user.workExperience?.length || 0 },
    { label: "Skills", value: user.skills?.length || 0 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Cover Banner */}
      <div
        className="h-32 w-full relative"
        style={{
          background: `linear-gradient(135deg, #1d1d1f 0%, #2d2d30 40%, #0071e3 100%)`,
        }}
      >
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 50%, white 1px, transparent 1px), radial-gradient(circle at 75% 50%, white 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
        {/* Top-right actions */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 bg-white/10 backdrop-blur-sm text-white/80 hover:bg-white/20 rounded-xl transition-colors border border-white/20">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl shadow-xl border-gray-100">
              <DropdownMenuItem asChild>
                <Link href={`/profile/${user.username || user._id}`} target="_blank">
                  <Eye className="mr-2 h-4 w-4" />
                  <span>View Public Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleShare}>
                {copied ? (
                  <Check className="mr-2 h-4 w-4 text-green-600" />
                ) : (
                  <Share2 className="mr-2 h-4 w-4" />
                )}
                <span>{copied ? "Link Copied!" : "Share Profile"}</span>
              </DropdownMenuItem>
              {onEdit && (
                <DropdownMenuItem onClick={onEdit}>
                  <Edit3 className="mr-2 h-4 w-4" />
                  <span>Edit Profile</span>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Avatar + Info */}
      <div className="px-6 pb-6">
        {/* Avatar row */}
        <div className="flex items-end justify-between -mt-10 mb-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <Avatar className="w-20 h-20 border-4 border-white shadow-xl ring-2 ring-gray-100">
              <AvatarImage src={avatarSrc} alt={user.firstName} className="object-cover" />
              <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            <div className="absolute bottom-1 right-1 h-4 w-4 bg-emerald-500 rounded-full border-2 border-white shadow-sm" />
          </motion.div>

          {/* Share / View buttons */}
          <div className="flex gap-2">
            <Link href={`/profile/${user.username || user._id}`} target="_blank">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
                <ExternalLink className="w-3.5 h-3.5" /> Public Profile
              </button>
            </Link>
          </div>
        </div>

        {/* Name & title */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            {user.firstName} {user.lastName}
          </h2>
          {user.username && (
            <p className="text-sm text-blue-600 font-semibold mt-0.5">@{user.username}</p>
          )}
          <p className="text-gray-500 font-medium mt-1">
            {user.professionalTitle || "Member"}
          </p>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-gray-500">
            {user.currentLocation && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                {user.currentLocation}
              </span>
            )}
            {user.nameOfOrganisation && (
              <span className="flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                {user.nameOfOrganisation}
              </span>
            )}
            {user.yearOfGraduation && (
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
                Class of {user.yearOfGraduation}
              </span>
            )}
          </div>
        </div>

        {/* Mini stats bar */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
          {stats.map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-xl font-bold text-gray-900">{value}</p>
              <p className="text-xs text-gray-500 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
