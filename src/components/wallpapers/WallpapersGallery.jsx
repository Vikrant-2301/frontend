"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Download,
  Heart,
  Eye,
  Sparkles,
  Monitor,
  Smartphone,
  Layers,
  SlidersHorizontal,
  RefreshCw,
  Check,
  Share2,
  Lock,
} from "lucide-react";
import {
  fetchWallpapers,
  downloadWallpaperApi,
  downloadWallpaperFileApi,
  toggleLikeWallpaperApi,
} from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import WallpaperPreviewModal from "./WallpaperPreviewModal";
import AuthPromptModal from "./AuthPromptModal";

const CATEGORIES = [
  "All",
  "Minimalist",
  "Brutalism",
  "Futuristic",
  "Parametric",
  "Skyscrapers",
  "Interior",
  "Landscape",
  "Abstract",
  "Concept",
  "Urban",
];

const ASPECT_RATIOS = [
  { label: "All Dimensions", value: "All", icon: SlidersHorizontal },
  { label: "Desktop (16:9)", value: "16:9", icon: Monitor },
  { label: "Mobile (9:16)", value: "9:16", icon: Smartphone },
  { label: "Ultrawide (21:9)", value: "21:9", icon: Layers },
];

const SORT_OPTIONS = [
  { label: "✨ Latest Drops", value: "newest" },
  { label: "⬇️ Most Downloaded", value: "downloads" },
  { label: "🔥 Most Popular", value: "popular" },
];

