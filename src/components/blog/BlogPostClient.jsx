"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Clock, Calendar, BookOpen, ChevronRight, ArrowUp,
  Printer, AlignLeft, Eye, Share2, TrendingUp, Layers, Compass,
  Sparkles, Bookmark, Heart, Check, Twitter, Linkedin, Facebook,
  Link as LinkIcon, MessageSquare, ChevronLeft, Award, ThumbsUp,
  Sliders, ArrowRight, UserCheck, ListOrdered, Mail, Loader2, CheckCircle,
  Building2, Quote, Volume2, VolumeX, Type, Sun, Moon, CheckCheck,
  HelpCircle, Lightbulb, Share, FileText, Send, Sparkle, Maximize2,
  X, Play, Pause, FastForward, SlidersHorizontal, BarChart3, HelpCircle as InfoIcon,
  Copy, CloudRain, Wind, Coffee, Music, BookMarked, Keyboard, Download, GraduationCap, Headphones
} from "lucide-react";
import { FaWhatsapp, FaReddit } from "react-icons/fa";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { SaveButton } from "@/components/blog/SaveButton";
import { likeBlogPost, incrementBlogShares } from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import "katex/dist/katex.min.css";

/* ─── Top Reading Progress Indicator ─────────────────────────────── */
function ReadingProgressBar({ progress }) {
  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent pointer-events-none print:hidden">
      <div
        className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 transition-all duration-150 ease-out shadow-[0_0_10px_rgba(37,99,235,0.5)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* ─── Image Lightbox Modal ───────────────────────────────────────── */
function ImageLightbox({ src, alt, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
        >
          <X size={18} />
        </button>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full h-full max-h-[78vh]">
            <Image src={src} alt={alt || "Architecture"} fill className="object-contain" priority />
          </div>
          {alt && (
            <p className="text-white/80 text-xs sm:text-sm mt-3 text-center max-w-2xl font-medium">
              {alt}
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Citation Generator Modal ───────────────────────────────────── */
function CitationModal({ post, authorName, onClose }) {
  const [style, setStyle] = useState("apa");
  const year = new Date(post.createdAt).getFullYear();
  const url = typeof window !== "undefined" ? window.location.href : "";
  const accessDate = format(new Date(), "MMMM d, yyyy");

  const citations = {
    apa: `${authorName}. (${year}). ${post.title}. DiscoverArch Journal. Retrieved from ${url}`,
    chicago: `${authorName}. "${post.title}." DiscoverArch Journal (${year}). ${url}.`,
    harvard: `${authorName}, ${year}. ${post.title}. DiscoverArch Journal. Available at: <${url}> [Accessed ${accessDate}].`,
    bibtex: `@article{discoverarch_${post.slug?.replace(/-/g, "_") || "article"},\n  author = {${authorName}},\n  title = {${post.title}},\n  journal = {DiscoverArch Journal},\n  year = {${year}},\n  url = {${url}}\n}`,
  };

  const copyCitation = () => {
    navigator.clipboard.writeText(citations[style]);
    toast.success(`${style.toUpperCase()} Citation copied!`);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 space-y-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <GraduationCap size={18} className="text-blue-600" />
              <h3 className="font-black text-sm uppercase tracking-wider text-slate-900">
                Academic &amp; Research Citation
              </h3>
            </div>
            <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-slate-700">
              <X size={16} />
            </button>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl">
            {["apa", "chicago", "harvard", "bibtex"].map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  style === s ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-mono leading-relaxed select-all">
            {citations[style]}
          </div>

          <button
            onClick={copyCitation}
            className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <Copy size={14} /> Copy Citation
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Keyboard Shortcuts Modal ───────────────────────────────────── */
function KeyboardShortcutsModal({ onClose }) {
  const shortcuts = [
    { key: "L", label: "Like Article" },
    { key: "B", label: "Bookmark / Save" },
    { key: "T", label: "Toggle Table of Contents" },
    { key: "A", label: "Appearance & Typography" },
    { key: "C", label: "Cite Article" },
    { key: "S", label: "Text-to-Speech Narration" },
    { key: "M", label: "Toggle Ambient Study Sounds" },
    { key: "ESC", label: "Close All Modals / Lightbox" },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Keyboard size={18} className="text-blue-600" />
              <h3 className="font-black text-sm uppercase tracking-wider text-slate-900">
                Keyboard Navigation
              </h3>
            </div>
            <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-slate-700">
              <X size={16} />
            </button>
          </div>

          <div className="space-y-2.5">
            {shortcuts.map((s) => (
              <div key={s.key} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <span className="text-slate-700 font-semibold">{s.label}</span>
                <kbd className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 font-mono font-bold text-slate-900 shadow-sm">
                  {s.key}
                </kbd>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Ambient Studio Focus Sound Generator (Web Audio API) ───────── */
function AmbientFocusSoundPlayer({
  isOpen,
  onClose,
  activeSound,
  playSound,
  stopSound,
  volume,
  setVolume,
}) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 10 }}
        className="fixed bottom-20 left-4 2xl:left-8 z-50 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-5 shadow-2xl text-white w-72 space-y-3.5"
      >
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Music size={15} className="text-blue-400" />
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-200">
              Ambient Focus Audio
            </span>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-white transition-colors">
            <X size={14} />
          </button>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed">
          Background ambient soundscape designed for uninterrupted architectural reading. Plays continuously in the background.
        </p>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => playSound("rain")}
            className={`p-3 rounded-2xl flex flex-col items-center gap-1.5 border transition-all text-xs font-bold ${
              activeSound === "rain"
                ? "bg-blue-600 border-blue-400 text-white shadow-md shadow-blue-600/30"
                : "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300"
            }`}
          >
            <CloudRain size={20} />
            <span>Rain on Glass</span>
          </button>
          <button
            onClick={() => playSound("studio")}
            className={`p-3 rounded-2xl flex flex-col items-center gap-1.5 border transition-all text-xs font-bold ${
              activeSound === "studio"
                ? "bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/30"
                : "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300"
            }`}
          >
            <Coffee size={20} />
            <span>Studio Pink</span>
          </button>
        </div>

        {/* Volume Slider */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            <span>Volume</span>
            <span className="text-blue-400 font-mono">{Math.round(volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="1.0"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full accent-blue-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {activeSound && (
          <button
            onClick={stopSound}
            className="w-full py-2 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-[10px] font-bold uppercase tracking-wider transition-colors border border-rose-500/30"
          >
            Mute Ambient Audio
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Architectural Left Margin Floating Dock (Desktop) ───────────── */
function LeftMarginUtilityDock({
  readPct,
  likeCount,
  userHasLiked,
  isLiking,
  handleLike,
  postId,
  postTitle,
  shareUrl,
  headings,
  activeHeadingId,
  fontFamily,
  setFontFamily,
  fontSize,
  setFontSize,
  readingTheme,
  setReadingTheme,
  isPlayingAudio,
  toggleAudioSpeech,
  audioSupported,
  openCitationModal,
  openShortcutsModal,
  toggleAmbientAudio,
  activeAmbientSound,
}) {
  const [showTocDrawer, setShowTocDrawer] = useState(false);
  const [showAppearanceMenu, setShowAppearanceMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Article link copied!");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="hidden xl:flex flex-col items-center fixed left-4 2xl:left-8 top-1/2 -translate-y-1/2 z-40 print:hidden">
      <div className="flex flex-col items-center gap-2 p-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
        
        {/* Reading Progress Ring */}
        <div className="relative w-10 h-10 flex items-center justify-center mb-1 group" title={`Reading Progress: ${readPct}%`}>
          <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-slate-100"
              strokeWidth="3"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-blue-600 transition-all duration-200"
              strokeDasharray={`${readPct}, 100`}
              strokeWidth="3"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <span className="absolute text-[9px] font-black text-slate-700 tabular-nums">
            {readPct}%
          </span>
        </div>

        <div className="w-6 h-px bg-slate-100" />

        {/* Like Button */}
        <button
          onClick={handleLike}
          disabled={isLiking}
          title="Like this article (L)"
          className={`relative p-2.5 rounded-xl transition-all ${
            userHasLiked ? "bg-rose-50 text-rose-600 shadow-sm" : "text-slate-500 hover:text-rose-600 hover:bg-slate-50"
          }`}
        >
          <Heart size={18} className={userHasLiked ? "fill-rose-500 text-rose-500 scale-110" : "transition-transform"} />
          {likeCount > 0 && (
            <span className="absolute -top-1 -right-1 px-1.5 py-0.2 bg-slate-900 text-white text-[9px] font-black rounded-full tabular-nums">
              {likeCount}
            </span>
          )}
        </button>

        {/* Bookmark / Save */}
        <div title="Save to favorites (B)">
          <SaveButton postId={postId} />
        </div>

        {/* TOC Popover */}
        {headings && headings.length > 1 && (
          <div className="relative">
            <button
              onClick={() => {
                setShowTocDrawer(!showTocDrawer);
                setShowAppearanceMenu(false);
                setShowShareMenu(false);
              }}
              title="Table of Contents (T)"
              className={`p-2.5 rounded-xl transition-all ${
                showTocDrawer ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" : "text-slate-500 hover:text-blue-600 hover:bg-slate-50"
              }`}
            >
              <ListOrdered size={18} />
            </button>

            <AnimatePresence>
              {showTocDrawer && (
                <motion.div
                  initial={{ opacity: 0, x: -10, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -10, scale: 0.95 }}
                  className="absolute left-14 top-0 w-72 bg-white/95 backdrop-blur-2xl rounded-2xl border border-slate-200/90 p-5 shadow-[0_16px_50px_rgba(0,0,0,0.15)] z-50 max-h-[70vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                      Table of Contents
                    </span>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                      {headings.length} Chapters
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {headings.map((h, i) => {
                      const isActive = activeHeadingId === h.id;
                      return (
                        <a
                          key={h.id}
                          href={`#${h.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setShowTocDrawer(false);
                            const el = document.getElementById(h.id);
                            if (el) {
                              window.scrollTo({
                                top: el.getBoundingClientRect().top + window.scrollY - 100,
                                behavior: "smooth",
                              });
                            }
                          }}
                          className={`flex items-start gap-2 p-2 rounded-xl text-xs leading-snug transition-all ${
                            isActive ? "bg-blue-50 text-blue-700 font-bold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                          }`}
                        >
                          <span className={`text-[10px] font-black mt-0.5 ${isActive ? "text-blue-600" : "text-slate-400"}`}>
                            0{i + 1}
                          </span>
                          <span className="line-clamp-2">{h.text}</span>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Audio Speech */}
        {audioSupported && (
          <button
            onClick={toggleAudioSpeech}
            title={isPlayingAudio ? "Stop reading aloud (S)" : "Listen to article audio (S)"}
            className={`p-2.5 rounded-xl transition-all ${
              isPlayingAudio ? "bg-amber-500 text-white animate-pulse" : "text-slate-500 hover:text-amber-600 hover:bg-slate-50"
            }`}
          >
            {isPlayingAudio ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        )}

        {/* Ambient Focus Sound */}
        <button
          onClick={toggleAmbientAudio}
          title={activeAmbientSound ? `Ambient audio active (${activeAmbientSound}) - Click to configure/mute` : "Ambient Study Sounds"}
          className={`relative p-2.5 rounded-xl transition-all ${
            activeAmbientSound
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 animate-pulse"
              : "text-slate-500 hover:text-indigo-600 hover:bg-slate-50"
          }`}
        >
          <Music size={18} />
          {activeAmbientSound && (
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
            </span>
          )}
        </button>

        {/* Appearance Suite */}
        <div className="relative">
          <button
            onClick={() => {
              setShowAppearanceMenu(!showAppearanceMenu);
              setShowTocDrawer(false);
              setShowShareMenu(false);
            }}
            title="Appearance & Typography (A)"
            className={`p-2.5 rounded-xl transition-all ${
              showAppearanceMenu ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" : "text-slate-500 hover:text-blue-600 hover:bg-slate-50"
            }`}
          >
            <Type size={18} />
          </button>

          <AnimatePresence>
            {showAppearanceMenu && (
              <motion.div
                initial={{ opacity: 0, x: -10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -10, scale: 0.95 }}
                className="absolute left-14 top-0 w-64 bg-white/95 backdrop-blur-2xl rounded-2xl border border-slate-200/90 p-5 shadow-[0_16px_50px_rgba(0,0,0,0.15)] z-50 space-y-4"
              >
                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-2">
                    Reading Typeface
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
                    <button
                      onClick={() => setFontFamily("sans")}
                      className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                        fontFamily === "sans" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      Sans-Serif
                    </button>
                    <button
                      onClick={() => setFontFamily("serif")}
                      className={`py-1.5 px-3 rounded-lg text-xs font-serif font-bold transition-all ${
                        fontFamily === "serif" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      Classic Serif
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                      Font Size
                    </label>
                    <span className="text-[10px] font-bold text-slate-500">{fontSize}px</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setFontSize((s) => Math.max(15, s - 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs"
                    >
                      A−
                    </button>
                    <input
                      type="range"
                      min="15"
                      max="24"
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="flex-1 accent-blue-600"
                    />
                    <button
                      onClick={() => setFontSize((s) => Math.min(24, s + 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs"
                    >
                      A+
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-2">
                    Reading Canvas
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      onClick={() => setReadingTheme("white")}
                      className={`py-2 rounded-xl text-[11px] font-bold border transition-all ${
                        readingTheme === "white" ? "border-blue-600 bg-white text-slate-900 shadow-sm" : "border-slate-200 bg-white text-slate-600"
                      }`}
                    >
                      White
                    </button>
                    <button
                      onClick={() => setReadingTheme("warm")}
                      className={`py-2 rounded-xl text-[11px] font-bold border transition-all ${
                        readingTheme === "warm" ? "border-amber-500 bg-[#FAF7F2] text-amber-950 shadow-sm" : "border-amber-200 bg-[#FAF7F2] text-amber-800"
                      }`}
                    >
                      Warm
                    </button>
                    <button
                      onClick={() => setReadingTheme("dark")}
                      className={`py-2 rounded-xl text-[11px] font-bold border transition-all ${
                        readingTheme === "dark" ? "border-blue-500 bg-slate-900 text-white shadow-sm" : "border-slate-700 bg-slate-900 text-slate-300"
                      }`}
                    >
                      Dark
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Share Suite */}
        <div className="relative">
          <button
            onClick={() => {
              setShowShareMenu(!showShareMenu);
              setShowTocDrawer(false);
              setShowAppearanceMenu(false);
            }}
            title="Share article"
            className={`p-2.5 rounded-xl transition-all ${
              showShareMenu ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" : "text-slate-500 hover:text-blue-600 hover:bg-slate-50"
            }`}
          >
            <Share2 size={18} />
          </button>

          <AnimatePresence>
            {showShareMenu && (
              <motion.div
                initial={{ opacity: 0, x: -10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -10, scale: 0.95 }}
                className="absolute left-14 top-0 w-60 bg-white/95 backdrop-blur-2xl rounded-2xl border border-slate-200/90 p-4 shadow-[0_16px_50px_rgba(0,0,0,0.15)] z-50 space-y-2"
              >
                <div className="pb-2 border-b border-slate-100">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    Share Perspective
                  </span>
                </div>
                <div className="space-y-1">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(postTitle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-sky-50 text-slate-700 hover:text-sky-600 text-xs font-semibold transition-colors"
                  >
                    <Twitter size={14} className="text-sky-500" />
                    <span>Twitter / X</span>
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(postTitle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-blue-50 text-slate-700 hover:text-blue-600 text-xs font-semibold transition-colors"
                  >
                    <Linkedin size={14} className="text-blue-600" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(postTitle + " " + shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-emerald-50 text-slate-700 hover:text-emerald-600 text-xs font-semibold transition-colors"
                  >
                    <FaWhatsapp size={15} className="text-emerald-500" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    onClick={copyToClipboard}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors text-left"
                  >
                    {copied ? <CheckCheck size={14} className="text-emerald-600" /> : <LinkIcon size={14} className="text-slate-500" />}
                    <span>{copied ? "Copied Link!" : "Copy Link"}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Academic Citation */}
        <button
          onClick={openCitationModal}
          title="Cite this Perspective (C)"
          className="p-2.5 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
        >
          <GraduationCap size={18} />
        </button>

        {/* Print */}
        <button
          onClick={() => window.print()}
          title="Print or PDF export"
          className="p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
        >
          <Printer size={18} />
        </button>

        <div className="w-6 h-px bg-slate-100" />

        {/* Keyboard Help */}
        <button
          onClick={openShortcutsModal}
          title="Keyboard shortcuts (?)"
          className="p-2.5 rounded-xl text-slate-400 hover:text-slate-700 transition-colors"
        >
          <Keyboard size={16} />
        </button>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title="Back to top"
          className="p-2.5 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all"
        >
          <ArrowUp size={18} />
        </button>

      </div>
    </aside>
  );
}

/* ─── Mobile Bottom Reading Action Bar ────────────────────────────── */
function MobileReadingBar({
  likeCount,
  userHasLiked,
  isLiking,
  handleLike,
  postId,
  postTitle,
  shareUrl,
  headings,
  activeHeadingId,
  fontFamily,
  setFontFamily,
  fontSize,
  setFontSize,
  readingTheme,
  setReadingTheme,
  isPlayingAudio,
  toggleAudioSpeech,
  audioSupported,
  openCitationModal,
  toggleAmbientAudio,
  activeAmbientSound,
}) {
  const [showTocSheet, setShowTocSheet] = useState(false);
  const [showAppearanceSheet, setShowAppearanceSheet] = useState(false);

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: postTitle, url: shareUrl });
      } catch (_) {}
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied!");
    }
  };

  return (
    <>
      <div className="xl:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-2xl border-t border-slate-200/90 px-4 py-2.5 flex items-center justify-around print:hidden shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
        
        <button
          onClick={handleLike}
          disabled={isLiking}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
            userHasLiked ? "bg-rose-50 text-rose-600" : "text-slate-600"
          }`}
        >
          <Heart size={16} className={userHasLiked ? "fill-rose-500 text-rose-500" : ""} />
          <span>{likeCount}</span>
        </button>

        <SaveButton postId={postId} />

        {headings && headings.length > 1 && (
          <button
            onClick={() => setShowTocSheet(true)}
            className="p-2 rounded-full text-slate-600 hover:bg-slate-100"
            title="Index"
          >
            <ListOrdered size={17} />
          </button>
        )}

        <button
          onClick={() => setShowAppearanceSheet(true)}
          className="p-2 rounded-full text-slate-600 hover:bg-slate-100"
          title="Text size & canvas"
        >
          <Type size={17} />
        </button>

        {audioSupported && (
          <button
            onClick={toggleAudioSpeech}
            className={`p-2 rounded-full ${isPlayingAudio ? "text-amber-600 bg-amber-50" : "text-slate-600"}`}
            title="Listen"
          >
            {isPlayingAudio ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}

        <button
          onClick={toggleAmbientAudio}
          className={`p-2 rounded-full relative transition-all ${
            activeAmbientSound ? "text-indigo-600 bg-indigo-50 animate-pulse" : "text-slate-600 hover:bg-slate-100"
          }`}
          title="Ambient Sound"
        >
          <Music size={17} />
          {activeAmbientSound && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-500"></span>
          )}
        </button>

        <button
          onClick={openCitationModal}
          className="p-2 rounded-full text-slate-600 hover:bg-slate-100"
          title="Cite"
        >
          <GraduationCap size={17} />
        </button>

        <button
          onClick={handleNativeShare}
          className="p-2 rounded-full text-slate-600 hover:bg-slate-100"
          title="Share"
        >
          <Share2 size={17} />
        </button>

      </div>

      {/* Mobile Table of Contents Slide-Up Drawer */}
      <AnimatePresence>
        {showTocSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end xl:hidden"
            onClick={() => setShowTocSheet(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white rounded-t-3xl p-6 max-h-[75vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                  Article Chapters ({headings.length})
                </span>
                <button
                  onClick={() => setShowTocSheet(false)}
                  className="p-1 rounded-full bg-slate-100 text-slate-500"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2">
                {headings.map((h, i) => {
                  const isActive = activeHeadingId === h.id;
                  return (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setShowTocSheet(false);
                        const el = document.getElementById(h.id);
                        if (el) {
                          window.scrollTo({
                            top: el.getBoundingClientRect().top + window.scrollY - 80,
                            behavior: "smooth",
                          });
                        }
                      }}
                      className={`flex items-start gap-2.5 p-3 rounded-2xl text-sm leading-snug transition-all ${
                        isActive ? "bg-blue-50 text-blue-700 font-bold" : "text-slate-700 bg-slate-50"
                      }`}
                    >
                      <span className={`text-xs font-black mt-0.5 ${isActive ? "text-blue-600" : "text-slate-400"}`}>
                        0{i + 1}
                      </span>
                      <span>{h.text}</span>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Appearance Sheet */}
      <AnimatePresence>
        {showAppearanceSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end xl:hidden"
            onClick={() => setShowAppearanceSheet(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white rounded-t-3xl p-6 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                  Reading Appearance
                </span>
                <button
                  onClick={() => setShowAppearanceSheet(false)}
                  className="p-1 rounded-full bg-slate-100 text-slate-500"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Typeface */}
              <div>
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                  Typeface
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    onClick={() => setFontFamily("sans")}
                    className={`py-2 px-3 rounded-lg text-xs font-bold ${
                      fontFamily === "sans" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Sans-Serif
                  </button>
                  <button
                    onClick={() => setFontFamily("serif")}
                    className={`py-2 px-3 rounded-lg text-xs font-serif font-bold ${
                      fontFamily === "serif" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Classic Serif
                  </button>
                </div>
              </div>

              {/* Text Size */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Text Size
                  </label>
                  <span className="text-xs font-bold text-slate-600">{fontSize}px</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setFontSize((s) => Math.max(15, s - 1))}
                    className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm"
                  >
                    A−
                  </button>
                  <input
                    type="range"
                    min="15"
                    max="24"
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="flex-1 accent-blue-600 h-2"
                  />
                  <button
                    onClick={() => setFontSize((s) => Math.min(24, s + 1))}
                    className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm"
                  >
                    A+
                  </button>
                </div>
              </div>

              {/* Color Mode */}
              <div>
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                  Color Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setReadingTheme("white")}
                    className={`py-2.5 rounded-xl text-xs font-bold border ${
                      readingTheme === "white" ? "border-blue-600 bg-white text-slate-900 shadow-sm" : "border-slate-200 text-slate-600"
                    }`}
                  >
                    White
                  </button>
                  <button
                    onClick={() => setReadingTheme("warm")}
                    className={`py-2.5 rounded-xl text-xs font-bold border ${
                      readingTheme === "warm" ? "border-amber-500 bg-[#FAF7F2] text-amber-950 shadow-sm" : "border-amber-200 bg-[#FAF7F2] text-amber-800"
                    }`}
                  >
                    Warm
                  </button>
                  <button
                    onClick={() => setReadingTheme("dark")}
                    className={`py-2.5 rounded-xl text-xs font-bold border ${
                      readingTheme === "dark" ? "border-blue-500 bg-slate-900 text-white shadow-sm" : "border-slate-700 bg-slate-900 text-slate-300"
                    }`}
                  >
                    Dark
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Interactive Reader Reaction & Poll Widget ──────────────────── */
function ReaderReactionPoll({ postId, postTitle, shareUrl }) {
  const [selectedReaction, setSelectedReaction] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  const reactions = [
    { id: "inspiring", label: "Inspiring Vision", icon: "💡", count: 86 },
    { id: "educational", label: "Deep Analysis", icon: "🏛️", count: 94 },
    { id: "structured", label: "Masterful Order", icon: "📐", count: 72 },
    { id: "essential", label: "Essential Read", icon: "💎", count: 108 },
  ];

  const handleVote = (id) => {
    setSelectedReaction(id);
    setHasVoted(true);
    toast.success("Thank you for your response!");
  };

  return (
    <div className="my-14 p-8 rounded-3xl bg-slate-900 text-white shadow-2xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.24em] text-blue-400 block mb-1">
            Reader Response
          </span>
          <h3 className="text-xl font-black text-white">How did this perspective impact you?</h3>
        </div>
        <span className="text-xs text-slate-400 font-medium">Interactive Feedback</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {reactions.map((r) => {
          const isChosen = selectedReaction === r.id;
          return (
            <button
              key={r.id}
              onClick={() => handleVote(r.id)}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center ${
                isChosen
                  ? "bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/30 scale-102"
                  : "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300"
              }`}
            >
              <span className="text-2xl mb-1.5">{r.icon}</span>
              <span className="text-xs font-bold leading-tight mb-1">{r.label}</span>
              {hasVoted && (
                <span className="text-[10px] font-semibold text-slate-400">
                  {r.count + (isChosen ? 1 : 0)} votes
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN BLOG POST CLIENT COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export default function BlogPostClient({ post, relatedPosts, readingTime, authorName }) {
  const contentRef = useRef(null);
  const [headings, setHeadings] = useState([]);
  const [activeHeadingId, setActiveHeadingId] = useState("");
  const [readPct, setReadPct] = useState(0);

  /* ── Appearance Customization ── */
  const [fontFamily, setFontFamily] = useState("sans"); // 'sans' | 'serif'
  const [fontSize, setFontSize] = useState(18);
  const [readingTheme, setReadingTheme] = useState("white"); // 'white' | 'warm' | 'dark'

  /* ── Modals & Drawers State ── */
  const [lightboxImage, setLightboxImage] = useState(null);
  const [isCitationOpen, setIsCitationOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isAmbientSoundOpen, setIsAmbientSoundOpen] = useState(false);

  /* ── Ambient Study Sound (Web Audio Engine) ── */
  const [activeAmbientSound, setActiveAmbientSound] = useState(null); // 'rain' | 'studio' | null
  const [ambientVolume, setAmbientVolume] = useState(0.35);
  const audioCtxRef = useRef(null);
  const ambientNodeRef = useRef(null);
  const ambientGainRef = useRef(null);

  const stopAmbientSound = useCallback(() => {
    if (ambientNodeRef.current) {
      try {
        ambientNodeRef.current.stop();
        ambientNodeRef.current.disconnect();
      } catch (_) {}
      ambientNodeRef.current = null;
    }
    setActiveAmbientSound(null);
  }, []);

  const handleSetAmbientVolume = useCallback((newVol) => {
    setAmbientVolume(newVol);
    if (ambientGainRef.current) {
      try {
        ambientGainRef.current.gain.setValueAtTime(newVol, audioCtxRef.current?.currentTime || 0);
      } catch (_) {}
    }
  }, []);

  const playAmbientSound = useCallback((type) => {
    if (activeAmbientSound === type) {
      stopAmbientSound();
      return;
    }
    stopAmbientSound();

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      // Gain node for smooth volume control
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(ambientVolume, ctx.currentTime);
      ambientGainRef.current = gainNode;

      // Pink noise synthesis buffer (4 seconds looped seamlessly)
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.15;
        b6 = white * 0.115926;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = type === "rain" ? "lowpass" : "bandpass";
      filter.frequency.setValueAtTime(type === "rain" ? 700 : 420, ctx.currentTime);

      noise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      noise.start();
      ambientNodeRef.current = noise;
      setActiveAmbientSound(type);
      toast.success(`Playing ${type === "rain" ? "Rain on Glass" : "Studio White Noise"} in background`);
    } catch (e) {
      toast.error("Audio synthesis not available in this browser.");
    }
  }, [activeAmbientSound, ambientVolume, stopAmbientSound]);

  // Clean up ambient audio on unmount
  useEffect(() => {
    return () => {
      stopAmbientSound();
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        try { audioCtxRef.current.close(); } catch (_) {}
      }
    };
  }, [stopAmbientSound]);

  /* ── Article Audio Narration (Web Speech Synthesis) ── */
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState(1);
  const [audioSupported, setAudioSupported] = useState(false);
  const speechQueueRef = useRef([]);
  const speechIndexRef = useRef(0);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setAudioSupported(true);
    }
  }, []);

  const stopAudioSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.__speechUtterance = null;
    }
    speechQueueRef.current = [];
    speechIndexRef.current = 0;
    setIsPlayingAudio(false);
  }, []);

  const playSpeechChunk = useCallback((index) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const queue = speechQueueRef.current;
    if (!queue || index >= queue.length) {
      stopAudioSpeech();
      toast("Finished article narration");
      return;
    }

    speechIndexRef.current = index;
    const text = queue[index];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = audioSpeed || 1.0;

    utterance.onend = () => {
      setTimeout(() => {
        if (speechQueueRef.current.length > 0) {
          playSpeechChunk(index + 1);
        }
      }, 50);
    };

    utterance.onerror = (e) => {
      if (e.error !== "canceled" && e.error !== "interrupted") {
        setTimeout(() => {
          if (speechQueueRef.current.length > 0) {
            playSpeechChunk(index + 1);
          }
        }, 50);
      } else {
        setIsPlayingAudio(false);
      }
    };

    // Retain global reference to prevent Chrome garbage-collection bug
    window.__speechUtterance = utterance;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
    } catch (_) {}
  }, [audioSpeed, stopAudioSpeech]);

  const toggleAudioSpeech = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      toast.error("Speech narration is not supported on this browser.");
      return;
    }

    if (isPlayingAudio) {
      stopAudioSpeech();
      toast("Speech narration stopped");
    } else {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const rawText = (contentRef.current?.innerText || post.metaDescription || "").slice(0, 15000);
      const chunks = rawText
        .replace(/\s+/g, " ")
        .split(/(?<=[.!?])\s+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 3);

      if (chunks.length === 0) {
        toast.error("No article text available to read.");
        return;
      }

      speechQueueRef.current = chunks;
      speechIndexRef.current = 0;
      setIsPlayingAudio(true);
      toast.success("Playing article narration...");
      playSpeechChunk(0);
    }
  }, [isPlayingAudio, post.metaDescription, stopAudioSpeech, playSpeechChunk]);

  useEffect(() => {
    return () => {
      stopAudioSpeech();
    };
  }, [stopAudioSpeech]);

  /* ── Like & Share State ── */
  const { user, loading: authLoading } = useAuth();
  const [likeCount, setLikeCount] = useState(post.likeCount || 0);
  const [userHasLiked, setUserHasLiked] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  useEffect(() => {
    if (!user) return;
    const uid = user.userId || user._id || user.id;
    if (!uid) return;
    const liked = Array.isArray(post.likes)
      ? post.likes.some((l) => l === uid || l?._id === uid)
      : false;
    setUserHasLiked(liked);
  }, [user, post.likes]);

  const handleLike = async () => {
    if (authLoading) return toast("Authenticating...");
    if (!user) return toast.error("Please log in to like this story.");
    if (isLiking) return;

    setIsLiking(true);
    const prev = userHasLiked;
    const prevCount = likeCount;
    setUserHasLiked(!prev);
    setLikeCount(prev ? prevCount - 1 : prevCount + 1);

    try {
      await likeBlogPost(post._id);
    } catch (_) {
      setUserHasLiked(prev);
      setLikeCount(prevCount);
      toast.error("Failed to update like status.");
    } finally {
      setIsLiking(false);
    }
  };

  /* ── Keyboard Shortcuts Listener ── */
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if typing in an input
      if (["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;

      if (e.key === "l" || e.key === "L") {
        e.preventDefault();
        handleLike();
      } else if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        setIsCitationOpen(true);
      } else if (e.key === "s" || e.key === "S") {
        e.preventDefault();
        toggleAudioSpeech();
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        setIsAmbientSoundOpen((prev) => !prev);
      } else if (e.key === "?") {
        e.preventDefault();
        setIsShortcutsOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [user, userHasLiked, likeCount, isPlayingAudio, toggleAudioSpeech]);

  /* ── Process Content & KaTeX & Headings & Image Lightbox Click ── */
  useEffect(() => {
    if (!contentRef.current || !post.content) return;
    const el = contentRef.current;

    const processContent = async () => {
      let processed = post.content;
      try {
        const katex = (await import("katex")).default;
        // Block math: $$ ... $$ but never across HTML tags
        processed = processed.replace(/\$\$([^$<>]+?)\$\$/gs, (m, f) => {
          try { return katex.renderToString(f.trim(), { displayMode: true, throwOnError: false }); } catch { return m; }
        });
        // Inline math: $ ... $ strictly requiring LaTeX indicators (\, ^, _, {, }) and never matching currency amounts
        processed = processed.replace(/(?<!\w)\$([^$<>\r\n]+?)\$(?!\w)/g, (m, f) => {
          if (/^\s*[\d,.\s]+(k|m|b|million|billion)?\s*$/i.test(f)) return m;
          if (!/[\\^_{}]/.test(f)) return m;
          try { return katex.renderToString(f.trim(), { displayMode: false, throwOnError: false }); } catch { return m; }
        });
      } catch (_) {}

      el.innerHTML = processed;

      /* KaTeX formulas */
      try {
        const katex = (await import("katex")).default;
        el.querySelectorAll(".ql-formula").forEach((span) => {
          const latex = span.getAttribute("data-value");
          if (!latex) return;
          try {
            const w = document.createElement("span");
            w.className = "katex-inline";
            w.innerHTML = katex.renderToString(latex, { throwOnError: false, displayMode: false });
            span.replaceWith(w);
          } catch (_) {}
        });
      } catch (_) {}

      /* In-line Image Lightbox clickable listeners */
      el.querySelectorAll("img").forEach((img) => {
        img.style.cursor = "zoom-in";
        img.addEventListener("click", () => {
          setLightboxImage({ src: img.src, alt: img.alt });
        });
      });

      /* Extract headings for Table of Contents */
      const hEls = el.querySelectorAll("h2, h3, h4");
      const toc = [];
      hEls.forEach((h, i) => {
        const id = `heading-${i}`;
        h.id = id;
        toc.push({ id, text: h.textContent?.trim() || "", level: h.tagName.toLowerCase() });
      });
      setHeadings(toc);
    };

    processContent();
  }, [post.content]);

  /* ── Reading Progress & TOC Observer ── */
  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setReadPct(Math.round(Math.min((scrollTop / (scrollHeight - clientHeight)) * 100, 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!headings.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActiveHeadingId(e.target.id);
            break;
          }
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [headings]);

  const primaryTag = post.tags?.[0] || "Architecture";

  // Dynamic Theme Styling
  const themeClasses =
    readingTheme === "warm"
      ? "bg-[#FAF7F2] text-[#2C241D]"
      : readingTheme === "dark"
      ? "bg-[#0B1021] text-[#E2E8F0]"
      : "bg-white text-slate-900";

  return (
    <div className={`${themeClasses} min-h-screen transition-colors duration-300 selection:bg-blue-600 selection:text-white relative`}>
      
      {/* ══ TOP READING PROGRESS BAR ════════════════════════════════ */}
      <ReadingProgressBar progress={readPct} />

      {/* ══ MODALS: LIGHTBOX, CITATIONS, SHORTCUTS, AMBIENT AUDIO ═══ */}
      {lightboxImage && (
        <ImageLightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          onClose={() => setLightboxImage(null)}
        />
      )}

      {isCitationOpen && (
        <CitationModal
          post={post}
          authorName={authorName}
          onClose={() => setIsCitationOpen(false)}
        />
      )}

      {isShortcutsOpen && (
        <KeyboardShortcutsModal onClose={() => setIsShortcutsOpen(false)} />
      )}

      <AmbientFocusSoundPlayer
        isOpen={isAmbientSoundOpen}
        onClose={() => setIsAmbientSoundOpen(false)}
        activeSound={activeAmbientSound}
        playSound={playAmbientSound}
        stopSound={stopAmbientSound}
        volume={ambientVolume}
        setVolume={handleSetAmbientVolume}
      />

      {/* ══ ARCHITECTURAL LEFT MARGIN FLOATING DOCK (DESKTOP) ═══════ */}
      <LeftMarginUtilityDock
        readPct={readPct}
        likeCount={likeCount}
        userHasLiked={userHasLiked}
        isLiking={isLiking}
        handleLike={handleLike}
        postId={post._id}
        postTitle={post.title}
        shareUrl={shareUrl}
        headings={headings}
        activeHeadingId={activeHeadingId}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        fontSize={fontSize}
        setFontSize={setFontSize}
        readingTheme={readingTheme}
        setReadingTheme={setReadingTheme}
        isPlayingAudio={isPlayingAudio}
        toggleAudioSpeech={toggleAudioSpeech}
        audioSupported={audioSupported}
        openCitationModal={() => setIsCitationOpen(true)}
        openShortcutsModal={() => setIsShortcutsOpen(true)}
        toggleAmbientAudio={() => setIsAmbientSoundOpen(!isAmbientSoundOpen)}
        activeAmbientSound={activeAmbientSound}
      />

      {/* ══ MOBILE BOTTOM ACTION RIBBON ═════════════════════════════ */}
      <MobileReadingBar
        likeCount={likeCount}
        userHasLiked={userHasLiked}
        isLiking={isLiking}
        handleLike={handleLike}
        postId={post._id}
        postTitle={post.title}
        shareUrl={shareUrl}
        headings={headings}
        activeHeadingId={activeHeadingId}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        fontSize={fontSize}
        setFontSize={setFontSize}
        readingTheme={readingTheme}
        setReadingTheme={setReadingTheme}
        isPlayingAudio={isPlayingAudio}
        toggleAudioSpeech={toggleAudioSpeech}
        audioSupported={audioSupported}
        openCitationModal={() => setIsCitationOpen(true)}
        toggleAmbientAudio={() => setIsAmbientSoundOpen(!isAmbientSoundOpen)}
        activeAmbientSound={activeAmbientSound}
      />

      {/* ══ CENTERED EDITORIAL ARTICLE CANVAS ═══════════════════════ */}
      <main className="max-w-[780px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-28 w-full overflow-x-clip">
        
        {/* ── Top Series Badge & Publication Date ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100/80 hover:bg-slate-200/80 text-slate-700 text-[11px] font-bold uppercase tracking-wider transition-colors"
            >
              <ArrowLeft size={12} /> The Journal
            </Link>
            <span className="text-slate-300">/</span>
            <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-black uppercase tracking-wider border border-blue-100/80">
              {primaryTag}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} className="text-slate-400" />
              {format(new Date(post.createdAt), "MMMM d, yyyy")}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5 text-slate-700 font-bold">
              <Clock size={13} className="text-blue-600" />
              {readingTime}
            </span>
          </div>
        </div>

        {/* ── Grand Headline ── */}
        <h1
          className={`text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.12] mb-6 tracking-tight ${
            readingTheme === "dark" ? "text-white" : "text-slate-900"
          }`}
          style={{ fontFamily: fontFamily === "serif" ? "Georgia, serif" : "inherit" }}
        >
          {post.title}
        </h1>

        {/* ── Abstract Lead Excerpt ── */}
        {post.metaDescription && (
          <p
            className={`text-lg sm:text-xl leading-relaxed font-normal mb-8 pb-8 border-b ${
              readingTheme === "dark" ? "text-slate-300 border-slate-800" : "text-slate-600 border-slate-100"
            }`}
          >
            {post.metaDescription}
          </p>
        )}

        {/* ── Author Profile & Top Quick Actions ── */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b ${
            readingTheme === "dark" ? "border-slate-800" : "border-slate-100"
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-md shrink-0">
              {authorName.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className={`font-extrabold text-sm leading-tight ${readingTheme === "dark" ? "text-white" : "text-slate-900"}`}>
                  {authorName}
                </h3>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" title="Verified Contributor" />
              </div>
              <p className="text-xs text-slate-400 font-medium">DiscoverArch Editorial</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              disabled={isLiking}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                userHasLiked
                  ? "bg-rose-50 border-rose-200 text-rose-600 shadow-sm"
                  : readingTheme === "dark"
                  ? "bg-slate-800 border-slate-700 text-slate-300"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Heart size={14} className={userHasLiked ? "fill-rose-500 text-rose-500" : ""} />
              <span>{likeCount}</span>
            </button>
            <SaveButton postId={post._id} />
          </div>
        </div>

        {/* ── Featured Hero Photograph (Click for Lightbox) ── */}
        <div
          onClick={() => setLightboxImage({ src: post.featuredImage, alt: post.title })}
          className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-900 shadow-2xl mb-10 border border-slate-100/40 group cursor-zoom-in"
        >
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            priority
            className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-102"
            sizes="(max-width: 1024px) 100vw, 900px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 text-white/90 backdrop-blur-md text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 size={12} /> Click to expand
          </div>
        </div>

        {/* ── Main Article Prose Content ── */}
        <div
          ref={contentRef}
          className="prose-blog max-w-none"
          style={{
            fontSize: `${fontSize}px`,
            fontFamily: fontFamily === "serif" ? "Georgia, 'Times New Roman', serif" : "inherit",
          }}
        />

        {/* ── Interactive Reader Reaction & Poll Widget ── */}
        <ReaderReactionPoll postId={post._id} postTitle={post.title} shareUrl={shareUrl} />

        {/* ── Full Tag Cloud ── */}
        {post.tags && post.tags.length > 0 && (
          <div className={`mt-14 pt-8 border-t ${readingTheme === "dark" ? "border-slate-800" : "border-slate-200/80"}`}>
            <h4 className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400 mb-3.5">
              Explore Related Themes
            </h4>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog?category=${encodeURIComponent(tag.toLowerCase())}`}
                  className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-all shadow-sm"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Author Spotlight Signature ── */}
        <div className="mt-12">
          <AuthorCard author={post.author} />
        </div>

        {/* ── Related Perspectives ── */}
        {relatedPosts && relatedPosts.length > 0 && (
          <div className={`mt-16 pt-12 border-t ${readingTheme === "dark" ? "border-slate-800" : "border-slate-200/80"}`}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-blue-600 block mb-1">
                  Next Perspectives
                </span>
                <h3 className={`text-xl sm:text-2xl font-black tracking-tight ${readingTheme === "dark" ? "text-white" : "text-slate-900"}`}>
                  Continue Reading
                </h3>
              </div>
              <Link
                href="/blog"
                className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors"
              >
                View All Articles <ArrowRight size={13} />
              </Link>
            </div>

            {/* Related Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp._id || rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={rp.featuredImage}
                      alt={rp.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="300px"
                    />
                    {rp.tags?.[0] && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-white/95 text-slate-900 backdrop-blur-md shadow-sm">
                        {rp.tags[0]}
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug mb-2 flex-1">
                      {rp.title}
                    </h4>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[10px] text-slate-400 font-semibold uppercase">
                      <span>{format(new Date(rp.createdAt), "MMM d, yyyy")}</span>
                      <span className="text-blue-600 flex items-center gap-0.5 font-bold">
                        Read <ArrowRight size={11} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </main>

    </div>
  );
}
