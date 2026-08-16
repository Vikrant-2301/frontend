"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Download,
  Heart,
  Eye,
  Sparkles,
  Layers,
  Monitor,
  Smartphone,
  HardDrive,
  Copy,
  Check,
  Loader2,
  RefreshCw,
  MoreHorizontal,
  Cloud,
} from "lucide-react";
import {
  fetchWallpapers,
  deleteWallpaperApi,
  fetchWallpaperStats,
} from "@/hooks/api";
import { toast } from "sonner";
import AddWallpaperModal from "../modals/AddWallpaperModal";
import EditWallpaperModal from "../modals/EditWallpaperModal";

const formatBytes = (bytes, decimals = 1) => {
  if (!bytes || bytes === 0) return "N/A";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

export default function WallpapersTable() {
  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [aspectFilter, setAspectFilter] = useState("All");
  const [stats, setStats] = useState({
    totalWallpapers: 0,
    totalDownloads: 0,
    totalLikes: 0,
    featuredWallpapers: 0,
  });

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedWallpaper, setSelectedWallpaper] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [wallpapersRes, statsRes] = await Promise.allSettled([
        fetchWallpapers({
          category: categoryFilter !== "All" ? categoryFilter : undefined,
          aspectRatio: aspectFilter !== "All" ? aspectFilter : undefined,
          search: search.trim() || undefined,
          limit: 50,
        }),
        fetchWallpaperStats(),
      ]);

      if (wallpapersRes.status === "fulfilled" && wallpapersRes.value?.wallpapers) {
        setWallpapers(wallpapersRes.value.wallpapers);
      } else {
        setWallpapers([]);
      }

      if (statsRes.status === "fulfilled" && statsRes.value?.stats) {
        setStats(statsRes.value.stats);
      }
    } catch (error) {
      console.error("Error loading wallpapers table:", error);
      toast.error("Could not fetch wallpapers data.");
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, aspectFilter, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadData]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteWallpaperApi(id);
      toast.success("Wallpaper and Cloudflare R2 asset deleted successfully.");
      setWallpapers((prev) => prev.filter((w) => w._id !== id));
      setStats((prev) => ({
        ...prev,
        totalWallpapers: Math.max(0, prev.totalWallpapers - 1),
      }));
      setDeleteConfirmId(null);
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete wallpaper.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopyUrl = (url, id) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(url);
      setCopiedId(id);
      toast.success("Cloudflare R2 Public URL copied!");
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* ─── Top Stats Grid ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Wallpapers
            </span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.totalWallpapers || wallpapers.length || 0}
          </p>
          <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
            <Cloud className="w-3 h-3 text-emerald-500" />
            Stored in Cloudflare R2
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Downloads
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400">
              <Download className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {(stats.totalDownloads || 0).toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Logged-in community downloads</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Likes
            </span>
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400">
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {(stats.totalLikes || 0).toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Community favorites</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Featured Picks
            </span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.featuredWallpapers || wallpapers.filter((w) => w.featured).length || 0}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Highlighted in showcase</p>
        </div>
      </div>

      {/* ─── Control Bar ───────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Search and Filters */}
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search wallpapers..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Minimalist">Minimalist</option>
            <option value="Brutalism">Brutalism</option>
            <option value="Futuristic">Futuristic</option>
            <option value="Parametric">Parametric</option>
            <option value="Skyscrapers">Skyscrapers</option>
            <option value="Interior">Interior</option>
            <option value="Landscape">Landscape</option>
            <option value="Abstract">Abstract</option>
            <option value="Concept">Concept</option>
            <option value="Urban">Urban</option>
          </select>

          <select
            value={aspectFilter}
            onChange={(e) => setAspectFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium outline-none"
          >
            <option value="All">All Orientations</option>
            <option value="16:9">16:9 Desktop</option>
            <option value="9:16">9:16 Mobile</option>
            <option value="21:9">21:9 Ultrawide</option>
            <option value="4:3">4:3 Tablet</option>
          </select>

          <button
            onClick={loadData}
            disabled={loading}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {/* Add Wallpaper Button */}
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Wallpaper</span>
        </button>
      </div>

      {/* ─── Table ─────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : wallpapers.length === 0 ? (
          <div className="text-center py-20 px-4">
            <Layers className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
              No wallpapers uploaded yet
            </h3>
            <p className="text-xs text-slate-400 mb-4 max-w-sm mx-auto">
              Upload your first high-resolution architectural wallpaper to Cloudflare R2.
            </p>
            <button
              onClick={() => setIsAddOpen(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-all shadow-md"
            >
              Upload Wallpaper
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">Asset Preview</th>
                  <th className="py-3.5 px-4">Title & Studio</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Ratio / Resolution</th>
                  <th className="py-3.5 px-4">File Size</th>
                  <th className="py-3.5 px-4">Stats</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {wallpapers.map((item) => (
                  <tr
                    key={item._id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {/* Preview Thumbnail */}
                    <td className="py-3 px-4">
                      <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-black border border-slate-200 dark:border-slate-700 flex-shrink-0 group">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <a
                          href={item.imageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                          title="View Full Resolution"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>

                    {/* Title & Author */}
                    <td className="py-3 px-4">
                      <div className="max-w-xs">
                        <p className="font-semibold text-slate-900 dark:text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.authorName || "DiscoverArch Studio"}
                        </p>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {item.category}
                      </span>
                    </td>

                    {/* Aspect Ratio & Resolution */}
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-mono text-slate-800 dark:text-slate-200 font-medium">
                          {item.aspectRatio}
                        </span>
                        <p className="text-[10px] text-slate-400 truncate">{item.resolution}</p>
                      </div>
                    </td>

                    {/* File Size */}
                    <td className="py-3 px-4 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                      {formatBytes(item.fileSize)}
                    </td>

                    {/* Downloads & Likes */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                          <Download className="w-3 h-3 text-blue-500" />
                          {(item.downloads || 0).toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                          <Heart className="w-3 h-3 text-rose-500" />
                          {(item.likes || 0).toLocaleString()}
                        </span>
                      </div>
                    </td>

                    {/* Status & Featured */}
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1">
                        {item.isActive ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                            Hidden
                          </span>
                        )}

                        {item.featured && (
                          <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-amber-500 uppercase tracking-wider">
                            <Sparkles className="w-2.5 h-2.5" />
                            Featured
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {/* Copy R2 URL */}
                        <button
                          onClick={() => handleCopyUrl(item.imageUrl, item._id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Copy R2 CDN URL"
                        >
                          {copiedId === item._id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => {
                            setSelectedWallpaper(item);
                            setIsEditOpen(true);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                          title="Edit Wallpaper"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete */}
                        {deleteConfirmId === item._id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDelete(item._id)}
                              disabled={deletingId === item._id}
                              className="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold hover:bg-rose-700"
                            >
                              {deletingId === item._id ? "..." : "Confirm"}
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-1.5 py-1 text-[10px] text-slate-400 hover:text-slate-600"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirmId(item._id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                            title="Delete Wallpaper"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <AddWallpaperModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={(newWallpaper) => {
          setWallpapers((prev) => [newWallpaper, ...prev]);
          setStats((prev) => ({
            ...prev,
            totalWallpapers: prev.totalWallpapers + 1,
          }));
        }}
      />

      <EditWallpaperModal
        wallpaper={selectedWallpaper}
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedWallpaper(null);
        }}
        onSuccess={(updated) => {
          setWallpapers((prev) =>
            prev.map((w) => (w._id === updated._id ? updated : w))
          );
        }}
      />
    </div>
  );
}
