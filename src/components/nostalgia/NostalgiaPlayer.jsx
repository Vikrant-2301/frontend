"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { PLAYLISTS } from "@/data/nostalgiaPlaylists";
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX,
  ListMusic, Radio, Heart, CloudRain, Cloud, Sun, Moon,
  Snowflake, Wind, Thermometer, Maximize2, Minimize2, Waves,
  Share2, Shuffle, Repeat, Wifi,
} from "lucide-react";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatTime(s) {
  if (isNaN(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec < 10 ? "0" : ""}${sec}`;
}

// ─── Architecture Themes with navbar color per image ─────────────────────────
const ARCH_THEMES = [
  {
    image: "/assets/ui/p1.png",
    titleLine1: "पुरानी",
    titleLine2: "इमारतें",
    subtitle: "Echoes of Old Architecture",
    era: "1960s — The Golden Age of Indian Design",
    quote: "Every building tells the story of its time.",
    navBg: "rgba(45, 22, 5, 0.82)",
    navBorder: "rgba(200, 130, 60, 0.25)",
    navAccent: "#c27c3e",
    navText: "rgba(255, 220, 170, 0.9)",
  },
  {
    image: "/assets/ui/p2.png",
    titleLine1: "शहरी",
    titleLine2: "कलाकृति",
    subtitle: "Urban Vernacular Craft",
    era: "The Street-Level Studio",
    quote: "Architecture lives in the space between walls.",
    navBg: "rgba(45, 5, 5, 0.85)",
    navBorder: "rgba(200, 60, 60, 0.25)",
    navAccent: "#cc4040",
    navText: "rgba(255, 200, 200, 0.9)",
  },
  {
    image: "/assets/ui/p3.png",
    titleLine1: "यात्रा में",
    titleLine2: "सौंदर्य",
    subtitle: "The Moving Blueprint",
    era: "Mobile Modernity — In Transit",
    quote: "Form follows the journey, not just the function.",
    navBg: "rgba(5, 15, 50, 0.85)",
    navBorder: "rgba(60, 100, 220, 0.25)",
    navAccent: "#4a7acc",
    navText: "rgba(180, 210, 255, 0.9)",
  },
  {
    image: "/assets/ui/p4.png",
    titleLine1: "रात की",
    titleLine2: "छाया",
    subtitle: "After Hours — A Structural Reverie",
    era: "Night Archives",
    quote: "Shadows are the architect's second medium.",
    navBg: "rgba(30, 18, 5, 0.88)",
    navBorder: "rgba(180, 120, 40, 0.28)",
    navAccent: "#b8823a",
    navText: "rgba(255, 230, 180, 0.9)",
  },
];

// ─── MOOD EFFECTS ─────────────────────────────────────────────────────────────
const MOODS = [
  { id: "default", label: "Clear",  icon: "sun",    overlay: null,   filter: "none" },
  { id: "rain",    label: "Rain",   icon: "rain",   overlay: "rain", filter: "brightness(0.72) saturate(0.75)" },
  { id: "storm",   label: "Storm",  icon: "storm",  overlay: "storm",filter: "brightness(0.48) saturate(0.6) contrast(1.15)" },
  { id: "snow",    label: "Snow",   icon: "snow",   overlay: "snow", filter: "brightness(1.08) saturate(0.55)" },
  { id: "golden",  label: "Golden", icon: "golden", overlay: null,   filter: "sepia(0.45) saturate(1.5) brightness(1.08)" },
  { id: "night",   label: "Night",  icon: "moon",   overlay: null,   filter: "brightness(0.4) saturate(0.6) hue-rotate(200deg)" },
  { id: "dawn",    label: "Dawn",   icon: "dawn",   overlay: null,   filter: "brightness(0.72) sepia(0.28) hue-rotate(-18deg) saturate(1.35)" },
  { id: "fog",     label: "Fog",    icon: "fog",    overlay: "fog",  filter: "brightness(0.78) saturate(0.45)" },
];

// ─── MoodIcon ─────────────────────────────────────────────────────────────────
const MoodIcon = ({ icon, size = "w-3.5 h-3.5" }) => {
  switch (icon) {
    case "rain":   return <CloudRain   className={size} />;
    case "storm":  return <Waves       className={size} />;
    case "snow":   return <Snowflake   className={size} />;
    case "golden": return <Thermometer className={size} />;
    case "moon":   return <Moon        className={size} />;
    case "dawn":   return <Wind        className={size} />;
    case "fog":    return <Cloud       className={size} />;
    default:       return <Sun         className={size} />;
  }
};

// ─── IST Clock ───────────────────────────────────────────────────────────────
const ISTClock = () => {
  const [t, setT] = useState({ h: "12", m: "00", ap: "AM" });
  useEffect(() => {
    const upd = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
        const s = fmt.format(new Date());
        const match = s.match(/(\d+):(\d+)\s*(AM|PM|am|pm)?/i);
        if (match) setT({ h: match[1], m: match[2], ap: (match[3] || "").toUpperCase() });
      } catch {
        const d = new Date();
        setT({ h: String(d.getHours() % 12 || 12), m: String(d.getMinutes()).padStart(2, "0"), ap: d.getHours() >= 12 ? "PM" : "AM" });
      }
    };
    upd();
    const iv = setInterval(upd, 1000);
    return () => clearInterval(iv);
  }, []);
  return (
    <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/55 border border-amber-400/20 backdrop-blur-md text-white text-xs font-mono shadow-lg">
      <span className="text-amber-300 font-bold">{t.h}</span>
      <span className="text-amber-400/80 font-bold animate-blink">:</span>
      <span className="text-amber-300 font-bold">{t.m}</span>
      <span className="text-[10px] text-white/45 ml-1">{t.ap} IST</span>
    </div>
  );
};

// ─── Live Listener Count (simulated real-time fluctuation) ────────────────────
const LiveCount = () => {
  const BASE = 1284;
  const [count, setCount] = useState(BASE);
  useEffect(() => {
    let timeout;
    const fluctuate = () => {
      const delta = Math.floor(Math.random() * 14) - 6; // -6 to +7
      setCount(prev => Math.max(BASE - 30, Math.min(BASE + 50, prev + delta)));
      timeout = setTimeout(fluctuate, 4000 + Math.random() * 4000);
    };
    timeout = setTimeout(fluctuate, 2000);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/55 border border-white/10 backdrop-blur-md shadow-lg">
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
      </span>
      <Wifi size={10} className="text-white/40" />
      <span className="text-[10px] sm:text-[11px] font-mono text-white/80">
        <span className="text-white font-semibold tabular-nums">{count.toLocaleString("en-IN")}</span>
        <span className="text-white/45 ml-1">tuned in</span>
      </span>
    </div>
  );
};

// ─── Rain Canvas ─────────────────────────────────────────────────────────────
const RainCanvas = ({ heavy = false }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    const count = heavy ? 320 : 140;
    const drops = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      len: Math.random() * 24 + 8, speed: Math.random() * 5 + 3, op: Math.random() * 0.4 + 0.1,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drops.forEach(d => {
        ctx.globalAlpha = d.op;
        ctx.strokeStyle = heavy ? "rgba(130,170,255,0.85)" : "rgba(180,210,255,0.7)";
        ctx.lineWidth = heavy ? 1.5 : 1;
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 2, d.y + d.len); ctx.stroke();
        d.y += d.speed;
        if (d.y > canvas.height) { d.y = -d.len; d.x = Math.random() * canvas.width; }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [heavy]);
  return <canvas ref={canvasRef} className="fixed inset-0 z-[11] pointer-events-none" />;
};

// ─── Snow Canvas ─────────────────────────────────────────────────────────────
const SnowCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    const flakes = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 3 + 0.5, speed: Math.random() * 1.2 + 0.3,
      drift: (Math.random() - 0.5) * 0.6, op: Math.random() * 0.7 + 0.2,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      flakes.forEach(f => {
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225,238,255,${f.op})`; ctx.fill();
        f.y += f.speed; f.x += f.drift;
        if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 z-[11] pointer-events-none" />;
};

// ─── Fog Overlay ─────────────────────────────────────────────────────────────
const FogOverlay = () => (
  <div className="fixed inset-0 z-[11] pointer-events-none overflow-hidden">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="absolute w-full h-full opacity-35"
        style={{
          background: "radial-gradient(ellipse 130% 55% at 50% 50%, rgba(200,215,225,0.55) 0%, transparent 65%)",
          animation: `fog-drift ${14 + i * 6}s ease-in-out infinite alternate`,
          animationDelay: `${i * 3.5}s`,
          transform: `translateX(${i % 2 === 0 ? "-25%" : "25%"})`,
        }}
      />
    ))}
  </div>
);

