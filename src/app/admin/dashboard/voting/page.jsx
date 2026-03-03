"use client";

import React, { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
  Edit,
  Download,
  Search,
  TrendingUp,
  TrendingDown,
  Vote as VoteIcon,
  Hash,
  Eye,
  ImageIcon,
  GripVertical,
} from "lucide-react";
import * as XLSX from "xlsx";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  fetchVotingProjects,
  fetchAllVotes,
  createVotingProject,
  updateVotingProject,
  deleteVotingProject,
  uploadBlogImage,
  fetchVotingStats,
  addManualVotes,
} from "@/hooks/api";

const AdminVotingPage = () => {
  const [projects, setProjects] = useState([]);
  const [votes, setVotes] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isManualVoteModalOpen, setIsManualVoteModalOpen] = useState(false);
  const [viewingVotersProject, setViewingVotersProject] = useState(null); // Project ID for View Voters Modal
  const [submitting, setSubmitting] = useState(false);

  // Filter State
  const [projectFilter, setProjectFilter] = useState("");
  const [voteFilter, setVoteFilter] = useState("");

  // Inline order editing: map of projectId -> draft string
  const [orderDrafts, setOrderDrafts] = useState({});

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    college: "",
    students: "",
    facultyMentor: "",
    description: "",
    images: [],
    uniqueId: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [imageUploading, setImageUploading] = useState(false);

  // Manual Vote State
  const [manualVoteData, setManualVoteData] = useState({
    projectId: null,
    count: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [projectsRes, votesRes, statsRes] = await Promise.all([
        fetchVotingProjects(),
        fetchAllVotes(),
        fetchVotingStats(),
      ]);

      setProjects(projectsRes.projects || []);
      setVotes(votesRes.votes || []);
      setStats(statsRes);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to fetch voting data");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setImageUploading(true);
    const uploadedUrls = [];

    try {
      // Upload each file sequentially
      for (const file of files) {
        const data = new FormData();
        data.append("image", file);
        // Using existing ImageKit hook
        const res = await uploadBlogImage(data);
        if (res?.url) {
          uploadedUrls.push(res.url);
        }
      }

      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));
      toast.success(`Successfully uploaded ${uploadedUrls.length} images!`);
    } catch (error) {
      console.error("Image upload failed:", error);
      toast.error("Failed to upload images");
    } finally {
      setImageUploading(false);
    }
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleOpenAdd = () => {
    setFormData({
      title: "",
      college: "",
      students: "",
      facultyMentor: "",
      description: "",
      images: [],
      uniqueId: "",
    });
    setEditingId(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setFormData({
      title: project.title,
      college: project.college,
      students: Array.isArray(project.students)
        ? project.students.join(", ")
        : project.students,
      facultyMentor: project.facultyMentor || "",
      description: project.description,
      images: project.images || [],
      uniqueId: project.uniqueId || "",
    });
    setEditingId(project._id);
    setIsEditModalOpen(true);
  };

  const handleOpenManualVote = (project) => {
    setManualVoteData({ projectId: project._id, count: "" });
    setIsManualVoteModalOpen(true);
  };

  // --- Actions ---

  const handleSubmitProject = async (e) => {
    e.preventDefault();
    if (
      !formData.title ||
      !formData.college ||
      !formData.students ||
      !formData.description
    ) {
      toast.error("All fields are required");
      return;
    }
    if (formData.images.length === 0) {
      toast.error("Please upload at least one image");
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        await updateVotingProject(editingId, formData);
        toast.success("Project updated successfully!");
        setIsEditModalOpen(false);
      } else {
        await createVotingProject(formData);
        toast.success("Project added successfully!");
        setIsAddModalOpen(false);
      }

      setFormData({
        title: "",
        college: "",
        students: "",
        facultyMentor: "",
        description: "",
        images: [],
        uniqueId: "",
      });
      setEditingId(null);
      fetchData();
    } catch (error) {
      console.error("Error saving project:", error);
      toast.error(error.response?.data?.message || "Failed to save project");
    } finally {
      setSubmitting(false);
    }
  };

  const handleManualVoteSubmit = async (e) => {
    e.preventDefault();
    if (!manualVoteData.count || isNaN(manualVoteData.count)) {
      toast.error("Please enter a valid number");
      return;
    }

    setSubmitting(true);
    try {
      await addManualVotes(manualVoteData.projectId, manualVoteData.count);
      toast.success(`Successfully added ${manualVoteData.count} votes!`);
      setIsManualVoteModalOpen(false);
      setManualVoteData({ projectId: null, count: "" });
      fetchData();
    } catch (error) {
      console.error("Error adding manual votes:", error);
      toast.error("Failed to add votes");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (id) => {
    if (
      !window.confirm(
        "Are you sure? This will also delete all votes for this project.",
      )
    )
      return;

    try {
      await deleteVotingProject(id);
      toast.success("Project deleted!");
      fetchData();
    } catch (error) {
      console.error("Error deleting project:", error);
      toast.error("Failed to delete project");
    }
  };

  const exportToExcel = () => {
    if (votes.length === 0) {
      toast.error("No votes to export");
      return;
    }

    const dataToExport = votes.map((vote) => ({
      Date: new Date(vote.createdAt).toLocaleString(),
      "Voter Name": vote.user
        ? `${vote.user.firstName} ${vote.user.lastName}`
        : "Unknown",
      "Voter Email": vote.user?.email || "N/A",
      "Project Title": vote.project?.title || "Deleted Project",
      College: vote.project?.college || "N/A",
    }));

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Votes");
    XLSX.writeFile(wb, "DiscoveryArch_Votes.xlsx");
    toast.success("Excel exported successfully!");
  };

  // --- Filter Data ---

  const filteredProjects = projects
    .filter(
      (p) =>
        p.title.toLowerCase().includes(projectFilter.toLowerCase()) ||
        p.college.toLowerCase().includes(projectFilter.toLowerCase()),
    )
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  // Save display order for a single project
  const handleSaveOrder = async (project, value) => {
    const num = parseInt(value, 10);
    if (isNaN(num)) return; // ignore invalid
    if (num === (project.displayOrder ?? 0)) return; // no change
    try {
      await updateVotingProject(project._id, { displayOrder: num });
      setProjects((prev) =>
        prev.map((p) => (p._id === project._id ? { ...p, displayOrder: num } : p))
      );
      toast.success(`Order updated to ${num}`);
    } catch (e) {
      toast.error("Failed to update order");
    }
  };

  const filteredVotes = votes.filter(
    (v) =>
      (v.user?.email || "").toLowerCase().includes(voteFilter.toLowerCase()) ||
      (v.project?.title || "").toLowerCase().includes(voteFilter.toLowerCase()),
  );

  // Get voters for specific project (Modal Data)
  const projectVoters = useMemo(() => {
    if (!viewingVotersProject) return [];
    return votes.filter((v) => v.project?._id === viewingVotersProject._id);
  }, [votes, viewingVotersProject]);

  // Prepare Chart Data
  const chartData = projects
    .sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0))
    .slice(0, 10)
    .map((p) => ({
      name: p.title.length > 15 ? p.title.substring(0, 15) + "..." : p.title,
      votes: p.voteCount || 0,
    }));

  if (loading)
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="animate-spin text-zinc-400 w-8 h-8" />
      </div>
    );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">
            Voting Management
          </h1>
          <p className="text-zinc-500 mt-1">
            Manage projects, add manual votes, and track analytics.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportToExcel}>
            <Download className="w-4 h-4 mr-2" /> Export Values
          </Button>
          <Button
            onClick={handleOpenAdd}
            className="bg-black text-white hover:bg-zinc-800 shadow-lg shadow-zinc-200"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Project
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <VoteIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Total Votes</p>
            <h3 className="text-2xl font-bold text-zinc-900">
              {stats?.totalVotes || 0}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-zinc-500">
              Most Voted Project
            </p>
            <h3
              className="text-lg font-bold text-zinc-900 truncate"
              title={stats?.mostVoted?.title}
            >
              {stats?.mostVoted?.title || "N/A"}
            </h3>
            <p className="text-xs text-zinc-500">
              {stats?.mostVoted?.voteCount || 0} votes
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-lg">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-zinc-500">
              Least Voted Project
            </p>
            <h3
              className="text-lg font-bold text-zinc-900 truncate"
              title={stats?.leastVoted?.title}
            >
              {stats?.leastVoted?.title || "N/A"}
            </h3>
            <p className="text-xs text-zinc-500">
              {stats?.leastVoted?.voteCount || 0} votes
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-zinc-100 p-1 rounded-lg">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md px-4 py-2"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="projects"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md px-4 py-2"
          >
            Projects ({projects.length})
          </TabsTrigger>
          <TabsTrigger
            value="votes"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md px-4 py-2"
          >
            Votes ({votes.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
            <h3 className="text-lg font-semibold text-zinc-900 mb-6">
              Top 10 Projects by Votes
            </h3>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E5E7EB"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#6B7280"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#6B7280"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      borderRadius: "8px",
                      border: "1px solid #E5E7EB",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                    cursor={{ fill: "#F3F4F6" }}
                  />
                  <Bar
                    dataKey="votes"
                    fill="#18181b"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="projects">
          <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
            <div className="p-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <Input
                  placeholder="Search by title or college..."
                  className="pl-9 bg-white"
                  value={projectFilter}
                  onChange={(e) => setProjectFilter(e.target.value)}
                />
              </div>
            </div>
            <Table>
              <TableHeader className="bg-zinc-50">
                <TableRow>
                  <TableHead className="w-[72px] py-4 text-center">Order</TableHead>
                  <TableHead className="w-[100px] py-4">Image</TableHead>
                  <TableHead className="py-4">Title</TableHead>
                  <TableHead className="py-4">College</TableHead>
                  <TableHead className="py-4">Students</TableHead>
                  <TableHead className="py-4 text-center">Votes</TableHead>
                  <TableHead className="py-4 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-12 text-zinc-500"
                    >
                      No projects found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredProjects.map((project) => (
                    <TableRow
                      key={project._id}
                      className="hover:bg-zinc-50/50 transition-colors"
                    >
                      {/* Inline order cell */}
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <GripVertical className="w-3.5 h-3.5 text-zinc-300" />
                          <input
                            type="number"
                            min="0"
                            value={orderDrafts[project._id] ?? (project.displayOrder ?? 0)}
                            onChange={(e) =>
                              setOrderDrafts((d) => ({ ...d, [project._id]: e.target.value }))
                            }
                            onBlur={(e) => handleSaveOrder(project, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") e.target.blur();
                            }}
                            className="w-12 text-center text-xs font-mono border border-zinc-200 rounded-md px-1 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900"
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="h-12 w-16 rounded-md overflow-hidden bg-zinc-100 border border-zinc-200">
                          {project.images?.[0] ? (
                            <img
                              src={project.images[0]}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-zinc-300">
                              <ImageIcon className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-zinc-900">
                        {project.title}
                      </TableCell>
                      <TableCell className="text-zinc-600">
                        {project.college}
                      </TableCell>
                      <TableCell className="text-zinc-600 max-w-[200px] truncate">
                        {Array.isArray(project.students)
                          ? project.students.join(", ")
                          : project.students}
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {project.voteCount}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-zinc-400 hover:text-blue-600 hover:bg-blue-50"
                            title="View Voters"
                            onClick={() => setViewingVotersProject(project)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-zinc-400 hover:text-green-600 hover:bg-green-50"
                            title="Add Votes"
                            onClick={() => handleOpenManualVote(project)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-zinc-400 hover:text-orange-600 hover:bg-orange-50"
                            title="Edit"
                            onClick={() => handleOpenEdit(project)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-zinc-400 hover:text-red-600 hover:bg-red-50"
                            title="Delete"
                            onClick={() => handleDeleteProject(project._id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="votes">
          <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
            <div className="p-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <Input
                  placeholder="Search by email or project..."
                  className="pl-9 bg-white"
                  value={voteFilter}
                  onChange={(e) => setVoteFilter(e.target.value)}
                />
              </div>
            </div>
            <Table>
              <TableHeader className="bg-zinc-50">
                <TableRow>
                  <TableHead className="py-4">Date</TableHead>
                  <TableHead className="py-4">Voter Name</TableHead>
                  <TableHead className="py-4">Voter Email</TableHead>
                  <TableHead className="py-4">Voted For Project</TableHead>
                  <TableHead className="py-4">College</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVotes.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center py-12 text-zinc-500"
                    >
                      No votes cast yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredVotes.map((vote) => (
                    <TableRow key={vote._id} className="hover:bg-zinc-50/50">
                      <TableCell className="text-zinc-500">
                        {new Date(vote.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="font-medium text-zinc-900">
                        {vote.user
                          ? `${vote.user.firstName} ${vote.user.lastName}`
                          : "Unknown"}
                      </TableCell>
                      <TableCell className="text-zinc-600">
                        {vote.user?.email || "N/A"}
                      </TableCell>
                      <TableCell className="text-zinc-900 font-medium">
                        {vote.project?.title || (
                          <span className="text-zinc-400 italic">
                            Deleted Project
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-zinc-600">
                        {vote.project?.college || "N/A"}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      {/* --- ADD / EDIT PROJECT MODAL --- */}
      <Dialog
        open={isAddModalOpen || isEditModalOpen}
        onOpenChange={(open) =>
          !open &&
          (isAddModalOpen
            ? setIsAddModalOpen(false)
            : setIsEditModalOpen(false))
        }
      >
        <DialogContent className="sm:max-w-5xl max-h-[90vh] flex flex-col p-0 bg-white rounded-2xl border border-zinc-200 shadow-2xl overflow-hidden">
          {/* Header - Fixed at top with a subtle background distinction */}
          <DialogHeader className="px-8 pt-8 pb-6 border-b border-zinc-100 bg-zinc-50/50 shrink-0">
            <div className="flex flex-col gap-1">
              <DialogTitle className="text-2xl font-bold tracking-tight text-zinc-900">
                {editingId ? "Edit Project" : "Add New Project"}
              </DialogTitle>
              <p className="text-zinc-500 text-sm font-medium tracking-wide">
                Fill in the details for the competition entry.
              </p>
            </div>
          </DialogHeader>

          {/* Scrollable Form Content */}
          <form
            onSubmit={handleSubmitProject}
            className="flex-1 overflow-y-auto p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
              {/* LEFT COLUMN: Inputs (Span 2) */}
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Project Title */}
                  <div className="space-y-2 group">
                    <Label className="text-zinc-700 font-semibold text-xs uppercase tracking-wider">
                      Project Title
                    </Label>
                    <Input
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="h-11 bg-zinc-50 border-zinc-200 focus:bg-white focus:ring-2 focus:ring-zinc-900 focus:border-transparent rounded-lg transition-all duration-200 font-medium placeholder:text-zinc-400"
                      placeholder="e.g. Modern Eco-Housing"
                      required
                    />
                  </div>

                  {/* College Name */}
                  <div className="space-y-2 group">
                    <Label className="text-zinc-700 font-semibold text-xs uppercase tracking-wider">
                      College Name
                    </Label>
                    <Input
                      value={formData.college}
                      onChange={(e) =>
                        setFormData({ ...formData, college: e.target.value })
                      }
                      className="h-11 bg-zinc-50 border-zinc-200 focus:bg-white focus:ring-2 focus:ring-zinc-900 focus:border-transparent rounded-lg transition-all duration-200 font-medium placeholder:text-zinc-400"
                      placeholder="e.g. SPA Delhi"
                      required
                    />
                  </div>

                  {/* Unique ID */}
                  <div className="space-y-2 group">
                    <Label className="text-zinc-700 font-semibold text-xs uppercase tracking-wider">
                      Unique ID{" "}
                      <span className="text-zinc-400 normal-case tracking-normal font-normal">
                        (Optional)
                      </span>
                    </Label>
                    <Input
                      value={formData.uniqueId}
                      onChange={(e) =>
                        setFormData({ ...formData, uniqueId: e.target.value })
                      }
                      className="h-11 bg-zinc-50 border-zinc-200 focus:bg-white focus:ring-2 focus:ring-zinc-900 focus:border-transparent rounded-lg transition-all duration-200 font-medium placeholder:text-zinc-400"
                      placeholder="e.g. team-alpha"
                    />
                  </div>

                  {/* Student Names */}
                  <div className="space-y-2 group">
                    <Label className="text-zinc-700 font-semibold text-xs uppercase tracking-wider">
                      Student Names
                    </Label>
                    <Input
                      value={formData.students}
                      onChange={(e) =>
                        setFormData({ ...formData, students: e.target.value })
                      }
                      placeholder="Comma separated names"
                      className="h-11 bg-zinc-50 border-zinc-200 focus:bg-white focus:ring-2 focus:ring-zinc-900 focus:border-transparent rounded-lg transition-all duration-200 font-medium placeholder:text-zinc-400"
                      required
                    />
                  </div>

                  {/* Faculty Mentor */}
                  <div className="space-y-2 group">
                    <Label className="text-zinc-700 font-semibold text-xs uppercase tracking-wider">
                      Faculty Mentor{" "}
                      <span className="text-zinc-400 normal-case tracking-normal font-normal">
                        (Optional)
                      </span>
                    </Label>
                    <Input
                      value={formData.facultyMentor}
                      onChange={(e) =>
                        setFormData({ ...formData, facultyMentor: e.target.value })
                      }
                      placeholder="e.g. Dr. Jane Doe"
                      className="h-11 bg-zinc-50 border-zinc-200 focus:bg-white focus:ring-2 focus:ring-zinc-900 focus:border-transparent rounded-lg transition-all duration-200 font-medium placeholder:text-zinc-400"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2 group">
                  <Label className="text-zinc-700 font-semibold text-xs uppercase tracking-wider">
                    Description
                  </Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={5}
                    className="bg-zinc-50 border-zinc-200 focus:bg-white focus:ring-2 focus:ring-zinc-900 focus:border-transparent resize-none rounded-lg transition-all duration-200 font-medium placeholder:text-zinc-400 leading-relaxed"
                    placeholder="Describe the core concept and details of the project..."
                    required
                  />
                </div>
              </div>

              {/* RIGHT COLUMN: Image Gallery (Span 1) */}
              <div className="lg:col-span-1 space-y-4">
                <div className="flex justify-between items-end">
                  <Label className="text-zinc-700 font-semibold text-xs uppercase tracking-wider">
                    Gallery
                  </Label>
                  <span className="text-[10px] font-bold text-zinc-500 bg-zinc-100 px-2 py-1 rounded-full border border-zinc-200">
                    {formData.images.length} FILES
                  </span>
                </div>

                {/* 2 Column Grid for the sidebar layout */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Upload Button */}
                  <div className="relative aspect-square rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-400 transition-all duration-200 group cursor-pointer overflow-hidden">
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 group-hover:text-zinc-900 transition-colors duration-200">
                      {imageUploading ? (
                        <Loader2 className="w-6 h-6 animate-spin text-zinc-800" />
                      ) : (
                        <>
                          <Upload className="w-6 h-6 mb-2" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">
                            Add Image
                          </span>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed z-20"
                      onChange={handleImageUpload}
                      disabled={imageUploading}
                    />
                  </div>

                  {/* Image Previews */}
                  {formData.images.map((url, i) => (
                    <div
                      key={i}
                      className="group relative aspect-square rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 shadow-sm"
                    >
                      <img
                        src={url}
                        alt="Preview"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                      />
                      <button
                        type="button"
                        className="absolute top-1.5 right-1.5 z-20 bg-white text-zinc-500 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        onClick={() => removeImage(i)}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </form>

          {/* Footer - Fixed at bottom */}
          <DialogFooter className="px-8 py-4 border-t border-zinc-100 flex items-center justify-end gap-3 shrink-0 bg-white">
            <Button
              variant="outline"
              type="button"
              className="text-zinc-700 hover:bg-zinc-50 border-zinc-200"
              onClick={() =>
                isAddModalOpen
                  ? setIsAddModalOpen(false)
                  : setIsEditModalOpen(false)
              }
            >
              Cancel
            </Button>
            <Button
              type="submit"
              onClick={handleSubmitProject}
              disabled={submitting || imageUploading}
              className="bg-zinc-900 text-white hover:bg-zinc-800 px-6"
            >
              {submitting && <Loader2 className="animate-spin mr-2 w-4 h-4" />}
              {editingId ? "Update Project" : "Create Project"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- ADD VOTES MODAL --- */}
      <Dialog
        open={isManualVoteModalOpen}
        onOpenChange={setIsManualVoteModalOpen}
      >
        <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-white rounded-2xl border border-zinc-100 shadow-2xl">
          <DialogHeader className="px-6 pt-6 pb-4 bg-zinc-50/50 border-b border-zinc-100">
            <DialogTitle className="text-xl font-bold text-zinc-900">
              Add Manual Votes
            </DialogTitle>
            <p className="text-zinc-500 text-sm mt-1">
              Add offline or manual votes to the total count.
            </p>
          </DialogHeader>
          <form onSubmit={handleManualVoteSubmit} className="p-6 space-y-4">
            <div className="space-y-2">
              <Label className="text-zinc-700 font-semibold text-sm">
                How many votes to add?
              </Label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <Input
                  type="number"
                  min="1"
                  value={manualVoteData.count}
                  onChange={(e) =>
                    setManualVoteData((prev) => ({
                      ...prev,
                      count: e.target.value,
                    }))
                  }
                  className="pl-9 bg-zinc-50 border-zinc-200 focus:ring-2 focus:ring-zinc-900 rounded-lg"
                  placeholder="e.g. 50"
                  required
                />
              </div>
            </div>
            <DialogFooter className="pt-2">
              <Button
                variant="outline"
                type="button"
                onClick={() => setIsManualVoteModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 text-white hover:bg-blue-700"
              >
                {submitting ? (
                  <Loader2 className="animate-spin mr-2 w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4 mr-2" />
                )}
                Add Votes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* --- VIEW VOTERS MODAL --- */}
      <Dialog
        open={!!viewingVotersProject}
        onOpenChange={(open) => !open && setViewingVotersProject(null)}
      >
        <DialogContent className="sm:max-w-xl p-0 overflow-hidden bg-white rounded-2xl border border-zinc-100 shadow-2xl">
          <DialogHeader className="px-6 pt-6 pb-4 bg-zinc-50/50 border-b border-zinc-100">
            <DialogTitle className="text-xl font-bold text-zinc-900">
              Voters List
            </DialogTitle>
            <p className="text-zinc-500 text-sm mt-1">
              Showing users who voted for{" "}
              <span className="font-semibold text-zinc-900">
                {viewingVotersProject?.title}
              </span>
            </p>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto">
            {projectVoters.length === 0 ? (
              <div className="p-12 text-center text-zinc-500 flex flex-col items-center">
                <VoteIcon className="w-12 h-12 text-zinc-200 mb-2" />
                <p>No votes yet.</p>
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-zinc-50 sticky top-0">
                  <TableRow>
                    <TableHead className="pl-6">Voter Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projectVoters.map((v) => (
                    <TableRow key={v._id}>
                      <TableCell className="pl-6 font-medium text-zinc-900">
                        {v.user
                          ? `${v.user.firstName} ${v.user.lastName}`
                          : "Unknown"}
                      </TableCell>
                      <TableCell className="text-zinc-500">
                        {v.user?.email || "N/A"}
                      </TableCell>
                      <TableCell className="text-zinc-400 text-xs">
                        {new Date(v.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
          <DialogFooter className="p-4 border-t border-zinc-100">
            <Button
              className="w-full sm:w-auto"
              onClick={() => setViewingVotersProject(null)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminVotingPage;
