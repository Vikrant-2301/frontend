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
import { MoreHorizontal, Eye, Share2, Check } from "lucide-react";
import Link from "next/link";
import { toast } from "react-hot-toast";

const ProfileHeader = ({ user }) => {
  const [copied, setCopied] = useState(false);

  const userInitials =
    (user.firstName?.charAt(0) || "") +
    (user.lastName?.charAt(0) || user.email.charAt(0) || "U").toUpperCase();

  // --- NEW: Dynamic Avatar Logic ---
  const avatarSrc = user.avatarUrl || `https://avatar.vercel.sh/${user.email}`;

  // Construct the public profile URL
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

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        {/* --- UPDATE: Use dynamic avatarSrc --- */}
        <Avatar className="w-20 h-20 border-4 border-gray-100 shadow-sm">
          <AvatarImage
            src={avatarSrc}
            alt={user.firstName}
            className="object-cover"
          />
          <AvatarFallback className="text-2xl font-bold bg-slate-100 text-slate-500">
            {userInitials}
          </AvatarFallback>
        </Avatar>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <MoreHorizontal />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link
                href={`/profile/${user.username || user._id}`}
                target="_blank"
              >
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
              <span>{copied ? "Link Copied" : "Share Profile"}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          {user.firstName} {user.lastName}
        </h2>
        {user.username && (
          <p className="text-sm text-blue-600 font-medium mb-1">
            @{user.username}
          </p>
        )}
        <p className="text-gray-500">{user.professionalTitle || "Member"}</p>
      </div>
    </div>
  );
};

export default ProfileHeader;
