// src/components/blog/AuthorCard.jsx
import React from "react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// --- Helper function for Avatar Fallback ---
const getInitials = (name) => {
  if (!name) return "DA";
  const names = name.split(" ");
  return names.length > 1
    ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
    : name.slice(0, 2).toUpperCase();
};

export const AuthorCard = ({ author }) => {
  if (!author) return null;

  // --- FIX: Use Vercel avatar as a fallback if author.image is missing ---
  const avatarSrc = author.image || `https://avatar.vercel.sh/${author.name}`;

  return (
    <div className="mt-16 pt-8 border-t border-gray-200">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        About the Author
      </h3>
      <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
        <Avatar className="h-16 w-16">
          <AvatarImage src={avatarSrc} alt={author.name} />
          <AvatarFallback>{getInitials(author.name)}</AvatarFallback>
        </Avatar>
        <div>
          <h4 className="text-lg font-bold text-gray-900">{author.name}</h4>
          {/* --- FIX: This will now correctly display the author's bio --- */}
          <p className="text-sm text-gray-600 leading-relaxed mt-1">
            {author.description || "Contributing author at DiscoverArch."}
          </p>
        </div>
      </div>
    </div>
  );
};