// ─── VU Meter ─────────────────────────────────────────────────────────────────
const VUMeter = ({ isPlaying, accentColor }) => {
  const BARS = 16;
  const [levels, setLevels] = useState(Array(BARS).fill(0.06));
  useEffect(() => {
    if (!isPlaying) { setLevels(Array(BARS).fill(0.06)); return; }
    const iv = setInterval(() => {
      setLevels(prev => prev.map((v, i) => {
        const centre = BARS / 2;
        const bell = 1 - Math.abs(i - centre) / centre * 0.4;
        const target = 0.15 + Math.random() * 0.78 * bell;
        return v + (target - v) * 0.38;
      }));
    }, 80);
    return () => clearInterval(iv);
  }, [isPlaying]);
  return (
    <div className="flex items-end gap-px h-8 w-full" aria-label="VU Meter">
      {levels.map((l, i) => (
        <div key={i} className="flex-1 rounded-sm transition-all duration-75"
          style={{
            height: `${Math.max(8, l * 100)}%`,
            backgroundColor: l > 0.85 ? "#ef4444" : l > 0.62 ? "#f59e0b" : accentColor,
            opacity: 0.88,
            boxShadow: l > 0.7 ? `0 0 4px ${accentColor}90` : "none",
          }}
        />
      ))}
    </div>
  );
};

