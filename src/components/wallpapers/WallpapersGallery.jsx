"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Download,
  Heart,
  Eye,
  Sparkles,
  Monitor,
  Smartphone,
  Layers,
  SlidersHorizontal,
  X,
  ImageIcon,
  ChevronDown,
  TrendingUp,
  Clock,
  Flame,
  LayoutGrid,
} from "lucide-react";
import {
  fetchWallpapers,
  downloadWallpaperFileApi,
  downloadWallpaperApi,
  toggleLikeWallpaperApi,
} from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import WallpaperPreviewModal from "./WallpaperPreviewModal";
import AuthPromptModal from "./AuthPromptModal";

/* ─── Constants ──────────────────────────────────────────── */
const CATEGORIES = [
  "All","Minimalist","Brutalism","Futuristic","Parametric",
  "Skyscrapers","Interior","Landscape","Abstract","Concept","Urban",
];

const ASPECT_RATIOS = [
  { label: "All", value: "All", icon: SlidersHorizontal },
  { label: "Desktop", value: "16:9", icon: Monitor },
  { label: "Mobile", value: "9:16", icon: Smartphone },
  { label: "Ultrawide", value: "21:9", icon: Layers },
];

const SORT_OPTIONS = [
  { label: "Latest Drops", value: "newest", icon: Clock },
  { label: "Most Downloaded", value: "downloads", icon: TrendingUp },
  { label: "Most Popular", value: "popular", icon: Flame },
];

/* ─── Micro-components ───────────────────────────────────── */
function FadeIn({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/[0.06] animate-pulse"
      style={{ background: "rgba(255,255,255,0.02)" }}>
      <div className="aspect-[16/10] bg-gradient-to-br from-white/[0.04] to-transparent" />
    </div>
  );
}

