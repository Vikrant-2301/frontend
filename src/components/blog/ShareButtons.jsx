"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import {
  Twitter,
  Linkedin,
  Facebook,
  Link as LinkIcon,
  Heart,
  Loader2,
  Share2,
} from "lucide-react";
import { likeBlogPost, incrementBlogShares } from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth";

export const ShareButtons = ({ title, postId, initialLikeCount, likes }) => {
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();
  const url = `${
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"
  }${pathname}`;

  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [userHasLiked, setUserHasLiked] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [copied, setCopied] = useState(false);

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
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    handleShare();
  };

  const handleShare = async () => {
    if (isSharing) return;
    setIsSharing(true);
    try {
      await incrementBlogShares(postId);
    } catch (_) {}
    setTimeout(() => setIsSharing(false), 3000);
  };

  const handleLike = async () => {
    if (authLoading) {
      toast("Just a moment...", { icon: "⌛" });
      return;
    }
    if (!user) {
      toast.error("Please log in to like this post.");
      return;
    }
    if (isLiking) return;

    setIsLiking(true);
    const prev = userHasLiked;
    const prevCount = likeCount;
    setUserHasLiked(!prev);
    setLikeCount(prev ? prevCount - 1 : prevCount + 1);

    try {
      await likeBlogPost(postId);
    } catch (_) {
      setUserHasLiked(prev);
      setLikeCount(prevCount);
      toast.error("Failed to like post. Please try again.");
    } finally {
      setIsLiking(false);
    }
  };

  const shareLinks = [
    {
      name: "Twitter / X",
      icon: <Twitter size={15} />,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    },
    {
      name: "LinkedIn",
      icon: <Linkedin size={15} />,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
    },
    {
      name: "Facebook",
      icon: <Facebook size={15} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <div className="w-full">
      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
        <Share2 size={12} className="text-blue-600" />
        Share this post
      </h3>

      <div className="flex items-center gap-2 flex-wrap">
        {/* Like Button */}
        <button
          title={userHasLiked ? "Unlike" : "Like this post"}
          onClick={handleLike}
          disabled={isLiking || authLoading}
          className={`flex items-center gap-2 h-10 px-4 rounded-full text-sm font-bold transition-all border ${
            userHasLiked
              ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100 shadow-sm"
              : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-800"
          } ${authLoading ? "cursor-wait opacity-60" : ""}`}
        >
          {isLiking ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Heart
              size={14}
              className={`transition-transform ${userHasLiked ? "fill-current scale-110" : ""}`}
            />
          )}
          <span>{likeCount}</span>
        </button>

        {/* Social Share Links */}
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Share on ${link.name}`}
            onClick={handleShare}
            className="flex items-center justify-center w-10 h-10 bg-slate-50 border border-slate-200 rounded-full text-slate-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
          >
            {link.icon}
          </a>
        ))}

        {/* Copy Link */}
        <button
          title="Copy link"
          onClick={copyToClipboard}
          className={`flex items-center justify-center w-10 h-10 rounded-full text-sm border transition-all duration-200 ${
            copied
              ? "bg-green-50 border-green-200 text-green-600"
              : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 hover:-translate-y-0.5 hover:shadow-sm"
          }`}
        >
          {copied ? (
            <span className="text-[9px] font-bold uppercase tracking-wide">
              ✓
            </span>
          ) : (
            <LinkIcon size={15} />
          )}
        </button>
      </div>
    </div>
  );
};
