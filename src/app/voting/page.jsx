// src/app/voting/page.jsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import {
  Loader2,
  ThumbsUp,
  Check,
  School,
  ChevronLeft,
  ChevronRight,
  Search,
  Maximize2,
  X,
  Minimize2,
  Share2,
  Copy,
  Smartphone,
  Instagram,
  Users,
  User,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { fetchVotingProjects, castVote, fetchSystemSettings } from "@/hooks/api";
import { AnimatePresence, motion } from "framer-motion";
import { useProfileCheck } from "@/hooks/useProfileCheck";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Turnstile } from '@marsidev/react-turnstile';

// --- Share Modal Component (Responsive) ---
const ShareModal = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  const projectUrl = `${window.location.origin}/voting?projectId=${project.uniqueId || project._id}`;
  const shareText = `Vote for ${project.title} by ${project.college} in the Student Project Awards 2025! 🏆`;

  const copyLink = () => {
    navigator.clipboard.writeText(projectUrl);
    toast.success("Link copied to clipboard!");
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + " " + projectUrl)}`;
    window.open(url, "_blank");
  };

  const shareToInstagram = async () => {
    try {
      if (navigator.share && project.images?.[0]) {
        const response = await fetch(project.images[0]);
        const blob = await response.blob();
        const file = new File([blob], "project.jpg", { type: "image/jpeg" });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "Vote for this Project",
            text: shareText + "\n" + projectUrl,
          });
          return;
        }
      }
      await navigator.clipboard.writeText(shareText + " " + projectUrl);
      toast.success("Caption & Link copied! Open Instagram to post.");
      window.open("https://instagram.com", "_blank");
    } catch (e) {
      console.error("Share failed", e);
      toast.error("Could not open share sheet. Link copied instead.");
      navigator.clipboard.writeText(projectUrl);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 flex justify-between items-center border-b border-zinc-800">
          <h3 className="text-white font-bold text-sm md:text-base">
            Share for Votes
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 md:p-6 space-y-6">
          {/* Preview Card */}
          <div className="relative aspect-video rounded-xl overflow-hidden group bg-black shadow-inner">
            <img
              src={project.images?.[0]}
              alt="Share Preview"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
            <div className="absolute bottom-0 inset-x-0 p-4">
              <p className="text-white text-sm font-bold truncate leading-tight">
                {project.title}
              </p>
              <p className="text-zinc-400 text-[10px] mt-1 uppercase tracking-wider">
                Student Project Awards 2025
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="bg-zinc-800 border-zinc-700 text-zinc-100 hover:bg-pink-900/20 hover:text-pink-400 hover:border-pink-900/50 flex flex-col items-center justify-center h-auto py-3 md:py-4 gap-2 transition-all"
              onClick={shareToInstagram}
            >
              <Instagram className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-[10px] md:text-xs font-medium">
                Instagram
              </span>
            </Button>

            <Button
              variant="outline"
              className="bg-zinc-800 border-zinc-700 text-zinc-100 hover:bg-green-900/20 hover:text-green-400 hover:border-green-900/50 flex flex-col items-center justify-center h-auto py-3 md:py-4 gap-2 transition-all"
              onClick={shareToWhatsApp}
            >
              <Smartphone className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-[10px] md:text-xs font-medium">
                WhatsApp
              </span>
            </Button>
          </div>

          <div className="flex gap-2 bg-zinc-950 p-1.5 rounded-lg border border-zinc-800">
            <input
              readOnly
              value={projectUrl}
              className="flex-1 bg-transparent border-none px-2 text-xs text-zinc-500 focus:outline-none truncate"
            />
            <Button
              size="sm"
              onClick={copyLink}
              className="bg-zinc-800 hover:bg-zinc-700 text-white h-8 text-xs"
            >
              <Copy className="w-3 h-3 mr-1.5" /> Copy
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Modern Project Card ---
const ProjectCard = ({ project, onClick }) => {
  const [isLandscape, setIsLandscape] = useState(null);

  useEffect(() => {
    if (!project.images || project.images.length === 0) return;
    const img = new window.Image();
    img.onload = () => {
      setIsLandscape(img.naturalWidth > img.naturalHeight);
    };
    img.src = project.images[0];
  }, [project.images]);

  const img1 = project.images?.[0];
  const img2 = project.images?.[1] || project.images?.[0]; // fallback to first if only one image

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(project)}
      className="group cursor-pointer"
    >
      {/* ═══════════════ UNIFIED CARD ═══════════════ */}
      <div className="relative rounded-2xl overflow-hidden bg-white border border-zinc-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.14)] hover:-translate-y-1.5 transition-all duration-500 ease-out">

        {/* ── Image zone ── */}
        <div className="relative overflow-hidden">
          {project.images && project.images.length > 0 ? (
            isLandscape ? (
              /* Landscape: two images, joint zoom */
              <div className="flex flex-col transition-transform duration-700 ease-out group-hover:scale-[1.035] origin-center">
                  <Image
                  src={img1}
                  alt={project.title}
                  width={400}
                  height={225}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={50}
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div className="h-px bg-zinc-150" />
                <Image
                  src={img2}
                  alt={`${project.title} - 2`}
                  width={400}
                  height={225}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={50}
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            ) : (
              /* Portrait: single image */
              <Image
                src={img1}
                alt={project.title}
                width={400}
                height={400}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                quality={50}
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                className="transition-transform duration-700 ease-out group-hover:scale-[1.035] origin-center"
              />
            )
          ) : (
            <div className="w-full aspect-[3/4] flex items-center justify-center bg-zinc-50">
              <School className="w-12 h-12 text-zinc-200" />
            </div>
          )}

          {/* Dark overlay — fades in on hover showing a clean View Project button */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 z-10 flex items-center justify-center">
             <div className="bg-white/95 text-zinc-900 px-6 py-3 rounded-full font-bold text-[11px] uppercase tracking-widest shadow-2xl flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
               View Project <ChevronRight className="w-4 h-4" />
             </div>
          </div>

          {/* ── Always-visible top badges ── */}
          {/* Admin ID on image (Always visible) */}
          {project.uniqueId && (
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white/90 text-[9px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full z-20 border border-white/5 shadow-sm transition-opacity duration-300">
              {project.uniqueId}
            </div>
          )}
        </div>

        {/* ── Resting info strip (always visible) ── */}
        <div className="px-4 pt-3 pb-4 border-t border-zinc-100 bg-white transition-colors duration-300 relative z-20">
          <h3 className="text-sm font-bold text-zinc-900 leading-snug line-clamp-1 mb-1">
            {project.title}
          </h3>
          
          {/* Students list */}
          <p className="text-[11px] font-medium text-zinc-600 truncate mb-1.5">
             {Array.isArray(project.students) ? project.students.join(", ") : project.students}
          </p>

          <div className="flex items-center justify-between mt-3">
            <div className="flex flex-col gap-1 max-w-[65%]">
              <p className="text-[11px] text-zinc-500 font-bold uppercase tracking-[0.05em] truncate">
                {project.college}
              </p>
            </div>
            
            {/* Professional Vote Pill */}
            <div className="flex items-center justify-center bg-zinc-100 hover:bg-zinc-200 transition-colors px-3 py-1.5 rounded-full border border-zinc-200/80 shadow-sm flex-shrink-0">
              <span className="text-[11px] font-bold text-zinc-700 uppercase tracking-widest">
                {project.voteCount || 0} Votes
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};


function VotingPageContent() {
  const router = useRouter();
  const { checkProfileAndRedirect } = useProfileCheck();
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votingOpen, setVotingOpen] = useState(false);
  const [userVotedProjectIds, setUserVotedProjectIds] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [confirmingVote, setConfirmingVote] = useState(false);
  const [voting, setVoting] = useState(false);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState(null);

  // Countdown State
  const [timeLeft, setTimeLeft] = useState({
    days: "00", hours: "00", minutes: "00", seconds: "00"
  });
  const [isVotingClosedState, setIsVotingClosedState] = useState(false);

  // View States
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [modalImageLoading, setModalImageLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    const targetDate = new Date("2026-03-18T23:59:59+05:30");
    const formatTimeUnit = (value) => String(value).padStart(2, "0");

    const calculateTimeLeft = () => {
      const total = targetDate.getTime() - new Date().getTime();
      if (total <= 0) {
        setIsVotingClosedState(true);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }
      setTimeLeft({
        days: formatTimeUnit(Math.floor(total / (1000 * 60 * 60 * 24))),
        hours: formatTimeUnit(Math.floor((total / (1000 * 60 * 60)) % 24)),
        minutes: formatTimeUnit(Math.floor((total / 1000 / 60) % 60)),
        seconds: formatTimeUnit(Math.floor((total / 1000) % 60)),
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!loading && projects.length > 0) {
      const projectIdFromUrl = searchParams.get("projectId");
      if (projectIdFromUrl && !selectedProject) {
        // Find by _id OR uniqueId
        const projectToOpen = projects.find((p) => p._id === projectIdFromUrl || p.uniqueId === projectIdFromUrl);
        if (projectToOpen) {
          openModal(projectToOpen, false);
        }
      } else if (!projectIdFromUrl && selectedProject) {
        setSelectedProject(null);
      }
    }
  }, [loading, projects, searchParams]);

  useEffect(() => {
    if (selectedProject || isFullScreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject, isFullScreen]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      
      // Fetch settings first
      const settings = await fetchSystemSettings();
      setVotingOpen(settings.votingOpen);

      // We still fetch projects to avoid breaking anything or if we want to show them in background?
      // For now, let's fetch them.
      const data = await fetchVotingProjects();
      setProjects(data.projects);
      if (data.userVotedProjectIds) {
        setUserVotedProjectIds(data.userVotedProjectIds);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };


  const openModal = (project, updateUrl = true) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setConfirmingVote(false);
    setIsFullScreen(false);
    setShareModalOpen(false);
    setIsDescriptionExpanded(false);
    setModalImageLoading(true);
    setTurnstileToken(null);
    if (updateUrl) {
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set("projectId", project.uniqueId || project._id);
      router.push(`?${newParams.toString()}`, { scroll: false });
    }
  };

  const closeModal = () => {
    setSelectedProject(null);
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete("projectId");
    router.replace(`?${newParams.toString()}`, { scroll: false });
  };

  const handleVoteClick = () => {
    if (isVotingClosedState) {
      toast.error("Voting has officially closed.");
      return;
    }
    
    const token =
      localStorage.getItem("jwtToken") || sessionStorage.getItem("jwtToken");
    if (!token) {
      toast.error("Login required to vote.");
      router.push("/auth/login");
      return;
    }
    
    // --- PROFILE CHECK ---
    if (!checkProfileAndRedirect("vote")) return;
    // ---------------------

    if (userVotedProjectIds.includes(selectedProject._id)) {
      toast.error("Vote already recorded for this project.");
      return;
    }
    setConfirmingVote(true);
  };

  const handleConfirmVote = async () => {
    if (!selectedProject || !turnstileToken) {
        if (!turnstileToken) toast.error("Please complete the human verification.");
        return;
    }
    try {
      setVoting(true);
      await castVote(selectedProject._id, turnstileToken);
      toast.success("Vote confirmed!");
      setUserVotedProjectIds((prev) => [...prev, selectedProject._id]);
      setProjects((prev) =>
        prev.map((p) =>
          p._id === selectedProject._id
            ? { ...p, voteCount: (p.voteCount || 0) + 1 }
            : p,
        ),
      );
      setConfirmingVote(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not cast vote.");
    } finally {
      setVoting(false);
    }
  };

  const nextImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (selectedProject?.images?.length) {
      setCurrentImageIndex(
        (prev) => (prev + 1) % selectedProject.images.length,
      );
      setModalImageLoading(true);
    }
  };

  const prevImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (selectedProject?.images?.length) {
      setCurrentImageIndex(
        (prev) =>
          (prev - 1 + selectedProject.images.length) %
          selectedProject.images.length,
      );
      setModalImageLoading(true);
    }
  };

  const filteredProjects = projects
    .filter((p) => {
      const searchTerm = filter.toLowerCase();
      const studentsStr = Array.isArray(p.students) ? p.students.join(", ") : (p.students || "");
      return (
        p.title?.toLowerCase().includes(searchTerm) ||
        p.college?.toLowerCase().includes(searchTerm) ||
        studentsStr.toLowerCase().includes(searchTerm) ||
        p.uniqueId?.toLowerCase().includes(searchTerm)
      );
    })
    .sort((a, b) => {
      if (sortBy === "az") {
        return (a.title || "").localeCompare(b.title || "");
      } else if (sortBy === "za") {
        return (b.title || "").localeCompare(a.title || "");
      } else if (sortBy === "votes_high") {
        return (b.voteCount || 0) - (a.voteCount || 0);
      } else if (sortBy === "votes_low") {
        return (a.voteCount || 0) - (b.voteCount || 0);
      }
      return (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
    });

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-white text-zinc-900 animate-pulse">
        <Loader2 className="w-10 h-10 animate-spin mb-4 text-blue-600" />
        <span className="text-sm font-bold uppercase tracking-widest text-zinc-400">
          Loading Gallery...
        </span>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="fixed bottom-4 right-4 z-[100] scale-75 origin-bottom-right pointer-events-auto">
        <Turnstile
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
          options={{ theme: 'auto', size: 'invisible' }}
          onSuccess={(token) => console.log('Turnstile verified on page load')}
        />
      </div>
      {/* Global Share Modal (Root Level for Z-Index Safety) */}
      <AnimatePresence>
        {shareModalOpen && selectedProject && (
          <ShareModal
            project={selectedProject}
            isOpen={shareModalOpen}
            onClose={() => setShareModalOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ═══════════ CLEAN PROFESSIONAL HERO SECTION ═══════════ */}
      <div className="bg-zinc-950 pt-24 pb-12 md:pt-28 md:pb-16 border-b border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          
          {/* Status Badge */}
          <div className="mb-6 inline-flex">
            {votingOpen ? (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-widest">
                  Voting is Live
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-widest">
                  Voting starts March 8
                </span>
              </div>
            )}
          </div>

          {/* Heading */}
          <h1 className="text-[6.5vw] sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mb-5 whitespace-nowrap">
            Student Project Awards 2025
          </h1>
          
          <p className="text-zinc-400 text-sm md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore, evaluate, and support the next generation of architectural brilliance. Your vote decides the prestigious Public Choice Award.
          </p>

          {/* VERY GOOD DESIGN COUNTDOWN TIMER */}
          {!isVotingClosedState ? (
            <div className="mb-12 w-full max-w-2xl mx-auto backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden group">
               {/* Elegant Glow Effect */}
               <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-pink-500/10 to-red-500/10 opacity-50"></div>
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>
               
               <h3 className="text-red-400 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-4 sm:mb-6 flex items-center gap-2">
                 <span className="relative flex h-2.5 w-2.5">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                 </span>
                 Voting Closes In
               </h3>
               
               <div className="flex items-center justify-center gap-4 sm:gap-8 w-full">
                 {[
                   { value: timeLeft.days, label: "Days" },
                   { value: timeLeft.hours, label: "Hours" },
                   { value: timeLeft.minutes, label: "Minutes" },
                   { value: timeLeft.seconds, label: "Seconds", highlight: true },
                 ].map((unit, i) => (
                    <div key={unit.label} className="flex items-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className={`text-3xl sm:text-5xl md:text-6xl font-black tabular-nums tracking-tighter ${unit.highlight ? 'text-white' : 'text-zinc-100'} drop-shadow-lg`}>
                          {unit.value}
                        </div>
                        <span className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest mt-1 sm:mt-2 ${unit.highlight ? 'text-red-400' : 'text-zinc-500'}`}>
                          {unit.label}
                        </span>
                      </div>
                      {i !== 3 && (
                        <div className="text-3xl sm:text-5xl font-light text-zinc-700 mx-2 sm:mx-4 -mt-4">:</div>
                      )}
                    </div>
                 ))}
               </div>
               <p className="text-zinc-400 text-xs sm:text-sm mt-6 font-medium tracking-wide">
                 Deadline: March 18, 2026, 11:59 PM IST
               </p>
            </div>
          ) : (
            <div className="mb-12 w-full max-w-lg mx-auto bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col items-center">
               <h3 className="text-zinc-100 text-lg font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                 <X className="w-5 h-5 text-red-500" /> Voting Concluded
               </h3>
               <p className="text-zinc-400 text-sm text-center">
                 The public voting phase has officially closed. Stay tuned for the results!
               </p>
            </div>
          )}

          {/* Professional Search Bar & Sorting */}
          <div className="w-full max-w-3xl mx-auto relative group z-30 flex flex-col sm:flex-row gap-2 sm:gap-3">
            <div className="relative flex-1 flex items-center bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 rounded-xl p-1 shadow-sm focus-within:border-zinc-600 focus-within:bg-zinc-900 transition-colors">
              <div className="pl-4 pr-3">
                <Search className="w-5 h-5 text-zinc-500" />
              </div>
              <input
                type="text"
                placeholder="Search competitors by ID, name, college, or team members..."
                className="w-full bg-transparent py-3 text-zinc-100 placeholder:text-zinc-500 text-sm md:text-base focus:outline-none"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
              {filter && (
                <button onClick={() => setFilter("")} className="p-3 text-zinc-500 hover:text-white transition-colors mr-1 rounded-lg">
                   <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <div className="w-[140px] sm:w-48 shrink-0 self-end sm:self-auto">
               <Select value={sortBy} onValueChange={setSortBy}>
                 <SelectTrigger className="w-full h-9 sm:h-full sm:min-h-[52px] bg-zinc-900/40 sm:bg-zinc-900/50 border-zinc-800/50 sm:border-zinc-800 text-zinc-400 sm:text-zinc-100 hover:border-zinc-700 focus:ring-1 focus:ring-zinc-600 rounded-lg sm:rounded-xl text-xs sm:text-sm">
                   <SelectValue placeholder="Sort order" />
                 </SelectTrigger>
                 <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-100 rounded-xl shadow-xl z-[100]">
                   <SelectItem value="default" className="focus:bg-zinc-800 cursor-pointer">Relevance</SelectItem>
                   <SelectItem value="az" className="focus:bg-zinc-800 cursor-pointer">Alphabetical (A-Z)</SelectItem>
                   <SelectItem value="za" className="focus:bg-zinc-800 cursor-pointer">Alphabetical (Z-A)</SelectItem>
                   <SelectItem value="votes_high" className="focus:bg-zinc-800 cursor-pointer">Highest Votes</SelectItem>
                   <SelectItem value="votes_low" className="focus:bg-zinc-800 cursor-pointer">Lowest Votes</SelectItem>
                 </SelectContent>
               </Select>
            </div>
          </div>
          
          <div className="mt-4 text-xs font-medium text-zinc-500 text-center w-full max-w-3xl mx-auto">
             Showing <span className="text-zinc-300 font-bold">{filteredProjects.length}</span> selected projects.
          </div>

        </div>
      </div>

      {/* ═══════════ GALLERY ═══════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Results info row */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">
            {filter ? `${filteredProjects.length} result${filteredProjects.length !== 1 ? 's' : ''} for "${filter}"` : `All Projects (${filteredProjects.length})`}
          </p>
        </div>

        {/* Grid */}
        <div className="min-h-[50vh]">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-32 flex flex-col items-center opacity-50">
              <Search className="w-12 h-12 text-zinc-300 stroke-1 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900">No projects found</h3>
              <p className="text-zinc-500">Try adjusting your search terms</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 pb-24 items-start">
              {filteredProjects.map((project) => (
                <div key={project._id}>
                  <ProjectCard
                    project={project}
                    onClick={openModal}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>


      {/* --- PRO Modal --- */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-6"
            onClick={closeModal}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{
                duration: 0.4,
                type: "spring",
                bounce: 0,
                damping: 25,
              }}
              className="bg-[#09090b] w-full h-full md:max-w-7xl md:h-[85vh] md:rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/10 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button - Responsive Positioning */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-[70] p-2 bg-black/50 text-white rounded-full hover:bg-white hover:text-black transition-all border border-white/10 backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>

              {/* LEFT: Cinematic Visuals 
                  Mobile: h-[35%] - Leaves room for content
                  Desktop: w-[65%] h-full
              */}
              <div className="w-full h-[35%] md:w-[65%] md:h-full bg-black relative flex items-center justify-center group select-none flex-shrink-0">
                {/* Visuals */}
                <div className="relative z-10 w-full h-full flex items-center justify-center bg-black/20">
                  {selectedProject.images &&
                  selectedProject.images.length > 0 ? (
                    <motion.div
                      key={currentImageIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full relative overflow-hidden"
                      onClick={() => setIsFullScreen(true)}
                    >
                      {/* Mid Quality Image (shows directly) */}
                      <Image
                        src={selectedProject.images[currentImageIndex]}
                        alt="Project View"
                        fill
                        sizes="(max-width: 1024px) 100vw, 65vw"
                        quality={45} // Mid quality for fast load
                        priority={true}
                        onLoad={() => setModalImageLoading(false)}
                        className={`object-contain cursor-zoom-in relative z-10 transition-opacity duration-300 ${modalImageLoading ? 'opacity-0' : 'opacity-100'}`}
                      />
                      
                      {/* Loading Spinner for Mid-Quality Image */}
                      {modalImageLoading && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-0 bg-[#09090b]/80 backdrop-blur-[2px]">
                          <div className="relative flex flex-col items-center">
                            <div className="relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 mb-6">
                              <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
                              <div className="absolute inset-0 rounded-full border-2 border-white/5 border-t-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] animate-spin" style={{ animationDuration: '1.5s' }}></div>
                              <div className="absolute inset-2 rounded-full border-2 border-white/5 border-b-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)] animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2s' }}></div>
                              <Loader2 className="w-6 h-6 md:w-8 md:h-8 text-blue-400 animate-spin" style={{ animationDuration: '3s' }} />
                            </div>
                            
                            <div className="flex flex-col items-center space-y-3">
                              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-pulse drop-shadow-sm">
                                Loading Image
                              </span>
                              <div className="flex gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-500/80 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <div className="text-zinc-500 flex flex-col items-center">
                      <School className="w-12 h-12 md:w-16 md:h-16 mb-4 opacity-50" />
                      <span className="text-[10px] md:text-xs uppercase tracking-widest font-medium">
                        No Visualization
                      </span>
                    </div>
                  )}
                </div>

                {/* Controls - Always Visible */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-30 pointer-events-none">
                  <div className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full border border-white/10 pointer-events-auto">
                    {currentImageIndex + 1} /{" "}
                    {selectedProject.images?.length || 1}
                  </div>

                  <div className="flex gap-2 pointer-events-auto items-center">
                    {selectedProject.images?.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="p-2 md:p-2.5 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/10 active:scale-90"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="p-2 md:p-2.5 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/10 active:scale-90"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    
                    <button
                      onClick={() => setIsFullScreen(true)}
                      className="px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-blue-600/80 text-white text-[10px] md:text-xs font-bold hover:bg-blue-600 transition-colors border border-blue-500/50 flex items-center gap-1.5 active:scale-90 mr-1"
                      title="View & Zoom Original"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">View Original</span>
                    </button>

                    <button
                      onClick={() => setIsFullScreen(true)}
                      className="p-2 md:p-2.5 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/10 active:scale-90"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT: Content Panel
                  Mobile: h-[65%] - Fills remaining space
                  Desktop: w-[35%] h-full
              */}
              <div className="w-full h-[65%] md:w-[35%] md:h-full flex flex-col bg-[#121214] border-t md:border-t-0 md:border-l border-white/5 relative z-20">
                {/* Header */}
                <div className="px-4 pt-4 md:px-6 md:pt-6 flex-shrink-0 bg-[#121214] z-10">
                  <div className="flex justify-between items-start mb-2 md:mb-3">
                    <div className="bg-blue-600/10 text-blue-400 text-[10px] font-bold px-2 py-1 rounded border border-blue-600/20 uppercase tracking-wider">
                      ID: {selectedProject.uniqueId || selectedProject._id.slice(-8)}
                    </div>
                  </div>

                  <h2 className="text-xl md:text-2xl font-bold text-white leading-tight mb-3 md:mb-4">
                    {selectedProject.title}
                  </h2>

                  {/* Tabs */}
                  {selectedProject.description && (
                    <div className="flex gap-6 border-b border-white/5 w-full">
                      <button
                        onClick={() => setIsDescriptionExpanded(false)}
                        className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wider pb-2 md:pb-3 border-b-2 transition-all ${!isDescriptionExpanded ? 'text-blue-400 border-blue-400' : 'text-zinc-500 border-transparent hover:text-zinc-300'}`}
                      >
                        Team Details
                      </button>
                      <button
                        onClick={() => setIsDescriptionExpanded(true)}
                        className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wider pb-2 md:pb-3 border-b-2 transition-all ${isDescriptionExpanded ? 'text-blue-400 border-blue-400' : 'text-zinc-500 border-transparent hover:text-zinc-300'}`}
                      >
                        Description
                      </button>
                    </div>
                  )}
                  {/* Fallback border if no description */}
                  {!selectedProject.description && <div className="border-b border-white/5 w-full mt-2" />}
                </div>

                {/* Content Area - Scrollable */}
                <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 md:py-5 hide-scrollbar flex flex-col">
                  {!isDescriptionExpanded ? (
                    /* ====== TEAM DETAILS VIEW ====== */
                    <div className="space-y-3 md:space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-zinc-800/80 flex items-center justify-center flex-shrink-0 border border-white/5 shadow-inner">
                          <School className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-0.5">
                            College
                          </p>
                          <p className="text-xs md:text-sm font-medium text-zinc-200">
                            {selectedProject.college}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-zinc-800/80 flex items-center justify-center flex-shrink-0 mt-0.5 border border-white/5 shadow-inner">
                          <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">
                            Team
                          </p>
                          <div className="space-y-0.5">
                            {selectedProject.students.map((student, idx) => (
                              <p key={idx} className="text-xs md:text-sm font-medium text-zinc-200 truncate">
                                {student}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>

                      {selectedProject.facultyMentor && (
                        <div className="flex items-center gap-3 pt-1">
                          <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-zinc-800/80 flex items-center justify-center flex-shrink-0 border border-white/5 shadow-inner">
                            <User className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-0.5">
                              Faculty Mentor
                            </p>
                            <p className="text-xs md:text-sm font-medium text-zinc-200 truncate">
                              {selectedProject.facultyMentor}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* ====== FULL DESCRIPTION VIEW ====== */
                    <div className="prose prose-invert prose-sm max-w-none pb-4">
                      <p className="whitespace-pre-wrap text-zinc-300/90 leading-relaxed text-xs md:text-sm font-medium">
                        {selectedProject.description || "No description provided."}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Action Area */}
                <div className="p-4 md:p-5 bg-[#0f0f11] border-t border-white/5 flex-shrink-0 z-40 relative pb-6 md:pb-5">
                  {!confirmingVote ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-zinc-500 text-[10px] md:text-xs font-medium uppercase tracking-wider">
                            Total Votes
                          </span>
                          <p className="text-2xl md:text-3xl font-black text-white leading-none mt-1">
                            {selectedProject.voteCount || 0}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => setShareModalOpen(true)}
                          size="sm"
                          className="border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white text-xs"
                        >
                          <Share2 className="w-3.5 h-3.5 mr-2" /> Share
                        </Button>
                      </div>

                      {/* Voting open: normal vote button; Voting closed: locked state */}
                      {votingOpen ? (
                        <Button
                          onClick={handleVoteClick}
                          disabled={userVotedProjectIds.includes(selectedProject._id)}
                          className={`
                            w-full h-12 md:h-14 text-sm md:text-base font-bold rounded-xl transition-all
                            ${
                              userVotedProjectIds.includes(selectedProject._id)
                                ? "bg-green-600/10 text-green-500 hover:bg-green-600/10 cursor-not-allowed border border-green-600/20"
                                : "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_30px_-10px_rgba(37,99,235,0.5)]"
                            }
                          `}
                        >
                          {userVotedProjectIds.includes(selectedProject._id) ? (
                            <span className="flex items-center gap-2">
                              <Check className="w-5 h-5" /> Voted Successfully
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">
                              <ThumbsUp className="w-5 h-5" /> Cast Your Vote
                            </span>
                          )}
                        </Button>
                      ) : (
                        <div className="w-full rounded-xl border border-amber-800/30 bg-amber-950/40 px-4 py-3.5 flex items-center gap-3">
                          <span className="text-xl">🗓</span>
                          <div>
                            <p className="text-xs font-bold text-amber-300">Voting opens March 8th &bull; 12:00 AM IST</p>
                            <p className="text-[10px] text-amber-500 mt-0.5">Share this project on your stories now to gather support!</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-zinc-900 rounded-xl p-4 border border-zinc-800"
                    >
                      <h4 className="text-white font-bold mb-1 text-sm md:text-base">
                        Confirm Vote?
                      </h4>
                      <p className="text-zinc-500 text-xs mb-4">
                        You can only vote once per project.
                      </p>
                      
                      <div className="mb-4 flex justify-center">
                        <Turnstile
                          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                          onSuccess={(token) => setTurnstileToken(token)}
                          onError={() => toast.error("Verification failed. Please try again.")}
                          onExpire={() => setTurnstileToken(null)}
                          options={{
                            theme: 'dark',
                          }}
                        />
                      </div>

                      <div className="flex gap-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setConfirmingVote(false);
                            setTurnstileToken(null);
                          }}
                          className="flex-1 text-zinc-400 hover:text-white hover:bg-zinc-800"
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleConfirmVote}
                          disabled={voting || !turnstileToken}
                          className="flex-1 bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {voting ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            "Yes, Vote"
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Ultra Fullscreen Viewer / Lightbox --- */}
      {selectedProject && (
        <Lightbox
          open={isFullScreen}
          close={() => setIsFullScreen(false)}
          index={currentImageIndex}
          slides={selectedProject.images.map((img) => ({ src: img }))}
          plugins={[Zoom]}
          carousel={{
            finite: true,
          }}
          controller={{
            closeOnBackdropClick: true,
          }}
          zoom={{
            maxZoomPixelRatio: 5,
            zoomInMultiplier: 2,
            doubleTapDelay: 300,
            doubleClickDelay: 300,
            keyboardMoveDistance: 50,
            wheelZoomDistanceFactor: 100,
            pinchZoomDistanceFactor: 100,
            scrollToZoom: true,
          }}
          on={{
            view: ({ index }) => setCurrentImageIndex(index),
          }}
          render={{
            buttonPrev: selectedProject.images.length <= 1 ? () => null : undefined,
            buttonNext: selectedProject.images.length <= 1 ? () => null : undefined,
          }}
        />
      )}
    </div>
  );
}

export default function VotingPage() {
  return (
    <Suspense 
      fallback={
        <div className="h-screen w-full flex flex-col items-center justify-center bg-white text-zinc-900 animate-pulse">
          <Loader2 className="w-10 h-10 animate-spin mb-4 text-blue-600" />
          <span className="text-sm font-bold uppercase tracking-widest text-zinc-400">
            Loading Gallery...
          </span>
        </div>
      }
    >
      <VotingPageContent />
    </Suspense>
  );
}