export default function WallpapersGallery() {
  const { user } = useAuth();

  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [aspectRatio, setAspectRatio] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  // Modals state
  const [selectedWallpaper, setSelectedWallpaper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTitle, setAuthModalTitle] = useState("");

  const loadWallpapers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchWallpapers({
        category: category !== "All" ? category : undefined,
        aspectRatio: aspectRatio !== "All" ? aspectRatio : undefined,
        search: search.trim() || undefined,
        sort,
        page: 1,
        limit: 30,
      });

      if (data && data.wallpapers) {
        setWallpapers(data.wallpapers);
        setPagination(data.pagination || { page: 1, totalPages: 1, total: data.wallpapers.length });
      } else {
        setWallpapers([]);
        setPagination({ page: 1, totalPages: 1, total: 0 });
      }
    } catch (error) {
      console.error("Error fetching wallpapers:", error);
      setWallpapers([]);
    } finally {
      setLoading(false);
    }
  }, [category, aspectRatio, search, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadWallpapers();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadWallpapers]);

  const handleOpenPreview = (item) => {
    setSelectedWallpaper(item);
    setIsModalOpen(true);
  };

  const handleQuickDownload = async (e, item) => {
    e.stopPropagation();
    if (!user) {
      setAuthModalTitle(item.title);
      setShowAuthModal(true);
      return;
    }

    try {
      toast.loading(`Preparing download for "${item.title}"...`, { id: `download-${item._id}` });
      const ext = item.mimeType === "image/png" ? "png" : item.mimeType === "image/webp" ? "webp" : "jpg";
      const cleanTitle = (item.title || "wallpaper")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "wallpaper";
      const cleanRatio = (item.aspectRatio || "16-9").replace(":", "x");
      const fileName = `${cleanTitle}-${cleanRatio}.${ext}`;

      // Update real download count in local state
      setWallpapers((prev) =>
        prev.map((w) => (w._id === item._id ? { ...w, downloads: (w.downloads || 0) + 1 } : w))
      );

      // Download directly with multi-tier streaming and direct CDN fallbacks
      await downloadWallpaperFileApi(item._id, fileName, item.imageUrl);

      toast.success("Wallpaper downloaded!", { id: `download-${item._id}` });
    } catch (error) {
      console.error("Quick download error:", error);
      const errorMsg = error?.message || error?.response?.data?.error || "Download failed. Please try again.";
      toast.error(errorMsg, {
        id: `download-${item._id}`,
      });

      if (errorMsg.toLowerCase().includes("logged in")) {
        setAuthModalTitle(item.title);
        setShowAuthModal(true);
      }
    }
  };

  const handleQuickLike = async (e, item) => {
    e.stopPropagation();
    if (!user) {
      setAuthModalTitle(item.title);
      setShowAuthModal(true);
      return;
    }

    const userId = user.id || user._id;

    try {
      const res = await toggleLikeWallpaperApi(item._id);
      setWallpapers((prev) =>
        prev.map((w) => {
          if (w._id === item._id) {
            let updatedLikedBy = Array.isArray(w.likedBy) ? [...w.likedBy] : [];
            if (res.liked) {
              if (!updatedLikedBy.includes(userId)) updatedLikedBy.push(userId);
            } else {
              updatedLikedBy = updatedLikedBy.filter((id) => id !== userId && id?._id !== userId);
            }
            return { ...w, likes: res.likes, likedBy: updatedLikedBy };
          }
          return w;
        })
      );
      toast.success(res.liked ? "Added to favorites!" : "Removed from favorites");
    } catch (error) {
      console.error("Quick like error:", error);
      toast.error("Could not update like status.");
    }
  };

  const currentUserId = user?.id || user?._id;

  return (
    <div className="min-h-screen bg-[#07080c] text-white pt-24 pb-20 selection:bg-blue-500 selection:text-white">
      {/* Background ambient gradient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-blue-600/15 via-indigo-600/10 to-transparent rounded-full blur-[140px]" />
        <div className="absolute top-[600px] -left-40 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-[900px] -right-40 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Hero Header ────────────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 pt-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-4 shadow-inner"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>DiscoverArch Curated Vault</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.15]"
          >
            Architectural <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              Wallpapers & Visuals
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Ultra-high definition 4K & 8K wallpapers curated for architects, spatial designers, and aesthetic workspaces. Free high-res downloads for community members.
          </motion.p>
        </div>

        {/* ─── Control Bar: Search, Orientation, Sort ──────────────── */}
        <div className="bg-[#10121a]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-4 sm:p-5 shadow-2xl mb-8 space-y-4">
          {/* Top Row: Search Input & Aspect Ratio Buttons */}
          <div className="flex flex-col md:flex-row items-center gap-3">
            {/* Search Bar */}
            <div className="relative w-full md:flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by architectural style, concrete, curves, interior..."
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] focus:bg-white/[0.09] border border-white/10 focus:border-blue-500/50 text-white placeholder:text-slate-500 text-sm outline-none transition-all shadow-inner"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Aspect Ratio Filter Tabs */}
            <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              {ASPECT_RATIOS.map((opt) => {
                const Icon = opt.icon;
                const active = aspectRatio === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setAspectRatio(opt.value)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                      active
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                        : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white border border-white/5"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sort Dropdown */}
            <div className="relative w-full md:w-auto">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full md:w-auto px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs font-medium outline-none cursor-pointer hover:bg-white/[0.08] transition-all"
              >
                {SORT_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value} className="bg-[#12141c] text-white">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Bottom Row: Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none pt-1 border-t border-white/[0.06]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mr-1 flex-shrink-0 flex items-center gap-1">
              <Filter className="w-3 h-3" />
              Styles:
            </span>
            {CATEGORIES.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-white text-black font-semibold shadow-lg shadow-white/10"
                      : "bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.07] border border-white/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── Gallery Grid ───────────────────────────────────────── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-[16/10] bg-white/[0.03] border border-white/[0.05] rounded-3xl animate-pulse"
              />
            ))}
          </div>
        ) : wallpapers.length === 0 ? (
          <div className="text-center py-20 bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-3xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-4">
              <Layers className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {search || category !== "All" || aspectRatio !== "All"
                ? "No matching wallpapers found"
                : "No Wallpapers Available Yet"}
            </h3>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              {search || category !== "All" || aspectRatio !== "All"
                ? "Try adjusting your search keywords or switching category filters."
                : "The admin will be uploading new high-resolution architectural wallpapers soon. Please check back shortly!"}
            </p>
            {(search || category !== "All" || aspectRatio !== "All") && (
              <button
                onClick={() => {
                  setCategory("All");
                  setAspectRatio("All");
                  setSearch("");
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
              >
                Reset All Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wallpapers.map((item, index) => {
              const isPortrait = item.aspectRatio === "9:16";
              const isLiked = currentUserId && Array.isArray(item.likedBy) && item.likedBy.some((id) => id === currentUserId || id?._id === currentUserId);

              return (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  onClick={() => handleOpenPreview(item)}
                  className="group relative bg-[#0e1017] border border-white/10 hover:border-blue-500/40 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Image Stage */}
                  <div
                    className={`relative w-full overflow-hidden bg-black ${
                      isPortrait ? "aspect-[9/13]" : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-black/60 backdrop-blur-md text-white/90 border border-white/10 uppercase tracking-wider">
                          {item.category}
                        </span>
                        {item.featured && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/30">
                            <Sparkles className="w-3 h-3" />
                            Featured
                          </span>
                        )}
                      </div>

                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-black/60 backdrop-blur-md text-white/80 border border-white/10">
                        {item.aspectRatio}
                      </span>
                    </div>

                    {/* Hover Quick Action Buttons */}
                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-black/40 backdrop-blur-[2px]">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenPreview(item);
                        }}
                        className="p-3 rounded-2xl bg-white text-black hover:bg-slate-200 shadow-xl transition-transform duration-150 hover:scale-110"
                        title="Preview Wallpaper"
                      >
                        <Eye className="w-5 h-5" />
                      </button>

                      <button
                        onClick={(e) => handleQuickDownload(e, item)}
                        className="p-3 rounded-2xl bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-500/30 transition-transform duration-150 hover:scale-110"
                        title="Download High-Res"
                      >
                        <Download className="w-5 h-5" />
                      </button>

                      <button
                        onClick={(e) => handleQuickLike(e, item)}
                        className={`p-3 rounded-2xl border shadow-xl transition-transform duration-150 hover:scale-110 ${
                          isLiked
                            ? "bg-rose-500/30 border-rose-500/50 text-rose-400"
                            : "bg-black/70 border-white/20 text-white hover:text-rose-400 hover:border-rose-400/40"
                        }`}
                        title={isLiked ? "Unlike" : "Save to favorites"}
                      >
                        <Heart className={`w-5 h-5 ${isLiked ? "fill-rose-400" : ""}`} />
                      </button>
                    </div>

                    {/* Bottom Metadata inside Image */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs text-white pointer-events-none">
                      <div className="truncate pr-2">
                        <h3 className="font-bold text-white tracking-tight truncate text-sm">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-slate-300 truncate">
                          {item.authorName || "DiscoverArch Studio"}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-[11px] text-slate-300 flex-shrink-0 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10">
                        <span className="flex items-center gap-1" title="Real download count">
                          <Download className="w-3 h-3 text-blue-400" />
                          {(item.downloads || 0).toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1" title="Real community likes">
                          <Heart className={`w-3 h-3 ${isLiked ? "fill-rose-400 text-rose-400" : "text-rose-400"}`} />
                          {(item.likes || 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox / Preview Modal */}
      <WallpaperPreviewModal
        wallpaper={selectedWallpaper}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedWallpaper(null);
        }}
        onWallpaperUpdated={(id, updates) => {
          setWallpapers((prev) =>
            prev.map((w) => (w._id === id ? { ...w, ...updates } : w))
          );
        }}
      />

      {/* Auth Gating Modal */}
      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        wallpaperTitle={authModalTitle}
      />
    </div>
  );
}
