"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import {
  Twitter,
  Linkedin,
  Facebook,
  Link as LinkIcon,
  Heart,
  Loader2,
} from "lucide-react";
// --- IMPORTED API FUNCTIONS ---
import { likeBlogPost, incrementBlogShares } from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth"; // Import useAuth to check login status

export const ShareButtons = ({ title, postId, initialLikeCount, likes }) => {
  const pathname = usePathname();
  // --- FIX: Get authLoading state from useAuth ---
  const { user, loading: authLoading } = useAuth(); // Get user and loading state
  const url = `${
    process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org"
  }${pathname}`;

  // --- State for Likes ---
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [userHasLiked, setUserHasLiked] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  // --- NEW: State for Sharing ---
  const [isSharing, setIsSharing] = useState(false);

  // Sync with server-side props
  useEffect(() => {
    setLikeCount(initialLikeCount);
  }, [initialLikeCount]);

  useEffect(() => {
    if (!user) return;
    const uid = user.userId || user._id || user.id;
    if (!uid) return;
    const liked = Array.isArray(likes)
      ? likes.some((l) => l === uid || l?._id === uid)
      : false;
    setUserHasLiked(liked);
  }, [user, likes]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
    // Also increment share count on copy
    handleShare();
  };

  // --- NEW: Handle Share Click ---
  const handleShare = async () => {
    if (isSharing) return;
    setIsSharing(true);
    try {
      // Call the API to increment the share count
      await incrementBlogShares(postId);
    } catch (error) {
      console.error("Failed to increment share count:", error);
      // Don't toast an error, as this is a background task
    } finally {
      // Set a timeout to prevent spamming the share button
      setTimeout(() => setIsSharing(false), 3000);
    }
  };

  const shareLinks = [
    {
      name: "Twitter",
      icon: <Twitter size={16} />,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(title)}`,
    },
    {
      name: "LinkedIn",
      icon: <Linkedin size={16} />,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
        url
      )}&title=${encodeURIComponent(title)}`,
    },
    {
      name: "Facebook",
      icon: <Facebook size={16} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        url
      )}`,
    },
  ];

  // --- Handle Like Click ---
  const handleLike = async () => {
    // --- FIX: Add checks for authLoading and !user ---
    if (authLoading) {
      toast("Just a moment...", { icon: "⌛" });
      return;
    }
    if (!user) {
      toast.error("Please log in to like this post.");
      return;
    }
    // --- END FIX ---
    if (isLiking) return;

    setIsLiking(true);

    // Optimistic UI update
    const previousLikeState = userHasLiked;
    const previousLikeCount = likeCount;

    const newLikeState = !previousLikeState;
    const newLikeCount = newLikeState
      ? previousLikeCount + 1
      : previousLikeCount - 1;

    setUserHasLiked(newLikeState);
    setLikeCount(newLikeCount);

    try {
      // Call the API
      await likeBlogPost(postId);
    } catch (error) {
      // Revert on failure
      setUserHasLiked(previousLikeState);
      setLikeCount(previousLikeCount);
      toast.error("Failed to like post. Please try again.");
    } finally {
      setIsLiking(false);
    }
  };
  // --- END: Handle Like Click ---

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-800">Share this post</h3>
      <div className="flex gap-2 flex-wrap">
        {/* --- Like Button --- */}
        <button
          title="Like post"
          onClick={handleLike}
          // --- FIX: Disable button if auth is loading ---
          disabled={isLiking || authLoading}
          className={`flex items-center justify-center gap-2 h-10 px-4 rounded-full transition-colors ${
            userHasLiked
              ? "bg-red-50 text-red-600 hover:bg-red-100"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          } ${authLoading ? "cursor-wait opacity-70" : ""}`}
        >
          {isLiking ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Heart size={16} className={userHasLiked ? "fill-current" : ""} />
          )}
          <span className="font-medium text-sm">{likeCount}</span>
        </button>
        {/* --- END: Like Button --- */}

        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Share on ${link.name}`}
            // --- ADDED onClick HANDLER ---
            onClick={handleShare}
            className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 hover:text-black transition-colors"
          >
            {link.icon}
          </a>
        ))}
        <button
          title="Copy link"
          onClick={copyToClipboard}
          className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 hover:text-black transition-colors"
        >
          <LinkIcon size={16} />
        </button>
      </div>
    </div>
  );
};