/* ─── Wallpaper Card ─────────────────────────────────────── */
function WallpaperCard({ item, index, currentUserId, onPreview, onDownload, onLike }) {
  const isLiked =
    currentUserId &&
    Array.isArray(item.likedBy) &&
    item.likedBy.some((id) => id === currentUserId || id?._id === currentUserId);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onPreview(item)}
      className="group relative rounded-2xl overflow-hidden cursor-pointer border border-white/[0.07] hover:border-white/20 transition-all duration-500 bg-[#0a0c16]"
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
    >
      {/* Image container */}
      <div className="relative w-full aspect-[16/10] overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />

        {/* Base gradient always visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />

        {/* Hover darkening */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />

        {/* Top-left badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          <span
            className="self-start px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider"
            style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(10px)", color: "rgba(255,255,255,0.85)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            {item.category}
          </span>
          {item.featured && (
            <span
              className="self-start inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-bold"
              style={{ background: "rgba(245,158,11,0.18)", backdropFilter: "blur(10px)", color: "#fcd34d", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              <Sparkles className="w-2.5 h-2.5" />
              Featured
            </span>
          )}
        </div>

        {/* Top-right aspect ratio */}
        <div className="absolute top-3 right-3 pointer-events-none">
          <span
            className="px-2 py-0.5 rounded-lg text-[10px] font-mono"
            style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(10px)", color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            {item.aspectRatio}
          </span>
        </div>

        {/* Hover action buttons — centered */}
        <div className="absolute inset-0 flex items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{ backdropFilter: "blur(2px)" }}>
          <button
            onClick={(e) => { e.stopPropagation(); onPreview(item); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white text-black shadow-xl hover:bg-slate-100 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
          <button
            onClick={(e) => onDownload(e, item)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-xl transition-colors"
            style={{ background: "#1d4ed8", boxShadow: "0 4px 20px rgba(29,78,216,0.4)" }}
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </button>
        </div>

        {/* Bottom meta bar */}
        <div className="absolute bottom-0 left-0 right-0 p-3.5 pt-6 bg-gradient-to-t from-black/90 to-transparent">
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-white text-sm leading-tight truncate">{item.title}</h3>
              <p className="text-[11px] truncate mt-0.5" style={{ color: "#64748b" }}>
                {item.authorName || "DiscoverArch"}
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="flex items-center gap-1 text-[11px]" style={{ color: "#60a5fa" }}>
                <Download className="w-3 h-3" />
                {(item.downloads || 0).toLocaleString()}
              </span>
              <button
                onClick={(e) => onLike(e, item)}
                className={`flex items-center gap-1 text-[11px] transition-colors ${isLiked ? "text-rose-400" : "text-slate-500 hover:text-rose-400"}`}
              >
                <Heart className={`w-3 h-3 ${isLiked ? "fill-rose-400" : ""}`} />
                {(item.likes || 0).toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Main Gallery ───────────────────────────────────────── */
export default function WallpapersGallery() {
  const { user } = useAuth();

  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [aspectRatio, setAspectRatio] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  const [selectedWallpaper, setSelectedWallpaper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTitle, setAuthModalTitle] = useState("");

  const activeSort = SORT_OPTIONS.find((s) => s.value === sort);

  /* Close sort on outside click */
  useEffect(() => {
    const h = (e) => { if (sortRef.current && !sortRef.current.contains(e.target)) setSortOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  /* ── Data fetch ── */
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
      setWallpapers(data?.wallpapers || []);
    } catch {
      setWallpapers([]);
    } finally {
      setLoading(false);
    }
  }, [category, aspectRatio, search, sort]);

  useEffect(() => {
    const t = setTimeout(loadWallpapers, 220);
    return () => clearTimeout(t);
  }, [loadWallpapers]);

  /* ── Event handlers ── */
  const handleOpenPreview = (item) => { setSelectedWallpaper(item); setIsModalOpen(true); };

  const handleQuickDownload = async (e, item) => {
    e.stopPropagation();
    if (!user) { setAuthModalTitle(item.title); setShowAuthModal(true); return; }
    try {
      toast.loading(`Preparing "${item.title}"...`, { id: `dl-${item._id}` });
      const ext = item.mimeType === "image/png" ? "png" : item.mimeType === "image/webp" ? "webp" : "jpg";
      const cleanTitle = (item.title || "wallpaper").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "wallpaper";
      const fileName = `${cleanTitle}-${(item.aspectRatio || "16-9").replace(":", "x")}.${ext}`;
      setWallpapers((p) => p.map((w) => w._id === item._id ? { ...w, downloads: (w.downloads || 0) + 1 } : w));
      await downloadWallpaperFileApi(item._id, fileName, item.imageUrl);
      toast.success("Downloaded!", { id: `dl-${item._id}` });
    } catch (err) {
      const msg = err?.message || "Download failed.";
      toast.error(msg, { id: `dl-${item._id}` });
      if (msg.toLowerCase().includes("logged in")) { setAuthModalTitle(item.title); setShowAuthModal(true); }
    }
  };

  const handleQuickLike = async (e, item) => {
    e.stopPropagation();
    if (!user) { setAuthModalTitle(item.title); setShowAuthModal(true); return; }
    const userId = user.id || user._id;
    try {
      const res = await toggleLikeWallpaperApi(item._id);
      setWallpapers((p) => p.map((w) => {
        if (w._id !== item._id) return w;
        let lb = Array.isArray(w.likedBy) ? [...w.likedBy] : [];
        if (res.liked) { if (!lb.includes(userId)) lb.push(userId); }
        else lb = lb.filter((id) => id !== userId && id?._id !== userId);
        return { ...w, likes: res.likes, likedBy: lb };
      }));
    } catch { toast.error("Could not update like status."); }
  };

  const currentUserId = user?.id || user?._id;
  const hasFilter = category !== "All" || aspectRatio !== "All" || search.trim();

  /* ─── RENDER ─────────────────────────────────────────────── */
  return (
    <div
      className="relative min-h-screen text-white"
      style={{ background: "#02091a", overflowX: "hidden" }}
    >
      {/* ── Background ──────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{ overflow: "hidden" }}>
        {/* Top center glow */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(29,78,216,0.14) 0%, transparent 70%)" }} />
        {/* Bottom left glow */}
        <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(79,70,229,0.1) 0%, transparent 70%)" }} />
        {/* Subtle dot grid */}
        <div className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }} />
        {/* Top edge line */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(29,78,216,0.6), transparent)" }} />
      </div>

      {/* ── Page content ─────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-24">

        {/* ═══ HERO HEADER ═══════════════════════════════════ */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">

          <FadeIn delay={0}>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 border"
              style={{ background: "rgba(29,78,216,0.08)", borderColor: "rgba(29,78,216,0.22)", color: "#60a5fa" }}
            >
              <Sparkles className="w-3 h-3 flex-shrink-0" />
              <span className="text-[10px] font-bold tracking-[0.22em] uppercase">
                DiscoverArch Curated Vault
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.07}>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-4">
              Architectural<br />
              <span className="text-white">Wallpapers &amp; Visuals</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: "rgba(148,163,184,0.8)" }}>
              Ultra-high definition 4K &amp; 8K wallpapers curated for architects and spatial designers.
              Free high-res downloads for DiscoverArch members.
            </p>
          </FadeIn>
        </div>

        {/* ═══ FILTER PANEL ══════════════════════════════════ */}
        <FadeIn delay={0.2}>
          <div
            className="rounded-2xl border mb-8"
            style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.08)" }}
          >
            {/* ── Row 1: Search bar ── */}
            <div className="p-4 sm:p-5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#475569" }} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by style, material, space type..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl text-sm text-white placeholder:text-slate-600 outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(29,78,216,0.55)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; }}
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: "#475569" }}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* ── Row 2: Dimension tabs + Sort ── */}
            <div className="flex flex-wrap items-center gap-2 p-4 sm:p-5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {/* Dimension pills */}
              <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
                {ASPECT_RATIOS.map((opt) => {
                  const Icon = opt.icon;
                  const active = aspectRatio === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setAspectRatio(opt.value)}
                      className="flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
                      style={active
                        ? { background: "#1d4ed8", border: "1px solid rgba(29,78,216,0.6)", color: "#fff" }
                        : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b" }
                      }
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Sort dropdown */}
              <div className="relative flex-shrink-0" ref={sortRef}>
                <button
                  onClick={() => setSortOpen((o) => !o)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b" }}
                >
                  {activeSort && <activeSort.icon className="w-3.5 h-3.5 flex-shrink-0" />}
                  <span className="hidden sm:inline">{activeSort?.label}</span>
                  <span className="sm:hidden">Sort</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${sortOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {sortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-52 rounded-xl border z-50 shadow-2xl shadow-black/50 overflow-hidden"
                      style={{ background: "#0d1020", borderColor: "rgba(255,255,255,0.10)" }}
                    >
                      {SORT_OPTIONS.map((s) => {
                        const SIcon = s.icon;
                        return (
                          <button
                            key={s.value}
                            onClick={() => { setSort(s.value); setSortOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-3 text-xs font-medium transition-colors"
                            style={sort === s.value
                              ? { color: "#60a5fa", background: "rgba(29,78,216,0.1)" }
                              : { color: "#64748b" }
                            }
                          >
                            <SIcon className="w-3.5 h-3.5" />
                            {s.label}
                            {sort === s.value && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400" />}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ── Row 3: Category pills ── */}
            <div className="p-3 sm:p-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="text-[10px] font-bold tracking-[0.2em] uppercase mr-1 flex-shrink-0"
                  style={{ color: "#334155" }}
                >
                  Style
                </span>
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
                      style={active
                        ? { background: "#fff", color: "#000" }
                        : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#475569" }
                      }
                    >
                      {cat}
                    </button>
                  );
                })}
                {hasFilter && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => { setCategory("All"); setAspectRatio("All"); setSearch(""); }}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors"
                    style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ── Results meta ── */}
        {!loading && wallpapers.length > 0 && (
          <div className="flex items-center justify-between mb-5">
            <p className="text-xs" style={{ color: "#334155" }}>
              <span className="font-semibold" style={{ color: "#64748b" }}>{wallpapers.length}</span>{" "}
              wallpaper{wallpapers.length !== 1 ? "s" : ""} found
            </p>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: "#334155" }}>
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Auto grid</span>
            </div>
          </div>
        )}

        {/* ═══ GALLERY ═══════════════════════════════════════ */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : wallpapers.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center py-24 px-6 max-w-sm mx-auto"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 border"
              style={{ background: "rgba(29,78,216,0.07)", borderColor: "rgba(29,78,216,0.18)" }}
            >
              <ImageIcon className="w-8 h-8" style={{ color: "rgba(96,165,250,0.5)" }} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              {hasFilter ? "No matching wallpapers" : "No Wallpapers Yet"}
            </h3>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#475569" }}>
              {hasFilter
                ? "Try a different keyword or adjust your filters."
                : "High-resolution architectural wallpapers are being curated. Check back soon!"}
            </p>
            {hasFilter && (
              <button
                onClick={() => { setCategory("All"); setAspectRatio("All"); setSearch(""); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80"
                style={{ background: "#1d4ed8" }}
              >
                <X className="w-4 h-4" />
                Reset Filters
              </button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {wallpapers.map((item, index) => (
              <WallpaperCard
                key={item._id}
                item={item}
                index={index}
                currentUserId={currentUserId}
                onPreview={handleOpenPreview}
                onDownload={handleQuickDownload}
                onLike={handleQuickLike}
              />
            ))}
          </div>
        )}

        {/* ── Bottom CTA ── */}
        {!loading && wallpapers.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 rounded-2xl border p-8 sm:p-12 text-center"
            style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
          >
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border mb-4"
              style={{ background: "rgba(29,78,216,0.08)", borderColor: "rgba(29,78,216,0.22)", color: "#60a5fa" }}
            >
              <Sparkles className="w-3 h-3" />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Free for Members</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              New wallpapers drop every week
            </h3>
            <p className="text-sm max-w-sm mx-auto" style={{ color: "#475569" }}>
              All downloads are free for DiscoverArch members — no watermarks, no subscriptions, no catch.
            </p>
          </motion.div>
        )}
      </div>

      {/* ── Modals ─────────────────────────────────────────── */}
      <WallpaperPreviewModal
        wallpaper={selectedWallpaper}
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedWallpaper(null); }}
        onWallpaperUpdated={(id, updates) =>
          setWallpapers((p) => p.map((w) => (w._id === id ? { ...w, ...updates } : w)))
        }
      />
      <AuthPromptModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        wallpaperTitle={authModalTitle}
      />
    </div>
  );
}
