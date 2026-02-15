// src/app/voting/page.jsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { fetchVotingProjects, castVote, fetchSystemSettings } from "@/hooks/api";
import { AnimatePresence, motion } from "framer-motion";
import { useProfileCheck } from "@/hooks/useProfileCheck";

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(project)}
      className="group cursor-pointer flex flex-col h-full"
    >
      {/* Image Container - Aspect ratio tuned for consistency */}
      <div className="relative aspect-[4/3] bg-zinc-100 rounded-2xl overflow-hidden mb-4 md:mb-5 border border-zinc-200/50 shadow-sm group-hover:shadow-xl transition-all duration-500">
        {project.images && project.images.length > 0 ? (
          <img
            src={project.images[0]}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-50 text-zinc-300">
            <School className="w-12 h-12 opacity-50" />
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Vote Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-zinc-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm z-10 flex items-center gap-1">
          <ThumbsUp className="w-3 h-3" />
          {project.voteCount || 0}
        </div>
      </div>

      {/* Info */}
      <div className="px-1 flex-1 flex flex-col">
        <h3 className="text-base md:text-lg font-bold text-zinc-900 leading-snug mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-xs md:text-sm text-zinc-500 font-medium truncate mb-4">
          {project.college}
        </p>

        <div className="mt-auto pt-4 border-t border-dashed border-zinc-100 flex justify-between items-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 md:transform md:translate-y-2 md:group-hover:translate-y-0">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
            View Project
          </span>
          <ChevronRight className="w-4 h-4 text-blue-600" />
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
  const [shareModalOpen, setShareModalOpen] = useState(false);

  // View States
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    loadProjects();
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

  if (!loading && !votingOpen) {
      return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white p-6 text-center space-y-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 via-zinc-950 to-zinc-950" />
            
            <div className="relative z-10 space-y-6 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    Student Project Awards
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                    Voting Starts Soon
                </h1>
                
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm">
                    <p className="text-zinc-400 text-lg mb-2">Mark your calendars</p>
                    <p className="text-3xl md:text-4xl font-mono font-bold text-white">
                        8th March • 12 AM IST
                    </p>
                </div>

                <p className="text-zinc-500 max-w-md mx-auto">
                    Get ready to support your favorite architectural projects. The voting lines will open shortly.
                </p>
            </div>
        </div>
      );
  }

  const openModal = (project, updateUrl = true) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setConfirmingVote(false);
    setIsFullScreen(false);
    setShareModalOpen(false);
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
    if (!selectedProject) return;
    try {
      setVoting(true);
      await castVote(selectedProject._id);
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
    }
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(filter.toLowerCase()) ||
      p.college.toLowerCase().includes(filter.toLowerCase()),
  );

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32 md:pt-40">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div className="space-y-4 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                Voting Live
              </span>
            </div>

            {/* Responsive Typography */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-zinc-900 leading-tight whitespace-nowrap overflow-hidden text-ellipsis">
              Student Project Awards <span className="text-blue-600">2025</span>
            </h1>
            <p className="text-base md:text-xl text-zinc-500 font-medium">
              Public Choice Award. Explore the gallery of student innovation.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-auto min-w-[100%] md:min-w-[320px]">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 group-focus-within:text-blue-600 transition-colors" />
              <input
                type="text"
                placeholder="Search projects..."
                className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-4 focus:ring-blue-50 focus:bg-white focus:border-blue-600 transition-all outline-none text-zinc-900 font-medium placeholder:text-zinc-400 text-sm md:text-base"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* --- Grid Layout (Responsive Columns) --- */}
        <div className="min-h-[50vh]">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-32 flex flex-col items-center opacity-50">
              <Search className="w-12 h-12 text-zinc-300 stroke-1 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900">
                No projects found
              </h3>
              <p className="text-zinc-500">Try adjusting your search terms</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10 pb-24">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onClick={openModal}
                />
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
                    <motion.img
                      key={currentImageIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      src={selectedProject.images[currentImageIndex]}
                      alt="Project View"
                      className="w-full h-full object-contain cursor-zoom-in bg-black"
                      onClick={() => setIsFullScreen(true)}
                    />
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

                  <div className="flex gap-2 pointer-events-auto">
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
                <div className="p-5 md:p-8 flex-shrink-0 border-b border-white/5">
                  <div className="flex justify-between items-start mb-3 md:mb-4">
                    <div className="bg-blue-600/10 text-blue-400 text-[10px] font-bold px-2 py-1 rounded border border-blue-600/20 uppercase tracking-wider">
                      ID: {selectedProject._id.slice(-4)}
                    </div>
                  </div>

                  <h2 className="text-xl md:text-3xl font-bold text-white leading-tight mb-3 md:mb-4">
                    {selectedProject.title}
                  </h2>

                  <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                        <School className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
                          College
                        </p>
                        <p className="text-xs md:text-sm font-medium text-zinc-300 truncate">
                          {selectedProject.college}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                        <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
                          Team
                        </p>
                        <p className="text-xs md:text-sm font-medium text-zinc-300 truncate">
                          {selectedProject.students.join(", ")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description - Scrollable */}
                <div className="flex-1 overflow-y-auto px-5 md:px-8 py-4 md:py-6 hide-scrollbar">
                  <div className="prose prose-invert prose-sm max-w-none">
                    <p className="whitespace-pre-wrap text-zinc-400 leading-relaxed text-xs md:text-sm">
                      {selectedProject.description ||
                        "No description provided."}
                    </p>
                  </div>
                </div>

                {/* Footer Action Area */}
                <div className="p-5 md:p-6 bg-[#0f0f11] border-t border-white/5 flex-shrink-0 z-40 relative pb-8 md:pb-6">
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

                      <Button
                        onClick={handleVoteClick}
                        disabled={userVotedProjectIds.includes(
                          selectedProject._id,
                        )}
                        className={`
                                w-full h-12 md:h-14 text-sm md:text-base font-bold rounded-xl transition-all
                                ${
                                  userVotedProjectIds.includes(
                                    selectedProject._id,
                                  )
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
                      <div className="flex gap-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setConfirmingVote(false)}
                          className="flex-1 text-zinc-400 hover:text-white hover:bg-zinc-800"
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleConfirmVote}
                          disabled={voting}
                          className="flex-1 bg-blue-600 hover:bg-blue-500 text-white"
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

      {/* --- Ultra Fullscreen Viewer (Z-Index 9999) --- */}
      <AnimatePresence>
        {isFullScreen && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
          >
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 p-4 md:p-6 z-50 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
              <span className="text-white/70 font-medium text-xs md:text-sm">
                {currentImageIndex + 1} / {selectedProject.images.length}
              </span>
              <button
                onClick={() => setIsFullScreen(false)}
                className="p-2 md:p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <Minimize2 className="w-5 h-5 md:w-6 md:h-6" />
              </button>
            </div>

            {/* Main Image */}
            <div className="w-full h-full p-2 md:p-4 flex items-center justify-center">
              <img
                src={selectedProject.images[currentImageIndex]}
                alt="Fullscreen"
                className="max-w-full max-h-full object-contain select-none"
              />
            </div>

            {/* Nav Buttons (Large & Visible) */}
            {selectedProject.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 p-3 md:p-4 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all outline-none"
                >
                  <ChevronLeft className="w-8 h-8 md:w-16 md:h-16" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 p-3 md:p-4 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all outline-none"
                >
                  <ChevronRight className="w-8 h-8 md:w-16 md:h-16" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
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
