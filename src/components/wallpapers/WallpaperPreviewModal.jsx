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
  Check,
  Loader2,
  ShieldCheck,
  LayoutTemplate,
  Copy,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { downloadWallpaperFileApi, toggleLikeWallpaperApi } from "@/hooks/api";
import { toast } from "sonner";
import AuthPromptModal from "./AuthPromptModal";

/* ─── Helpers ─────────────────────────────────────────────── */
const formatBytes = (bytes, decimals = 1) => {
  if (!bytes || bytes === 0) return "Original 4K";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

const formatAspectLabel = (ar) => {
  if (ar === "9:16") return "Portrait";
  if (ar === "21:9") return "Ultrawide";
  if (ar === "16:9") return "Widescreen";
  return ar || "Standard";
};

/* ─── Spec Tile ───────────────────────────────────────────── */
function SpecTile({ icon: Icon, iconColor, label, value }) {
  return (
    <div
      className="p-3.5 rounded-xl border flex flex-col gap-1.5"
      style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.07)" }}
    >
      <div className="flex items-center gap-2">
        <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: iconColor }} />
        <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600">{label}</span>
      </div>
      <p className="text-sm font-bold text-white leading-snug">{value}</p>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────────── */
export default function WallpaperPreviewModal({
  wallpaper,
  isOpen,
  onClose,
  onWallpaperUpdated,
}) {
  const { user } = useAuth();
  const [deviceMode, setDeviceMode] = useState("desktop");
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
        setLiked(
          wallpaper.likedBy.some((id) => {
            const rawId = (id?._id || id)?.toString();
            return rawId === userId;
          })
        );
      } else {
        setLiked(false);
      }

      if (wallpaper.aspectRatio === "9:16") setDeviceMode("mobile");
      else if (wallpaper.aspectRatio === "16:9" || wallpaper.aspectRatio === "21:9") setDeviceMode("desktop");
      else setDeviceMode("raw");
    }
  }, [wallpaper, user]);

  /* Close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    if (isOpen) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!isOpen || !wallpaper) return null;

  /* ── Download ── */
  const handleDownload = async () => {
    if (!user) { setShowAuthModal(true); return; }
    setIsDownloading(true);
    try {
      toast.loading("Preparing high-res download...", { id: "dl-modal" });
      const ext = wallpaper.mimeType === "image/png" ? "png" : wallpaper.mimeType === "image/webp" ? "webp" : "jpg";
      const cleanTitle =
        (wallpaper.title || "wallpaper").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "wallpaper";
      const cleanRatio = (wallpaper.aspectRatio || "16-9").replace(":", "x");
      const downloadName = `${cleanTitle}-${cleanRatio}.${ext}`;

      setDownloadsCount((p) => p + 1);
      if (onWallpaperUpdated)
        onWallpaperUpdated(wallpaper._id, { downloads: (wallpaper.downloads || 0) + 1 });

      await downloadWallpaperFileApi(wallpaper._id, downloadName, wallpaper.imageUrl);
      toast.success("Wallpaper downloaded successfully!", { id: "dl-modal" });
    } catch (error) {
      const msg = error?.message || "Failed to download wallpaper. Please try again.";
      toast.error(msg, { id: "dl-modal" });
      if (msg.toLowerCase().includes("logged in")) setShowAuthModal(true);
    } finally {
      setIsDownloading(false);
    }
  };

  /* ── Like ── */
  const handleLike = async () => {
    if (!user) { setShowAuthModal(true); return; }
    setIsLiking(true);
    try {
      const res = await toggleLikeWallpaperApi(wallpaper._id);
      setLiked(res.liked);
      setLikesCount(res.likes);
      if (onWallpaperUpdated) onWallpaperUpdated(wallpaper._id, { likes: res.likes });
    } catch {
      toast.error("Could not update like status.");
    } finally {
      setIsLiking(false);
    }
  };

  /* ── Share ── */
  const handleShare = () => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}/wallpapers?id=${wallpaper._id}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const DEVICE_TABS = [
    { key: "raw", label: "Raw View", icon: Maximize2 },
    { key: "desktop", label: "Desktop", icon: Monitor },
    { key: "mobile", label: "Mobile", icon: Smartphone },
  ];

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0"
            style={{ background: "rgba(2,9,26,0.92)", backdropFilter: "blur(16px)" }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.08 }}
            className="relative w-full max-w-6xl max-h-[92vh] flex flex-col lg:flex-row rounded-2xl overflow-hidden border z-10 shadow-2xl"
            style={{ background: "#0b0d1a", borderColor: "rgba(255,255,255,0.09)" }}
          >
            {/* Top edge accent */}
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(29,78,216,0.5), transparent)" }} />

            {/* ─ Close ─ */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-30 p-2 rounded-xl transition-all"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8" }}
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* ═══════════════════════════════════════════════════
                LEFT — Device Mockup Preview Stage
            ═══════════════════════════════════════════════════ */}
            <div
              className="relative flex-1 flex flex-col items-center justify-center min-h-[340px] lg:min-h-[600px] border-b lg:border-b-0 lg:border-r overflow-hidden"
              style={{ background: "linear-gradient(160deg, #0e1120 0%, #07080f 100%)", borderColor: "rgba(255,255,255,0.07)" }}
            >
              {/* Ambient glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full pointer-events-none opacity-20"
                style={{ background: "radial-gradient(circle, rgba(29,78,216,0.5) 0%, transparent 70%)" }} />

              {/* Device mode tabs */}
              <div
                className="absolute top-4 left-4 z-20 flex items-center gap-1 p-1 rounded-xl"
                style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.09)", backdropFilter: "blur(12px)" }}
              >
                {DEVICE_TABS.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setDeviceMode(key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      deviceMode === key ? "text-white" : "text-slate-500 hover:text-slate-300"
                    }`}
                    style={deviceMode === key ? { background: "rgba(255,255,255,0.12)" } : {}}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}
              </div>

              {/* Stage */}
              <div className="w-full h-full flex items-center justify-center p-6 sm:p-10 pt-14 sm:pt-14">
                <AnimatePresence mode="wait">
                  {deviceMode === "raw" && (
                    <motion.div
                      key="raw"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="relative max-h-[65vh] max-w-full flex items-center justify-center rounded-xl overflow-hidden border shadow-2xl"
                      style={{ borderColor: "rgba(255,255,255,0.1)" }}
                    >
                      <img
                        src={wallpaper.imageUrl}
                        alt={wallpaper.title}
                        className="max-h-[63vh] max-w-full w-auto object-contain rounded-lg"
                      />
                      <div
                        className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md text-[10px] font-mono"
                        style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.1)" }}
                      >
                        {wallpaper.resolution || "Ultra HD"}
                      </div>
                    </motion.div>
                  )}

                  {deviceMode === "desktop" && (
                    <motion.div
                      key="desktop"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="w-full max-w-[520px] flex flex-col items-center drop-shadow-2xl"
                    >
                      {/* MacBook lid */}
                      <div className="w-full rounded-t-2xl p-2.5 pb-2 border-t border-x"
                        style={{ background: "#1a1d2e", borderColor: "#2d304a" }}>
                        <div className="flex justify-center mb-1.5">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#0f1018", border: "1px solid #2d304a" }} />
                        </div>
                        {/* Screen */}
                        <div className="relative aspect-[16/10] bg-black rounded-lg overflow-hidden border border-slate-800">
                          <img src={wallpaper.imageUrl} alt={wallpaper.title} className="w-full h-full object-cover" />
                          {/* Menu bar */}
                          <div className="absolute top-0 left-0 right-0 h-4 flex items-center justify-between px-3 text-[7px]"
                            style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(8px)", color: "rgba(255,255,255,0.65)" }}>
                            <div className="flex items-center gap-2 font-medium">
                              <span></span>
                              <span>Finder</span><span>File</span><span>Edit</span><span>View</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span>Mon 9:41 AM</span>
                            </div>
                          </div>
                          {/* Dock */}
                          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-6 px-2.5 flex items-center gap-1.5 rounded-xl border"
                            style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(12px)", borderColor: "rgba(255,255,255,0.3)", boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>
                            {["#3b82f6", "#ef4444", "#22c55e", "#f59e0b", "#a855f7"].map((c, i) => (
                              <div key={i} className="w-3.5 h-3.5 rounded-[4px]" style={{ background: c }} />
                            ))}
                          </div>
                        </div>
                      </div>
                      {/* MacBook base */}
                      <div className="w-[108%] h-3.5 rounded-b-xl flex justify-center border-t"
                        style={{ background: "#252838", borderColor: "#3d4060" }}>
                        <div className="w-16 h-1 rounded-b-md" style={{ background: "#16192a" }} />
                      </div>
                    </motion.div>
                  )}

                  {deviceMode === "mobile" && (
                    <motion.div
                      key="mobile"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="relative w-56 aspect-[9/19.5] rounded-[44px] p-2.5 shadow-2xl overflow-hidden"
                      style={{ background: "#000", border: "4px solid #1e2236" }}
                    >
                      <div className="relative w-full h-full rounded-[36px] overflow-hidden">
                        <img src={wallpaper.imageUrl} alt={wallpaper.title} className="w-full h-full object-cover" />
                        {/* Dynamic Island */}
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full" />
                        {/* Lock screen overlay */}
                        <div className="absolute top-10 left-0 right-0 text-center select-none pointer-events-none">
                          <p className="text-[9px] uppercase font-semibold tracking-widest text-white/75 mb-0.5">Monday, June 16</p>
                          <h4 className="text-4xl font-thin tracking-tight text-white drop-shadow-lg">09:41</h4>
                        </div>
                        {/* Home indicator */}
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-[3px] rounded-full" style={{ background: "rgba(255,255,255,0.55)" }} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════
                RIGHT — Info & Actions Panel
            ═══════════════════════════════════════════════════ */}
            <div className="w-full lg:w-[400px] flex flex-col overflow-y-auto" style={{ background: "#0b0d1a" }}>
              <div className="flex-1 p-6 sm:p-7 space-y-5">

                {/* Badges + Like/Share row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] border"
                      style={{ background: "rgba(29,78,216,0.1)", borderColor: "rgba(29,78,216,0.25)", color: "#60a5fa" }}
                    >
                      {wallpaper.category || "Architecture"}
                    </span>
                    {wallpaper.featured && (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border"
                        style={{ background: "rgba(245,158,11,0.1)", borderColor: "rgba(245,158,11,0.25)", color: "#fcd34d" }}
                      >
                        <Sparkles className="w-2.5 h-2.5" />
                        Curated Pick
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={handleLike}
                      disabled={isLiking}
                      className="p-2 rounded-xl transition-all"
                      style={liked
                        ? { background: "rgba(244,63,94,0.15)", border: "1px solid rgba(244,63,94,0.3)", color: "#fb7185" }
                        : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b" }
                      }
                      title={liked ? "Unlike" : "Like"}
                    >
                      <Heart className={`w-4 h-4 ${liked ? "fill-rose-400" : ""}`} />
                    </button>
                    <button
                      onClick={handleShare}
                      className="p-2 rounded-xl transition-all"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b" }}
                      title="Copy link"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Title & Author */}
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                    {wallpaper.title}
                  </h2>
                  <p className="text-xs mt-1.5" style={{ color: "#475569" }}>
                    Curated by{" "}
                    <span style={{ color: "#94a3b8", fontWeight: 500 }}>
                      {wallpaper.authorName || "DiscoverArch Studio"}
                    </span>
                  </p>
                </div>

                {/* Description */}
                {wallpaper.description && (
                  <p
                    className="text-xs leading-relaxed rounded-xl p-3.5 border"
                    style={{ color: "#94a3b8", background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    {wallpaper.description}
                  </p>
                )}

                {/* Spec grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  <SpecTile icon={Monitor} iconColor="#60a5fa" label="Resolution" value={wallpaper.resolution || "3840 × 2160"} />
                  <SpecTile icon={LayoutTemplate} iconColor="#a78bfa" label="Aspect Ratio" value={`${wallpaper.aspectRatio || "16:9"} (${formatAspectLabel(wallpaper.aspectRatio)})`} />
                  <SpecTile icon={HardDrive} iconColor="#34d399" label="File Size" value={formatBytes(wallpaper.fileSize)} />
                  <SpecTile icon={Download} iconColor="#fbbf24" label="Downloads" value={downloadsCount.toLocaleString()} />
                </div>

                {/* Tags */}
                {wallpaper.tags?.length > 0 && (
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.18em] uppercase mb-2.5" style={{ color: "#334155" }}>
                      Tags &amp; Styles
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {wallpaper.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-xs border"
                          style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.07)", color: "#64748b" }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ─ Download Footer ─ */}
              <div className="p-6 sm:p-7 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60 cursor-pointer shadow-xl"
                  style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 100%)", boxShadow: "0 8px 32px rgba(29,78,216,0.3)" }}
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing Download...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download Wallpaper</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 mt-3 text-[11px]" style={{ color: "#334155" }}>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Free personal license &bull; Clean without watermark</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        wallpaperTitle={wallpaper?.title}
      />
    </>
  );
}
