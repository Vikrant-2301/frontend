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
  Check,
} from "lucide-react";
import { likeBlogPost, incrementBlogShares } from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth";

export const ShareButtons = ({ title, postId, initialLikeCount, likes, compact = false }) => {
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
    setTimeout(() => setCopied(false), 2200);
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
      icon: <Twitter size={14} />,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      hoverClass: "hover:bg-sky-50 hover:text-sky-500 hover:border-sky-200",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin size={14} />,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
      hoverClass: "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200",
    },
    {
      name: "Facebook",
      icon: <Facebook size={14} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      hoverClass: "hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200",
    },
  ];

  /* ── Compact layout: horizontal icon strip (for mobile inline card) ── */
  if (compact) {
    return (
      <div className="flex items-center gap-2 flex-wrap">
        <button
          title={userHasLiked ? "Unlike" : "Like this post"}
          onClick={handleLike}
          disabled={isLiking || authLoading}
          className={`flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-bold transition-all border ${
            userHasLiked
              ? "bg-red-50 text-red-500 border-red-200"
              : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
          } ${authLoading ? "cursor-wait opacity-60" : ""}`}
        >
          {isLiking ? <Loader2 size={12} className="animate-spin" /> : <Heart size={12} className={userHasLiked ? "fill-current" : ""} />}
          <span>{likeCount}</span>
        </button>
        {shareLinks.map((link) => (
          <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer"
            title={`Share on ${link.name}`} onClick={handleShare}
            className={`flex items-center justify-center w-9 h-9 bg-slate-50 border border-slate-200 rounded-full text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${link.hoverClass}`}
          >
            {link.icon}
          </a>
        ))}
        <button title="Copy link" onClick={copyToClipboard}
          className={`flex items-center justify-center w-9 h-9 rounded-full border text-xs transition-all duration-200 ${
            copied ? "bg-emerald-50 border-emerald-200 text-emerald-600" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:-translate-y-0.5 hover:shadow-sm"
          }`}
        >
          {copied ? <Check size={13} /> : <LinkIcon size={13} />}
        </button>
      </div>
    );
  }

  /* ── Full sidebar layout ── */
  return (
    <div className="w-full space-y-4">
      {/* Like CTA */}
      <button
        title={userHasLiked ? "Unlike" : "Like this post"}
        onClick={handleLike}
        disabled={isLiking || authLoading}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border font-semibold text-sm transition-all duration-200 group ${
          userHasLiked
            ? "bg-red-50 text-red-600 border-red-200 shadow-[inset_0_0_0_1px_rgba(239,68,68,0.1)]"
            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
        } ${authLoading ? "cursor-wait opacity-60" : ""}`}
      >
        <span className="flex items-center gap-2.5">
          {isLiking ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Heart
              size={15}
              className={`transition-all duration-200 ${
                userHasLiked ? "fill-current text-red-500 scale-110" : "group-hover:scale-110"
              }`}
            />
          )}
          <span>{userHasLiked ? "You liked this" : "Like this article"}</span>
        </span>
        <span
          className={`text-xs font-black tabular-nums px-2 py-0.5 rounded-full ${
            userHasLiked ? "bg-red-100 text-red-500" : "bg-slate-200 text-slate-500"
          }`}
        >
          {likeCount}
        </span>
      </button>

      {/* Social share strip */}
      <div className="flex items-center gap-2">
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Share on ${link.name}`}
            onClick={handleShare}
            className={`flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 text-xs font-semibold transition-all duration-200 hover:-translate-y-px hover:shadow-sm ${link.hoverClass}`}
          >
            {link.icon}
            <span className="hidden 2xl:inline text-[10px]">{link.name.split(" / ")[0]}</span>
          </a>
        ))}

        {/* Copy link */}
        <button
          title="Copy link"
          onClick={copyToClipboard}
          className={`flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl border text-xs font-semibold transition-all duration-200 hover:-translate-y-px hover:shadow-sm ${
            copied
              ? "bg-emerald-50 border-emerald-200 text-emerald-600"
              : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:border-slate-300"
          }`}
        >
          {copied ? (
            <>
              <Check size={13} />
              <span className="hidden 2xl:inline text-[10px]">Copied</span>
            </>
          ) : (
            <>
              <LinkIcon size={13} />
              <span className="hidden 2xl:inline text-[10px]">Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
