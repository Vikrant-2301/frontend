"use client";
import React, { useState, useRef } from "react";

// Updated with the CORRECT YouTube Live IDs provided
const videos = [
  {
    id: "0pBNVyynDiA",
    title: "Working of a Good Design",
    author: "Ar. Sangeet Sharma",
    category: "Masterclass",
    duration: "Live",
    views: "Streamed",
  },
  {
    id: "OCSXf1m_WH8",
    title: "DiscoverArch – Social Hub Jury",
    author: "Jury Panel",
    category: "Competition",
    duration: "Live",
    views: "Streamed",
  },
  {
    id: "FjyCjKqhZIU",
    title: "IGBC Green Building 101",
    author: "Ar. Jit Kumar Gupta",
    category: "Sustainability",
    duration: "Live",
    views: "Streamed",
  },
  {
    id: "AiDVEtDid58",
    title: "Library Design 101",
    author: "Ar. Manu Chaudhary",
    category: "Design 101",
    duration: "Live",
    views: "Streamed",
  },
  {
    id: "Sp7hdeecmVM",
    title: "JURY ARCHITOPIA",
    author: "Grand Jury",
    category: "Competition",
    duration: "Live",
    views: "Streamed",
  },
  {
    id: "C48VcMrG3dQ",
    title: "Residence Design 101",
    author: "Dr. Venu Shree",
    category: "Design 101",
    duration: "Live",
    views: "Streamed",
  },
];

const VideoCard = ({ video, onClick }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onClick={() => onClick(video.id)}
      onMouseMove={handleMouseMove}
      className="group relative h-80 w-full rounded-2xl bg-neutral-900 border border-white/5 overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(59,130,246,0.25)]"
    >
      {/* Thumbnail Image */}
      <img
        // Using maxresdefault for best quality. If a video lacks it, YouTube usually falls back or shows a placeholder.
        src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
        alt={video.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
        loading="lazy"
      />

      {/* Mouse Spotlight Effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.2), transparent 40%)`,
        }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-60" />

      {/* Content Container */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        {/* Play Button (Centers on Hover) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100 z-10">
          <div className="w-16 h-16 rounded-full bg-blue-600/90 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.6)] border border-white/20">
            <svg
              className="w-6 h-6 text-white translate-x-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Text Info */}
        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-20">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-block px-2 py-1 text-[10px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded uppercase tracking-wider backdrop-blur-sm">
              {video.category}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-red-400 font-mono bg-red-500/10 px-2 py-1 rounded border border-red-500/20 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
              {video.duration}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-white leading-tight line-clamp-2 mb-2 group-hover:text-blue-100 transition-colors">
            {video.title}
          </h3>

          <p className="text-sm text-gray-400 font-medium group-hover:text-white transition-colors flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-[10px] text-white">
              {video.author.charAt(0)}
            </span>
            {video.author}
          </p>
        </div>
      </div>

      {/* Glowing Border */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-blue-500/50 transition-colors duration-300 pointer-events-none" />
    </div>
  );
};

export default function Gallery() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="bg-black py-24 px-4 sm:px-6 lg:px-8 min-h-screen relative overflow-hidden flex flex-col justify-center">
      {/* Background Ambience (Cyberpunk Glow) */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Header */}
        <header className="mb-16 text-center md:text-left md:flex md:items-end md:justify-between border-b border-white/10 pb-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-2">
              DISCOVER
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                ARCH
              </span>
            </h2>
            <p className="text-neutral-400 text-lg md:text-xl font-light tracking-wide max-w-2xl">
              Exclusive masterclasses, juries, and architectural insights.
            </p>
          </div>

          {/* Stat Badge */}
          <div className="mt-6 md:mt-0">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm text-white/90 hover:bg-white/10 transition-colors cursor-default">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              {videos.length} Live Sessions Available
            </div>
          </div>
        </header>

        {/* The Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onClick={setSelectedVideo}
            />
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-20 text-center">
          <a
            href="https://www.youtube.com/results?search_query=discoverarch"
            target="_blank"
            className="group inline-flex items-center gap-3 text-neutral-500 hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <span className="uppercase tracking-widest text-xs font-bold">
              View Full Archive
            </span>
            <div className="w-8 h-8 rounded-full border border-neutral-700 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-black transition-all">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </a>
        </div>
      </div>

      {/* Cinema Modal (The Portal) */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-8 animate-in fade-in duration-300"
          onClick={() => setSelectedVideo(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-6 right-6 z-20 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-200 group border border-white/10"
          >
            <svg
              className="w-6 h-6 group-hover:rotate-90 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div
            className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.2)] ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0&modestbranding=1`}
              title="Video Player"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