// ─── Dial Knob ────────────────────────────────────────────────────────────────
const DialKnob = ({ value, min, max, onChange, label, color = "#f59e0b" }) => {
  const pct = (value - min) / (max - min);
  const angle = -140 + pct * 280;
  const ref = useRef(null);
  const dragging = useRef(false);

  const handlePointerDown = (e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); };
  const handlePointerMove = (e) => {
    if (!dragging.current || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI + 90;
    onChange(min + ((Math.max(-140, Math.min(140, a)) + 140) / 280) * (max - min));
  };
  const handlePointerUp = () => { dragging.current = false; };

  return (
    <div className="flex flex-col items-center gap-1 select-none">
      <div ref={ref}
        className="relative w-10 h-10 rounded-full cursor-pointer touch-none transition-transform hover:scale-110"
        style={{
          background: `conic-gradient(${color}55 0deg, ${color}95 ${pct * 360}deg, rgba(255,255,255,0.04) ${pct * 360}deg 360deg)`,
          boxShadow: `0 0 0 2px rgba(255,255,255,0.08), inset 0 2px 8px rgba(0,0,0,0.7), 0 0 16px ${color}30`,
        }}
        onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
        <div className="absolute inset-1.5 rounded-full"
          style={{ background: "radial-gradient(circle at 38% 32%, #525252, #1a1a1a)", boxShadow: "inset 0 2px 6px rgba(0,0,0,0.85)" }}>
          <div className="absolute rounded-full"
            style={{
              width: "2px", height: "36%", background: color,
              bottom: "50%", left: "calc(50% - 1px)", transformOrigin: "bottom center",
              transform: `rotate(${angle}deg)`, boxShadow: `0 0 6px ${color}`,
            }} />
        </div>
      </div>
      <span className="text-[8px] uppercase tracking-widest font-semibold text-white/35">{label}</span>
    </div>
  );
};

// ─── Tuner Bar ────────────────────────────────────────────────────────────────
const FREQS = ["90.1", "91.5", "93.4", "95.0", "96.7", "98.3", "100.0", "101.8", "103.5", "105.1", "106.8"];
const STATION_FREQS = { 0: "91.5", 1: "96.7", 2: "101.8", 3: "106.8" };

const TunerBar = ({ playlist, onChange }) => {
  const currentFreq = STATION_FREQS[playlist % 4];
  return (
    <div className="w-full">
      <div className="relative w-full h-8 flex items-center"
        style={{ background: "linear-gradient(90deg,rgba(245,158,11,0.04) 0%,rgba(245,158,11,0.1) 50%,rgba(245,158,11,0.04) 100%)" }}>
        {FREQS.map((f, i) => {
          const isStation = Object.values(STATION_FREQS).includes(f);
          const isCurrent = f === currentFreq;
          return (
            <div key={f} className="absolute flex flex-col items-center cursor-pointer group"
              style={{ left: `${(i / (FREQS.length - 1)) * 100}%`, transform: "translateX(-50%)" }}
              onClick={() => { const idx = Object.entries(STATION_FREQS).find(([, v]) => v === f)?.[0]; if (idx !== undefined) onChange(parseInt(idx)); }}>
              <div className={`transition-all ${isCurrent ? "h-6 w-px bg-amber-400 shadow-[0_0_6px_#f59e0b]" : isStation ? "h-4 w-px bg-amber-600/50 group-hover:bg-amber-400/70" : "h-2 w-px bg-white/15"}`} />
              {isStation && <span className={`text-[7px] font-mono mt-0.5 transition-colors ${isCurrent ? "text-amber-300 font-bold" : "text-white/25 group-hover:text-white/50"}`}>{f}</span>}
            </div>
          );
        })}
        <div className="absolute top-0 bottom-0 w-0.5 bg-red-400 shadow-[0_0_8px_#f87171] transition-all duration-700 pointer-events-none"
          style={{ left: `${(FREQS.indexOf(currentFreq) / (FREQS.length - 1)) * 100}%`, transform: "translateX(-50%)" }} />
      </div>
      <div className="text-center mt-0.5">
        <span className="text-amber-300 font-mono text-xs font-bold tracking-wider">{currentFreq} FM</span>
        <span className="text-white/25 text-[9px] ml-1">MHz</span>
      </div>
    </div>
  );
};

