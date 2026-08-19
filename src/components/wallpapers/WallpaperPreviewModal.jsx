"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  Heart,
  Share2,
  Monitor,
  Smartphone,
  Maximize2,
  Sparkles,
  Layers,
  HardDrive,
  Calendar,
  Eye,
  Check,
  Loader2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { downloadWallpaperApi, downloadWallpaperFileApi, toggleLikeWallpaperApi } from "@/hooks/api";
import { toast } from "sonner";
import AuthPromptModal from "./AuthPromptModal";

const formatBytes = (bytes, decimals = 1) => {
  if (!bytes || bytes === 0) return "Original 4K";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

export default function WallpaperPreviewModal({
  wallpaper,
  isOpen,
  onClose,
  onWallpaperUpdated,
}) {
  const { user } = useAuth();
  const [deviceMode, setDeviceMode] = useState("raw"); // 'desktop' | 'mobile' | 'raw'
  const [isDownloading, setIsDownloading] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [downloadsCount, setDownloadsCount] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (wallpaper) {
      setLikesCount(wallpaper.likes || 0);
      setDownloadsCount(wallpaper.downloads || 0);
      if (user && wallpaper.likedBy) {
        const userId = (user.id || user._id)?.toString();
        setLiked(wallpaper.likedBy.some((id) => {
          const rawId = (id?._id || id)?.toString();
          return rawId === userId;
        }));
      } else {
        setLiked(false);
      }

      // Smart default mockup according to aspect ratio
      if (wallpaper.aspectRatio === "9:16") {
        setDeviceMode("mobile");
      } else if (wallpaper.aspectRatio === "16:9" || wallpaper.aspectRatio === "21:9") {
        setDeviceMode("desktop");
      } else {
        setDeviceMode("raw");
      }
    }
  }, [wallpaper, user]);

  if (!isOpen || !wallpaper) return null;

  const handleDownload = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setIsDownloading(true);
    try {
      toast.loading("Preparing high-res download...", { id: "download-toast" });
      const ext = wallpaper.mimeType === "image/png" ? "png" : wallpaper.mimeType === "image/webp" ? "webp" : "jpg";
      const cleanTitle = (wallpaper.title || "wallpaper")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "wallpaper";
      const cleanRatio = (wallpaper.aspectRatio || "16-9").replace(":", "x");
      const downloadName = `${cleanTitle}-${cleanRatio}.${ext}`;

      // Update real download counter
      setDownloadsCount((prev) => prev + 1);
      if (onWallpaperUpdated) {
        onWallpaperUpdated(wallpaper._id, { downloads: (wallpaper.downloads || 0) + 1 });
      }

      // Download file with multi-tier streaming and direct CDN fallbacks
      await downloadWallpaperFileApi(wallpaper._id, downloadName, wallpaper.imageUrl);

      toast.success("Wallpaper downloaded successfully!", { id: "download-toast" });
    } catch (error) {
      console.error("Download error:", error);
      const errorMsg = error?.message || error?.response?.data?.error || "Failed to download wallpaper. Please try again.";
      toast.error(errorMsg, {
        id: "download-toast",
      });

      if (errorMsg.toLowerCase().includes("logged in")) {
        setShowAuthModal(true);
      }
    } finally {
      setIsDownloading(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setIsLiking(true);
    try {
      const res = await toggleLikeWallpaperApi(wallpaper._id);
      setLiked(res.liked);
      setLikesCount(res.likes);
      if (onWallpaperUpdated) {
        onWallpaperUpdated(wallpaper._id, { likes: res.likes });
      }
    } catch (error) {
      console.error("Like error:", error);
      toast.error("Could not update like status.");
    } finally {
      setIsLiking(false);
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      const shareUrl = `${window.location.origin}/wallpapers?id=${wallpaper._id}`;
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
            className="relative w-full max-w-6xl max-h-[92vh] bg-[#0c0d14] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row z-10 my-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white/80 hover:text-white border border-white/10 backdrop-blur-md transition-all duration-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left/Top: Interactive Stage & Device Mockup */}
            <div className="relative flex-1 bg-gradient-to-b from-[#10121d] to-[#0a0b10] flex flex-col items-center justify-center p-4 sm:p-8 min-h-[380px] lg:min-h-[600px] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden select-none">
              {/* Background ambient lighting */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

              {/* Device Mockup Mode Switcher */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1 bg-black/50 border border-white/10 p-1 rounded-xl backdrop-blur-md">
                <button
                  onClick={() => setDeviceMode("raw")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    deviceMode === "raw"
                      ? "bg-white/15 text-white shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="Raw Preview"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Raw View</span>
                </button>
                <button
                  onClick={() => setDeviceMode("desktop")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    deviceMode === "desktop"
                      ? "bg-white/15 text-white shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="MacBook Desktop Mockup"
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
                <button
                  onClick={() => setDeviceMode("mobile")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    deviceMode === "mobile"
                      ? "bg-white/15 text-white shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="iPhone Mobile Mockup"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
              </div>

              {/* STAGE DISPLAY */}
              <div className="w-full h-full flex items-center justify-center pt-8 sm:pt-0">
                {deviceMode === "raw" && (
                  <motion.div
                    key="raw"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative max-h-[70vh] max-w-full flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl border border-white/10 group"
                  >
                    <img
                      src={wallpaper.imageUrl}
                      alt={wallpaper.title}
                      className="max-h-[68vh] max-w-full w-auto object-contain rounded-xl"
                    />
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[11px] font-mono text-white/80 border border-white/10">
                      {wallpaper.resolution || "Ultra HD"}
                    </div>
                  </motion.div>
                )}

                {deviceMode === "desktop" && (
                  <motion.div
                    key="desktop"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-[540px] flex flex-col items-center shadow-2xl"
                  >
                    {/* MacBook Display Lid */}
                    <div className="w-full bg-[#1b1e28] rounded-t-2xl p-2.5 pb-2 border-t border-x border-slate-700/60 shadow-2xl">
                      {/* Top Bezel Camera */}
                      <div className="flex items-center justify-center mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-900 border border-slate-700" />
                      </div>
                      {/* Screen */}
                      <div className="relative aspect-[16/10] bg-black rounded-lg overflow-hidden border border-slate-800">
                        <img
                          src={wallpaper.imageUrl}
                          alt={wallpaper.title}
                          className="w-full h-full object-cover"
                        />
                        {/* Simulated macOS Menu Bar */}
                        <div className="absolute top-0 left-0 right-0 h-4 bg-black/40 backdrop-blur-sm flex items-center justify-between px-3 text-[8px] text-white/70 font-sans">
                          <div className="flex items-center gap-2">
                            <span></span>
                            <span className="font-semibold">Finder</span>
                            <span>File</span>
                            <span>Edit</span>
                            <span>View</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span>100%</span>
                            <span>Mon 9:41 AM</span>
                          </div>
                        </div>
                        {/* Simulated macOS Dock */}
                        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-6 px-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl flex items-center gap-1.5 shadow-lg">
                          <div className="w-3.5 h-3.5 rounded-md bg-blue-500" />
                          <div className="w-3.5 h-3.5 rounded-md bg-red-500" />
                          <div className="w-3.5 h-3.5 rounded-md bg-emerald-500" />
                          <div className="w-3.5 h-3.5 rounded-md bg-amber-500" />
                          <div className="w-3.5 h-3.5 rounded-md bg-purple-500" />
                        </div>
                      </div>
                    </div>
                    {/* MacBook Base */}
                    <div className="w-[108%] h-3.5 bg-[#2a2d3b] rounded-b-xl border-t border-slate-600 flex justify-center shadow-2xl">
                      <div className="w-16 h-1 bg-[#1a1c25] rounded-b-md" />
                    </div>
                  </motion.div>
                )}

                {deviceMode === "mobile" && (
                  <motion.div
                    key="mobile"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative w-64 aspect-[9/19.5] bg-black rounded-[42px] p-2.5 border-[4px] border-[#2d3142] shadow-2xl overflow-hidden"
                  >
                    {/* iPhone Screen Content */}
                    <div className="relative w-full h-full rounded-[34px] overflow-hidden">
                      <img
                        src={wallpaper.imageUrl}
                        alt={wallpaper.title}
                        className="w-full h-full object-cover"
                      />
                      {/* Dynamic Island */}
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full flex items-center justify-between px-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                        <div className="w-2 h-2 rounded-full bg-blue-900/40" />
                      </div>
                      {/* Lock Screen Clock simulation */}
                      <div className="absolute top-12 left-0 right-0 text-center text-white select-none">
                        <p className="text-[10px] uppercase font-medium tracking-wider text-white/80">
                          Monday, June 16
                        </p>
                        <h4 className="text-4xl font-extralight tracking-tight text-white drop-shadow-md">
                          09:41
                        </h4>
                      </div>
                      {/* Home Indicator bar */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/60 rounded-full" />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Right/Bottom: Information & Action Details Panel */}
            <div className="w-full lg:w-[420px] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#0c0d14]">
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                      {wallpaper.category || "Architecture"}
                    </span>
                    {wallpaper.featured && (
                      <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        <Sparkles className="w-3 h-3" />
                        Curated Pick
                      </span>
                    )}
                  </div>

                  {/* Share & Like icons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={handleLike}
                      disabled={isLiking}
                      className={`p-2 rounded-xl transition-all ${
                        liked
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : "bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
                      }`}
                      title={liked ? "Unlike" : "Like"}
                    >
                      <Heart className={`w-4 h-4 ${liked ? "fill-rose-400" : ""}`} />
                    </button>
                    <button
                      onClick={handleShare}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
                      title="Share wallpaper link"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Title & Author */}
                <h2 className="text-2xl font-bold text-white tracking-tight leading-snug mb-1">
                  {wallpaper.title}
                </h2>
                <p className="text-xs text-slate-400 mb-4">
                  Curated by <span className="text-slate-200 font-medium">{wallpaper.authorName || "DiscoverArch Studio"}</span>
                </p>

                {/* Description */}
                {wallpaper.description && (
                  <p className="text-xs text-slate-300 leading-relaxed mb-6 bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.05]">
                    {wallpaper.description}
                  </p>
                )}

                {/* Specifications Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-3">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                      <Monitor className="w-3.5 h-3.5 text-blue-400" />
                      <span>Resolution</span>
                    </div>
                    <p className="text-sm font-semibold text-white truncate">
                      {wallpaper.resolution || "3840 x 2160 (4K)"}
                    </p>
                  </div>

                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-3">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                      <Layers className="w-3.5 h-3.5 text-purple-400" />
                      <span>Aspect Ratio</span>
                    </div>
                    <p className="text-sm font-semibold text-white">
                      {wallpaper.aspectRatio || "16:9"} ({wallpaper.aspectRatio === "9:16" ? "Mobile" : "Widescreen"})
                    </p>
                  </div>

                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-3">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                      <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
                      <span>File Size</span>
                    </div>
                    <p className="text-sm font-semibold text-white">
                      {formatBytes(wallpaper.fileSize)}
                    </p>
                  </div>

                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-3">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                      <Download className="w-3.5 h-3.5 text-amber-400" />
                      <span>Downloads</span>
                    </div>
                    <p className="text-sm font-semibold text-white">
                      {downloadsCount.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                {wallpaper.tags && wallpaper.tags.length > 0 && (
                  <div className="mb-6">
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2">
                      Tags & Styles
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {wallpaper.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-xs bg-white/5 text-slate-300 border border-white/5"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Action Footer */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Generating High-Res File...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download Wallpaper</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Free personal license • Clean without watermark</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Auth Gating Modal if non-logged in user tries to download */}
      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        wallpaperTitle={wallpaper.title}
      />
    </>
  );
}
