// src/components/featured/FlipbookViewer.jsx
"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import {
  FiX,
  FiZoomIn,
  FiZoomOut,
  FiGrid,
  FiShare2,
  FiMaximize2,
  FiMinimize2,
  FiLoader,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
  FiInfo,
  FiAward,
  FiUsers,
  FiBook,
} from "react-icons/fi";

// --- Constants ---
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.1;
const HEADER_HEIGHT = 56;
const FOOTER_HEIGHT = 56;
const SAFE_PADDING = 16;

export default function FlipbookViewer({
  images = [],
  onClose = () => {},
  title = "DiscoverArch",
  startPage = 0,
  studentName = "",
  college = "",
  details = "",
}) {
  const viewerRef = useRef(null);
  const bookRef = useRef(null);
  const startPageFlipped = useRef(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [pageSizes, setPageSizes] = useState([]);
  const [currentPage, setCurrentPage] = useState(startPage);
  const [zoom, setZoom] = useState(1);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [bookSize, setBookSize] = useState({ width: 400, height: 600 });
  const [isMobile, setIsMobile] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  if (!images || images.length === 0) {
    return null;
  }

  useEffect(() => {
    setIsLoading(true);
    let mounted = true;
    Promise.all(
      images.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () =>
              resolve({ width: img.naturalWidth, height: img.naturalHeight });
            img.onerror = () => resolve({ width: 800, height: 1000 });
            img.src = src;
          })
      )
    ).then((sizes) => {
      if (!mounted) return;
      setPageSizes(sizes);
      setIsLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, [images]);

  const computeSize = useCallback(() => {
    if (!pageSizes.length) return;
    const mobile = typeof window !== "undefined" && window.innerWidth < 768;
    setIsMobile(mobile);
    const pageAspect = pageSizes[0].width / pageSizes[0].height;
    const horizontalPadding = mobile ? SAFE_PADDING * 2 : SAFE_PADDING;
    const verticalPadding = SAFE_PADDING * 2;
    const maxW = window.innerWidth - horizontalPadding;
    const maxH =
      window.innerHeight - HEADER_HEIGHT - FOOTER_HEIGHT - verticalPadding;
    let bookWidth, bookHeight;
    if (mobile) {
      const bookAspect = pageAspect;
      if (bookAspect > maxW / maxH) {
        bookWidth = maxW;
        bookHeight = bookWidth / bookAspect;
      } else {
        bookHeight = maxH;
        bookWidth = bookHeight * bookAspect;
      }
      setBookSize({
        width: Math.floor(bookWidth),
        height: Math.floor(bookHeight),
      });
    } else {
      const bookAspect = pageAspect * 2;
      if (bookAspect > maxW / maxH) {
        bookWidth = maxW;
        bookHeight = bookWidth / bookAspect;
      } else {
        bookHeight = maxH;
        bookWidth = bookHeight * bookAspect;
      }
      setBookSize({
        width: Math.floor(bookWidth / 2),
        height: Math.floor(bookHeight),
      });
    }
  }, [pageSizes]);

  useEffect(() => {
    computeSize();
    window.addEventListener("resize", computeSize);
    return () => window.removeEventListener("resize", computeSize);
  }, [computeSize]);

  useEffect(() => {
    if (
      !isLoading &&
      bookRef.current &&
      startPage > 0 &&
      !startPageFlipped.current
    ) {
      const timer = setTimeout(() => {
        try {
          bookRef.current.pageFlip().flip(startPage);
          startPageFlipped.current = true;
        } catch (e) {
          console.warn("Failed to flip to start page:", e);
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isLoading, startPage]);

  const onFlip = useCallback((e) => setCurrentPage(e.data), []);
  const goToPage = useCallback(
    (idx) => bookRef.current?.pageFlip().flip(idx),
    []
  );
  const nextPage = useCallback(
    () => bookRef.current?.pageFlip().flipNext(),
    []
  );
  const prevPage = useCallback(
    () => bookRef.current?.pageFlip().flipPrev(),
    []
  );

  const toggleFullscreen = useCallback(async () => {
    if (!viewerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await viewerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen API error:", err);
    }
  }, []);

  const handleShare = useCallback(async () => {
    const data = {
      title,
      text: `${title} — Page ${currentPage + 1}/${images.length}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(`${data.text} — ${data.url}`);
        alert("Link copied to clipboard");
      }
    } catch (err) {
      console.warn("Share error:", err);
    }
  }, [title, currentPage, images.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isGridOpen) return;
      if (e.key === "ArrowRight") nextPage();
      if (e.key === "ArrowLeft") prevPage();
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP));
      }
      if (e.key === "-") {
        e.preventDefault();
        setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP));
      }
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGridOpen, nextPage, prevPage, onClose]);

  useEffect(() => {
    const currentViewer = viewerRef.current;
    const handleWheel = (e) => {
      if (e.ctrlKey) {
        e.preventDefault();
        const newZoom = e.deltaY < 0 ? zoom + ZOOM_STEP : zoom - ZOOM_STEP;
        setZoom(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom)));
      }
    };
    if (currentViewer) {
      currentViewer.addEventListener("wheel", handleWheel, { passive: false });
      return () => currentViewer.removeEventListener("wheel", handleWheel);
    }
  }, [zoom]);

  useEffect(() => {
    const handleFullscreenChange = () =>
      setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const onPanStart = useCallback(
    (e) => {
      if (zoom <= 1) return;
      e.preventDefault();
      setIsPanning(true);
      setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    },
    [zoom, panOffset]
  );

  const onPanMove = useCallback(
    (e) => {
      if (!isPanning) return;
      e.preventDefault();
      setPanOffset({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
    },
    [isPanning, panStart]
  );

  const onPanEnd = useCallback(() => {
    setIsPanning(false);
  }, []);

  useEffect(() => {
    if (zoom <= 1) setPanOffset({ x: 0, y: 0 });
  }, [zoom]);

  const progress = images.length
    ? Math.round(((currentPage + 1) / images.length) * 100)
    : 0;
  const viewerCursor = zoom > 1 ? (isPanning ? "grabbing" : "grab") : "auto";
  const totalBookWidth = isMobile ? bookSize.width : bookSize.width * 2;

  return (
    <div
      ref={viewerRef}
      className="fixed inset-0 z-[9999] bg-black/95 flex flex-col items-center justify-center select-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="flipbook-title"
    >
      <header className="absolute top-0 w-full flex items-center justify-between px-4 py-3 bg-black/60 text-white z-50 h-14">
        <h2 id="flipbook-title" className="font-bold text-lg tracking-wide">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          {/* Info Button */}
          {details && (
            <button
              onClick={() => setIsDetailsOpen(!isDetailsOpen)}
              className="p-2 rounded-md hover:bg-white/20"
              title="Project Details"
            >
              <FiInfo size={18} />
            </button>
          )}

          {/* Other Buttons */}
          <button
            onClick={() => setIsGridOpen(!isGridOpen)}
            className="p-2 rounded-md hover:bg-white/20"
            title={isGridOpen ? "Close Grid" : "Grid View"}
          >
            {isGridOpen ? <FiX size={18} /> : <FiGrid size={18} />}
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-md hover:bg-white/20"
            title="Share"
          >
            <FiShare2 size={18} />
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-md hover:bg-white/20"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? (
              <FiMinimize2 size={18} />
            ) : (
              <FiMaximize2 size={18} />
            )}
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-white/20"
            title="Close (Esc)"
          >
            <FiX size={20} />
          </button>
        </div>
      </header>

      {/* Slide-in Details Panel */}
      <div
        className={`absolute top-14 right-0 h-[calc(100%-112px)] w-80 bg-black/80 backdrop-blur-sm text-white p-6 transition-transform duration-300 ease-in-out z-40 ${
          isDetailsOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
          <h3 className="font-bold text-lg">Project Details</h3>
          <button
            onClick={() => setIsDetailsOpen(false)}
            className="p-1 rounded-full hover:bg-white/20"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              <FiAward className="mr-2" />
              Project
            </h4>
            <p className="text-white/70">{title}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              <FiUsers className="mr-2" />
              Participant(s)
            </h4>
            <p className="text-white/70">{studentName}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              <FiBook className="mr-2" />
              Institution
            </h4>
            <p className="text-white/70">{college}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              About
            </h4>
            <p className="text-white/70 leading-relaxed">{details}</p>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="text-white flex flex-col items-center gap-4">
          <FiLoader className="animate-spin" size={48} />
          <p>Loading document...</p>
        </div>
      )}

      <div
        className={`absolute top-14 right-0 h-[calc(100%-112px)] w-80 bg-black/80 backdrop-blur-sm text-white p-6 transition-transform duration-300 ease-in-out z-40 ${
          isDetailsOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
          <h3 className="font-bold text-lg">Project Details</h3>
          <button
            onClick={() => setIsDetailsOpen(false)}
            className="p-1 rounded-full hover:bg-white/20"
          >
            <FiX size={18} />
          </button>
        </div>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              <FiAward className="mr-2" />
              Project
            </h4>
            <p className="text-white/70">{title}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              <FiUsers className="mr-2" />
              Participant(s)
            </h4>
            <p className="text-white/70">{studentName}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              <FiBook className="mr-2" />
              Institution
            </h4>
            <p className="text-white/70">{college}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white/90 flex items-center mb-1">
              About
            </h4>
            <p className="text-white/70 leading-relaxed">{details}</p>
          </div>
        </div>
      </div>

      <div
        className={`absolute w-full transition-opacity duration-300 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        style={{ top: `${HEADER_HEIGHT}px`, bottom: `${FOOTER_HEIGHT}px` }}
      >
        {isGridOpen ? (
          <div className="w-full h-full p-8 pt-4 overflow-y-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {images.map((src, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    goToPage(idx);
                    setIsGridOpen(false);
                  }}
                  className="relative group rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105 aspect-[3/4]"
                >
                  <img
                    src={src}
                    alt={`Page thumbnail ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs font-semibold px-2 py-1 rounded-full">
                    {idx + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <button
              onClick={prevPage}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-3 bg-black/40 text-white rounded-full hover:bg-black/60 hidden md:block"
              aria-label="Previous Page"
            >
              <FiChevronLeft size={24} />
            </button>
            <button
              onClick={nextPage}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-3 bg-black/40 text-white rounded-full hover:bg-black/60 hidden md:block"
              aria-label="Next Page"
            >
              <FiChevronRight size={24} />
            </button>

            <div
              className="w-full h-full"
              onMouseDown={onPanStart}
              onMouseMove={onPanMove}
              onMouseUp={onPanEnd}
              onMouseLeave={onPanEnd}
              style={{ cursor: viewerCursor, position: "relative" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: `${totalBookWidth}px`,
                  height: `${bookSize.height}px`,
                  transform: `translate(calc(-50% + ${panOffset.x}px), calc(-50% + ${panOffset.y}px)) scale(${zoom})`,
                  transformOrigin: "center",
                  transition: isPanning ? "none" : "transform 200ms ease",
                }}
              >
                <HTMLFlipBook
                  key={isMobile ? "mobile" : "desktop"}
                  ref={bookRef}
                  width={bookSize.width}
                  height={bookSize.height}
                  size="fixed"
                  maxShadowOpacity={0.5}
                  flippingTime={800}
                  showCover={!isMobile}
                  mobileScrollSupport={true}
                  onFlip={onFlip}
                  className="flipbook shadow-2xl"
                >
                  {images.map((src, idx) => (
                    <div
                      key={idx}
                      className="page flex items-center justify-center bg-white overflow-hidden"
                    >
                      <img
                        src={src}
                        alt={`Page ${idx + 1}`}
                        className="w-full h-full object-cover"
                        draggable="false"
                      />
                    </div>
                  ))}
                </HTMLFlipBook>
              </div>
            </div>
          </>
        )}
      </div>

      <footer
        className={`absolute bottom-0 w-full bg-black/60 text-white px-4 pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 z-50 transition-transform duration-300 min-h-14 ${
          isGridOpen ? "translate-y-full" : "translate-y-0"
        }`}
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center gap-4">
          <div>
            Page <span className="font-semibold">{currentPage + 1}</span> of{" "}
            {images.length}
          </div>
          <div className="w-32 bg-white/20 h-1.5 rounded-full overflow-hidden hidden md:block">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-white transition-all"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => goToPage(0)}
            className="p-2 rounded-md hover:bg-white/20"
            title="First Page"
          >
            <FiChevronsLeft />
          </button>
          <button
            onClick={prevPage}
            className="p-2 rounded-md hover:bg-white/20"
            title="Previous Page"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={nextPage}
            className="p-2 rounded-md hover:bg-white/20"
            title="Next Page"
          >
            <FiChevronRight />
          </button>
          <button
            onClick={() => goToPage(images.length - 1)}
            className="p-2 rounded-md hover:bg-white/20"
            title="Last Page"
          >
            <FiChevronsRight />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
            className="p-2 rounded-md hover:bg-white/20"
            title="Zoom Out (-)"
          >
            <FiZoomOut />
          </button>
          <input
            type="range"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step="0.01"
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="w-24 h-1 accent-white"
          />
          <div className="w-12 text-center text-sm">
            {Math.round(zoom * 100)}%
          </div>
          <button
            onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
            className="p-2 rounded-md hover:bg-white/20"
            title="Zoom In (+)"
          >
            <FiZoomIn />
          </button>
        </div>
      </footer>
    </div>
  );
}