// ─── Seek Bar ─────────────────────────────────────────────────────────────────
const SeekBar = ({ currentTime, duration, onSeek, accentColor = "#f59e0b" }) => {
  const railRef = useRef(null);
  const dragging = useRef(false);
  const calc = useCallback((e) => {
    if (!railRef.current || !duration) return;
    const rect = railRef.current.getBoundingClientRect();
    onSeek(Math.max(0, Math.min(e.clientX - rect.left, rect.width)) / rect.width * duration);
  }, [duration, onSeek]);

  const handlePointerDown = (e) => {
    dragging.current = true; calc(e);
    const mv = (e2) => { if (dragging.current) calc(e2); };
    const up = () => { dragging.current = false; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
  };
  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div ref={railRef} onPointerDown={handlePointerDown}
      className="relative w-full py-3 cursor-pointer touch-none select-none group flex items-center">
      <div className="w-full h-[3px] bg-white/10 rounded-full">
        <div className="h-full rounded-full transition-all duration-75"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg,${accentColor}80,${accentColor})`, boxShadow: `0 0 8px ${accentColor}80` }} />
      </div>
      <div className="absolute w-3.5 h-3.5 rounded-full bg-white -translate-x-1/2 -translate-y-1/2 top-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg"
        style={{ left: `${pct}%`, boxShadow: `0 0 12px ${accentColor}` }} />
    </div>
  );
};

// ─── Mood Panel (fixed overflow by using fixed positioning for dropdown) ───────
const MoodPanel = ({ activeMood, onSelect }) => {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);

  return (
    <div className="relative">
      <button ref={btnRef} onClick={() => setOpen(p => !p)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-white text-[11px] font-medium hover:bg-white/10 transition-all shadow-lg whitespace-nowrap"
        title="Change Atmosphere">
        <MoodIcon icon={activeMood.icon} />
        <span className="hidden sm:inline max-w-[48px] truncate">{activeMood.label}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-[60]" onClick={() => setOpen(false)} />
          {/* Dropdown opens to the left and upward to stay on screen */}
          <div
            className="fixed z-[70] p-2.5 rounded-2xl shadow-2xl border border-white/10"
            style={{
              background: "linear-gradient(145deg, rgba(8,6,18,0.97) 0%, rgba(18,12,30,0.99) 100%)",
              backdropFilter: "blur(28px)",
              bottom: (() => {
                if (btnRef.current) {
                  const rect = btnRef.current.getBoundingClientRect();
                  return `${window.innerHeight - rect.top + 8}px`;
                }
                return "60px";
              })(),
              right: "16px",
              width: "220px",
            }}>
            <div className="text-[9px] uppercase tracking-[0.25em] text-white/30 font-bold px-1 mb-2">Atmosphere</div>
            <div className="grid grid-cols-4 gap-1.5">
              {MOODS.map(m => (
                <button key={m.id} onClick={() => { onSelect(m); setOpen(false); }}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-medium transition-all border ${activeMood.id === m.id ? "bg-amber-400/20 text-amber-300 border-amber-400/30 shadow-[0_0_8px_rgba(251,191,36,0.3)]" : "text-white/55 hover:bg-white/8 hover:text-white border-transparent"}`}>
                  <MoodIcon icon={m.icon} />
                  <span className="truncate w-full text-center">{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// ─── Premium spinning vinyl with rotating album cover inside ────────────────
const VinylArt = ({ isPlaying, track, size = 84, accentColor = "#f59e0b" }) => {
  const thumbUrl = track?.videoId ? `https://img.youtube.com/vi/${track.videoId}/hqdefault.jpg` : null;
  return (
    <div className="relative shrink-0 rounded-full overflow-hidden bg-black border border-white/10"
      style={{
        width: size, height: size,
        boxShadow: isPlaying
          ? `0 0 0 2px ${accentColor}40, 0 0 30px ${accentColor}50, 0 0 60px ${accentColor}20`
          : "0 4px 20px rgba(0,0,0,0.6)",
        transition: "box-shadow 0.5s ease",
      }}>
      {/* Vinyl grooves styling */}
      <div className="absolute inset-0 rounded-full"
        style={{
          animation: "vinyl-spin 8s linear infinite",
          animationPlayState: isPlaying ? "running" : "paused",
          background: "radial-gradient(circle, rgba(0,0,0,0.8) 0%, rgba(22,22,22,0.95) 45%, rgba(42,42,42,0.9) 70%, rgba(10,10,10,1) 100%)",
        }}>
        <div className="absolute inset-2 rounded-full border border-white/5" />
        <div className="absolute inset-4 rounded-full border border-white/5" />
        <div className="absolute inset-6 rounded-full border border-white/5" />
      </div>

      {/* Center artwork sticker */}
      <div className="absolute inset-[30%] rounded-full overflow-hidden border border-black/50 z-10"
        style={{
          animation: "vinyl-spin 8s linear infinite",
          animationPlayState: isPlaying ? "running" : "paused",
        }}>
        {thumbUrl ? (
          <img src={thumbUrl} alt="Album Art" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-slate-800" />
        )}
      </div>

      {/* Center spindle hole */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <div className="w-3.5 h-3.5 rounded-full bg-black/90 ring-2 ring-white/30 shadow-inner" />
      </div>
    </div>
  );
};

// ─── Fullscreen Hook ──────────────────────────────────────────────────────────
function useFullscreen(pageRef) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const enter = useCallback(() => {
    const el = pageRef.current || document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  }, [pageRef]);

  const exit = useCallback(() => {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }, []);

  useEffect(() => {
    const onFSChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFSChange);
    return () => document.removeEventListener("fullscreenchange", onFSChange);
  }, []);

  return { isFullscreen, enter, exit };
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function NostalgiaPlayer() {
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [trackIndex, setTrackIndex]       = useState(0);
  const [isPlaying, setIsPlaying]         = useState(false);
  const [currentTime, setCurrentTime]     = useState(0);
  const [duration, setDuration]           = useState(0);
  const [volume, setVolume]               = useState(80);
  const [isMuted, setIsMuted]             = useState(false);
  const [activeMood, setActiveMood]       = useState(MOODS[0]);
  const [isLiked, setIsLiked]             = useState(false);
  const [showPlaylist, setShowPlaylist]   = useState(false);
  const [isShuffled, setIsShuffled]       = useState(false);
  const [isRepeating, setIsRepeating]     = useState(false);
  const [shareToast, setShareToast]       = useState(false);

  const playerRef       = useRef(null);
  const hiddenPlayerRef = useRef(null);
  const pageRef         = useRef(null);

  const { isFullscreen, enter: enterFS, exit: exitFS } = useFullscreen(pageRef);

  const currentPlaylist = PLAYLISTS[playlistIndex] || PLAYLISTS[0];
  const currentTrack    = currentPlaylist.tracks[trackIndex] || currentPlaylist.tracks[0];
  const accentColor     = currentPlaylist.accentColor || "#f59e0b";
  const theme           = ARCH_THEMES[playlistIndex % ARCH_THEMES.length];

  // ── Set navbar CSS custom properties when theme changes ──
  useEffect(() => {
    document.documentElement.style.setProperty("--radio-nav-bg", theme.navBg);
    document.documentElement.style.setProperty("--radio-nav-border", theme.navBorder);
    document.documentElement.style.setProperty("--radio-nav-accent", theme.navAccent);
    document.documentElement.style.setProperty("--radio-nav-text", theme.navText);
    return () => {
      document.documentElement.style.removeProperty("--radio-nav-bg");
      document.documentElement.style.removeProperty("--radio-nav-border");
      document.documentElement.style.removeProperty("--radio-nav-accent");
      document.documentElement.style.removeProperty("--radio-nav-text");
    };
  }, [theme]);

  const handleNext = useCallback(() => {
    if (isShuffled) {
      const next = Math.floor(Math.random() * currentPlaylist.tracks.length);
      setTrackIndex(next);
    } else {
      setTrackIndex(prev => (prev + 1) % currentPlaylist.tracks.length);
    }
  }, [currentPlaylist.tracks.length, isShuffled]);

  const handlePrev = useCallback(() =>
    setTrackIndex(prev => (prev - 1 + currentPlaylist.tracks.length) % currentPlaylist.tracks.length),
    [currentPlaylist.tracks.length]);

  const handleSelectPlaylist = useCallback((idx) => {
    setPlaylistIndex(idx); setTrackIndex(0); setCurrentTime(0); setIsLiked(false);
  }, []);

  // ── Init YouTube (ONCE on mount) ──
  useEffect(() => {
    let playerCreated = false;
    const init = () => {
      if (!window.YT?.Player || playerCreated || playerRef.current) return;
      if (!hiddenPlayerRef.current) return;
      
      playerCreated = true;
      playerRef.current = new window.YT.Player(hiddenPlayerRef.current, {
        height: "0",
        width: "0",
        videoId: currentTrack.videoId,
        playerVars: { 
          autoplay: 0, 
          controls: 0, 
          modestbranding: 1, 
          rel: 0, 
          playsinline: 1, 
          fs: 0, 
          iv_load_policy: 3 
        },
        events: {
          onReady: (e) => {
            setDuration(e.target.getDuration() || currentTrack.duration || 0);
            e.target.setVolume(isMuted ? 0 : volume);
            if (isPlaying) {
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) setIsPlaying(true);
            else if (e.data === window.YT.PlayerState.PAUSED) setIsPlaying(false);
            else if (e.data === window.YT.PlayerState.ENDED) {
              setIsPlaying(false);
              if (isRepeating) {
                e.target.seekTo(0, true);
                e.target.playVideo();
              } else {
                handleNext();
              }
            }
          },
          onError: () => handleNext(),
        },
      });
    };

    if (window.YT?.Player) {
      init();
    } else {
      if (!document.getElementById("yt-iframe-api")) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        (document.getElementsByTagName("script")[0]?.parentNode || document.head).insertBefore(tag, document.getElementsByTagName("script")[0]);
      }
      window.onYouTubeIframeAPIReady = init;
    }

    return () => {
      if (playerRef.current?.destroy) {
        try { playerRef.current.destroy(); } catch (e) {}
        playerRef.current = null;
      }
    };
  }, []); // Run once on mount

  // ── Handle Video Load (smoothly switches video) ──
  useEffect(() => {
    if (playerRef.current && playerRef.current.loadVideoById) {
      try {
        playerRef.current.loadVideoById(currentTrack.videoId);
        setDuration(currentTrack.duration || 0);
        if (isPlaying) {
          playerRef.current.playVideo();
        } else {
          playerRef.current.pauseVideo();
        }
      } catch (err) {}
    }
  }, [currentTrack.videoId]);

  // ── Sync Time and Playback ──
  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        setCurrentTime(playerRef.current.getCurrentTime() || 0);
        const dur = playerRef.current.getDuration() || currentTrack.duration || 0;
        if (dur > 0) setDuration(dur);
      }
    }, 400);
    return () => clearInterval(t);
  }, [isPlaying, currentTrack.duration]);

  // ── Sync Volume ──
  useEffect(() => {
    if (playerRef.current && playerRef.current.setVolume) {
      try {
        playerRef.current.setVolume(isMuted ? 0 : volume);
      } catch (err) {}
    }
  }, [volume, isMuted]);

  const handlePlayPause = useCallback(() => {
    if (!playerRef.current) return;
    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    } catch (err) {}
  }, [isPlaying]);

  const handleSeek = useCallback((sec) => {
    setCurrentTime(sec);
    if (playerRef.current && playerRef.current.seekTo) {
      try { playerRef.current.seekTo(sec, true); } catch (err) {}
    }
  }, []);

  const handleShare = useCallback(() => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: "Nostalgia Radio — DiscoverArch", url }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        setShareToast(true);
        setTimeout(() => setShareToast(false), 2500);
      }).catch(() => {});
    }
  }, []);

  const NAV_H = 64;

  return (
    <div ref={pageRef} className="relative w-full overflow-hidden"
      style={{ height: `calc(100dvh - ${isFullscreen ? 0 : NAV_H}px)` }}>

      {/* ── Atmosphere Effects ── */}
      {activeMood.overlay === "rain"  && <RainCanvas heavy={false} />}
      {activeMood.overlay === "storm" && <RainCanvas heavy={true} />}
      {activeMood.overlay === "snow"  && <SnowCanvas />}
      {activeMood.overlay === "fog"   && <FogOverlay />}

      {/* ── Background Image with mood filter ── */}
      <div className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url(${theme.image})`, filter: activeMood.filter }}>
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.04) 30%, rgba(0,0,0,0.52) 68%, rgba(0,0,0,0.88) 100%)" }} />
      </div>

      {/* ── Film Grain ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.17] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

      {/* Share toast */}
      {shareToast && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-black/80 border border-white/20 backdrop-blur-xl text-white text-xs font-mono shadow-2xl animate-bounce">
          🔗 Link copied to clipboard
        </div>
      )}

      {/* ══ ARCHITECTURE TEXT ══ */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end pb-[215px] sm:pb-[205px] md:pb-[195px] px-5 sm:px-8 md:px-12 pointer-events-none">
        <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.32em] font-mono mb-2 font-semibold"
          style={{ color: `${theme.navAccent}99` }}>{theme.era}</p>
        <h1 className="text-white font-black leading-none tracking-tighter drop-shadow-2xl"
          style={{ fontSize: "clamp(2.4rem, 8.5vw, 8rem)", textShadow: `0 6px 40px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.8), 0 0 80px ${theme.navAccent}25` }}>
          {theme.titleLine1}<br />{theme.titleLine2}
        </h1>
        <p className="text-white/45 text-sm sm:text-base font-light mt-2.5 max-w-xs sm:max-w-sm leading-relaxed">{theme.subtitle}</p>
        <p className="text-white/22 text-[11px] font-mono italic mt-1.5 hidden sm:block">"{theme.quote}"</p>
      </div>

      {/* ══ TOP HUD ══ */}
      {/* Handled padding with safety margins (pr-4 sm:pr-6 md:pr-8) to guarantee mood button isn't clipped */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-6 md:px-8 py-3.5 pointer-events-none">
        {/* Clock */}
        <div className="pointer-events-auto flex-shrink-0"><ISTClock /></div>

        {/* Live count — center */}
        <div className="flex-1 flex justify-center">
          <LiveCount />
        </div>

        {/* Right: fullscreen + mood */}
        <div className="pointer-events-auto flex items-center gap-1.5 flex-shrink-0">
          <button onClick={handleShare}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-black/55 border border-white/15 backdrop-blur-md text-white/65 hover:text-white hover:bg-white/10 transition-all shadow-lg"
            title="Share this station">
            <Share2 size={13} />
          </button>
          <button onClick={isFullscreen ? exitFS : enterFS}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-black/55 border border-white/15 backdrop-blur-md text-white/65 hover:text-white hover:bg-white/10 transition-all shadow-lg"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}>
            {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
          <MoodPanel activeMood={activeMood} onSelect={setActiveMood} />
        </div>
      </div>

      {/* ══ RADIO PLAYER (bottom anchored) ══ */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-2 sm:px-4 pb-2 sm:pb-3">
        <div className="w-full max-w-3xl mx-auto">

          {/* Station selector */}
          <div className="flex items-center gap-1.5 mb-2 px-1 overflow-x-auto scrollbar-hide">
            {PLAYLISTS.map((pl, idx) => (
              <button key={pl.id} onClick={() => handleSelectPlaylist(idx)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all border whitespace-nowrap ${playlistIndex === idx ? "text-black border-transparent scale-105" : "bg-black/45 border-white/10 text-white/50 hover:text-white hover:bg-white/10"}`}
                style={playlistIndex === idx ? { backgroundColor: pl.accentColor, boxShadow: `0 3px 16px ${pl.accentColor}60` } : {}}>
                <Radio size={9} />
                {pl.badge}
              </button>
            ))}
            <div className="ml-auto shrink-0 px-2.5 py-1 rounded-full bg-black/55 border border-white/10 text-amber-300 font-mono text-[10px] font-bold tracking-wider">
              {STATION_FREQS[playlistIndex % 4]} FM
            </div>
          </div>

          {/* Radio Body */}
          <div className="rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(162deg, rgba(28,18,8,0.97) 0%, rgba(12,8,3,0.99) 100%)",
              border: `1px solid ${theme.navAccent}25`,
              boxShadow: `0 -6px 60px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 50px ${accentColor}10`,
            }}>

            {/* Tuner strip */}
            <div className="px-3 sm:px-4 pt-3 pb-1.5">
              <TunerBar playlist={playlistIndex} onChange={handleSelectPlaylist} />
            </div>

            <div className="mx-3 h-px" style={{ background: `linear-gradient(90deg,transparent,${accentColor}50,transparent)` }} />

            {/* Main Controls Row */}
            <div className="flex flex-col sm:flex-row items-stretch p-3 sm:p-4 gap-3 sm:gap-0">

              {/* LEFT: Vinyl + Track info */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Spinning vinyl disk */}
                <VinylArt isPlaying={isPlaying} track={currentTrack} size={80} accentColor={accentColor} />

                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] uppercase tracking-widest font-mono px-1.5 py-0.5 rounded-full border"
                      style={{ color: accentColor, borderColor: `${accentColor}40`, background: `${accentColor}18` }}>
                      {currentPlaylist.badge} Radio
                    </span>
                    <div className="ml-auto flex items-center gap-1.5">
                      <button onClick={() => setIsShuffled(p => !p)}
                        className={`transition-colors p-1 ${isShuffled ? "text-amber-400" : "text-white/30 hover:text-white"}`}
                        title="Shuffle">
                        <Shuffle size={10} />
                      </button>
                      <button onClick={() => setIsRepeating(p => !p)}
                        className={`transition-colors p-1 ${isRepeating ? "text-amber-400" : "text-white/30 hover:text-white"}`}
                        title="Repeat">
                        <Repeat size={10} />
                      </button>
                      <button onClick={() => setIsLiked(p => !p)} className="p-1" aria-label="Like">
                        <Heart size={11} className={`transition-all ${isLiked ? "fill-red-400 text-red-400" : "text-white/30 hover:text-red-400"}`} />
                      </button>
                    </div>
                  </div>

                  <div className="overflow-hidden">
                    <p className="text-sm sm:text-[15px] font-bold text-white truncate leading-tight tracking-tight">{currentTrack.title}</p>
                    <p className="text-[11px] text-white/45 truncate">{currentTrack.artist}{currentTrack.film && ` • ${currentTrack.film}`}</p>
                  </div>

                  <SeekBar currentTime={currentTime} duration={duration} onSeek={handleSeek} accentColor={accentColor} />

                  <div className="flex justify-between text-[10px] font-mono text-white/35 tabular-nums -mt-1">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
              </div>

              {/* Divider (desktop) */}
              <div className="hidden sm:block w-px mx-4 self-stretch"
                style={{ background: `linear-gradient(to bottom,transparent,${accentColor}35,transparent)` }} />

              {/* RIGHT: Radio Controls */}
              <div className="flex flex-col gap-2 shrink-0">
                {/* Transport */}
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  <button onClick={handlePrev} aria-label="Previous"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white/55 hover:text-white transition-all active:scale-90 border border-white/10 hover:border-white/25"
                    style={{ background: "radial-gradient(circle at 40% 35%, rgba(65,65,65,0.85), rgba(18,18,18,0.9))", boxShadow: "inset 0 -2px 5px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)" }}>
                    <SkipBack size={16} />
                  </button>

                  <button onClick={handlePlayPause} aria-label={isPlaying ? "Pause" : "Play"}
                    className="relative w-[54px] h-[54px] rounded-full flex items-center justify-center text-white transition-all active:scale-95 hover:scale-107 border-2"
                    style={{
                      borderColor: `${accentColor}65`,
                      background: `radial-gradient(circle at 38% 32%, ${accentColor}ee, ${accentColor}88)`,
                      boxShadow: `inset 0 -3px 8px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.22), 0 6px 28px ${accentColor}65, 0 0 ${isPlaying ? "50px" : "0px"} ${accentColor}30`,
                    }}>
                    {isPlaying && <div className="absolute inset-0 rounded-full border-2 animate-ping opacity-20" style={{ borderColor: accentColor }} />}
                    {isPlaying ? <Pause size={22} className="fill-white" /> : <Play size={22} className="fill-white ml-0.5" />}
                  </button>

                  <button onClick={handleNext} aria-label="Next"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white/55 hover:text-white transition-all active:scale-90 border border-white/10 hover:border-white/25"
                    style={{ background: "radial-gradient(circle at 40% 35%, rgba(65,65,65,0.85), rgba(18,18,18,0.9))", boxShadow: "inset 0 -2px 5px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)" }}>
                    <SkipForward size={16} />
                  </button>
                </div>

                {/* VU Meter */}
                <VUMeter isPlaying={isPlaying} accentColor={accentColor} />

                {/* Knobs row */}
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  <button onClick={() => setIsMuted(p => !p)} aria-label="Mute"
                    className="text-white/40 hover:text-white transition-colors p-1">
                    {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                  </button>
                  <DialKnob value={isMuted ? 0 : volume} min={0} max={100}
                    onChange={(v) => { setVolume(v); setIsMuted(false); }} label="Vol" color={accentColor} />
                  <DialKnob value={65} min={0} max={100} onChange={() => {}} label="Tone" color="#818cf8" />
                  <DialKnob value={40} min={0} max={100} onChange={() => {}} label="Gain" color="#34d399" />
                  <button onClick={() => setShowPlaylist(p => !p)}
                    className={`flex flex-col items-center gap-0.5 transition-colors ${showPlaylist ? "text-amber-300" : "text-white/38 hover:text-white"}`}
                    title="Queue">
                    <ListMusic size={13} />
                    <span className="text-[7px] uppercase tracking-widest">Queue</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Queue */}
            {showPlaylist && (
              <div className="border-t border-white/5 px-3 sm:px-4 py-2 max-h-40 overflow-y-auto scrollbar-hide space-y-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] uppercase tracking-widest text-white/28 font-semibold">{currentPlaylist.name}</span>
                  <span className="text-[9px] text-white/22 font-mono">{currentPlaylist.tracks.length} tracks</span>
                </div>
                {currentPlaylist.tracks.map((tr, i) => (
                  <button key={tr.id} onClick={() => setTrackIndex(i)}
                    className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-xl text-left transition-all ${i === trackIndex ? "bg-white/10 text-white" : "text-white/42 hover:bg-white/5 hover:text-white"}`}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold shrink-0"
                      style={i === trackIndex ? { backgroundColor: accentColor, color: "#000" } : { background: "rgba(255,255,255,0.08)" }}>
                      {i === trackIndex && isPlaying ? "♫" : i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-medium truncate">{tr.title}</div>
                      <div className="text-[9px] text-white/28 truncate">{tr.artist}</div>
                    </div>
                    <span className="text-[9px] font-mono text-white/28 shrink-0">{formatTime(tr.duration)}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Bottom strip */}
            <div className="flex items-center justify-between px-3 sm:px-4 py-2 border-t border-white/5">
              <span className="text-[7px] sm:text-[8px] font-mono uppercase tracking-[0.2em] text-white/18">DiscoverArch · Nostalgia FM</span>
              <div className="flex gap-1.5">
                {[...Array(4)].map((_, i) => (
                  <button key={i} onClick={() => handleSelectPlaylist(i)}
                    className="w-1.5 h-1.5 rounded-full transition-all"
                    style={{ backgroundColor: i === playlistIndex ? accentColor : "rgba(255,255,255,0.1)", transform: i === playlistIndex ? "scale(1.4)" : "scale(1)" }} />
                ))}
              </div>
              <span className="text-[7px] sm:text-[8px] font-mono uppercase tracking-[0.2em] text-white/18">Architecture · Music · Soul</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Single hidden container for the YouTube Player ── */}
      <div id="youtube-player-hidden" className="absolute w-0 h-0 opacity-0 pointer-events-none" ref={hiddenPlayerRef} />
    </div>
  );
}
