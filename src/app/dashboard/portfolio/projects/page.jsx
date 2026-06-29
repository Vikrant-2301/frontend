"use client";

import React, { useState, useRef, useCallback } from "react";
import { usePortfolio } from "../layout";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import Image from "next/image";
import {
  Plus, Trash2, Pencil, ImageIcon, X, Upload, Loader2,
  ExternalLink, Tag, Calendar, Link as LinkIcon, MapPin,
  FileText, BookOpen, Download, Eye,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// Image upload helper
// ─────────────────────────────────────────────────────────────────────────────
async function uploadImage(file) {
  const headers = {};
  const token =
    localStorage.getItem("jwtToken") ||
    localStorage.getItem("token") ||
    sessionStorage.getItem("jwtToken") ||
    sessionStorage.getItem("token") || "";
  if (token) headers.Authorization = `Bearer ${token}`;

  const fd = new FormData();
  fd.append("file", file);
  const res  = await fetch("/api/portfolio/upload", { method:"POST", headers, body:fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Upload failed");
  return data.url;
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared input / label styles
// ─────────────────────────────────────────────────────────────────────────────
const inp  = "w-full px-4 py-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/10 transition-all bg-white";
const lbl  = "text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block";
const half = "grid grid-cols-2 gap-3";

// ─────────────────────────────────────────────────────────────────────────────
// IMAGE DROPZONE
// ─────────────────────────────────────────────────────────────────────────────
const ImageDropzone = ({ images, onAdd, onRemove, uploading }) => {
  const ref = useRef(null);
  return (
    <div className="space-y-3">
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {images.map((url, i) => (
            <div key={i} className="relative group w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-100 shadow-sm">
              <Image src={url} alt="" fill className="object-cover" />
              <button onClick={() => onRemove(i)}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl">
                <X className="w-5 h-5 text-white" />
              </button>
              {i === 0 && (
                <span className="absolute bottom-1 left-1 bg-violet-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md">Cover</span>
              )}
            </div>
          ))}
        </div>
      )}
      <div onDrop={e => { e.preventDefault(); Array.from(e.dataTransfer.files).forEach(onAdd); }}
        onDragOver={e => e.preventDefault()}
        onClick={() => !uploading && ref.current?.click()}
        className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center gap-2 cursor-pointer hover:border-violet-400 hover:bg-violet-50/20 transition-all">
        {uploading ? <Loader2 className="w-6 h-6 animate-spin text-violet-400" /> : (
          <>
            <Upload className="w-6 h-6 text-gray-400" />
            <p className="text-xs text-gray-600 font-semibold">Drop images or click to browse</p>
            <p className="text-[10px] text-gray-400">JPEG, PNG, WebP · max 8 MB each · first image becomes cover</p>
          </>
        )}
        <input ref={ref} type="file" accept="image/*" multiple className="hidden"
          onChange={e => Array.from(e.target.files).forEach(onAdd)} />
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// RESEARCH PAPER LINE — attach a PDF/Doc link to the project
// ─────────────────────────────────────────────────────────────────────────────
const ResearchPaperRow = ({ paper, onChange, onRemove }) => (
  <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 space-y-3">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
        <BookOpen className="w-3.5 h-3.5" /> Research / Document
      </div>
      <button onClick={onRemove} className="p-1 text-red-400 hover:text-red-600 transition-colors">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
    <div>
      <label className={lbl}>Paper / Report Title</label>
      <input value={paper.title} onChange={e => onChange("title", e.target.value)} className={inp} placeholder="e.g. Sustainable Design Analysis Report" />
    </div>
    <div className={half}>
      <div>
        <label className={lbl}>Authors</label>
        <input value={paper.authors} onChange={e => onChange("authors", e.target.value)} className={inp} placeholder="Your Name, Co-author" />
      </div>
      <div>
        <label className={lbl}>Year</label>
        <input value={paper.year} onChange={e => onChange("year", e.target.value)} className={inp} placeholder="2024" />
      </div>
    </div>
    <div>
      <label className={lbl}>Publication / Journal (optional)</label>
      <input value={paper.publication} onChange={e => onChange("publication", e.target.value)} className={inp} placeholder="e.g. Architectural Review, Conference Name" />
    </div>
    <div>
      <label className={lbl}>PDF / DOI URL (optional)</label>
      <input value={paper.url} onChange={e => onChange("url", e.target.value)} className={inp} placeholder="https://doi.org/… or https://drive.google.com/…" />
    </div>
    <div>
      <label className={lbl}>Abstract / Description (optional)</label>
      <textarea rows={2} value={paper.abstract} onChange={e => onChange("abstract", e.target.value)}
        className={`${inp} resize-none`} placeholder="Brief description of the research…" />
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// PROJECT FORM MODAL
// ─────────────────────────────────────────────────────────────────────────────
const EMPTY_PAPER = { title:"", authors:"", year:"", publication:"", url:"", abstract:"" };

const ProjectFormModal = ({ project, onClose, onSave }) => {
  const [form, setForm] = useState({
    title:        project?.title        || "",
    description:  project?.description  || "",
    category:     project?.category     || "",
    year:         project?.year         || "",
    location:     project?.location     || "",
    client:       project?.client       || "",
    area:         project?.area         || "",
    link:         project?.link         || "",
    images:       project?.images       || [],
    coverImage:   project?.coverImage   || "",
    researchPapers: project?.researchPapers || [],
    tags:         project?.tags         || [],
  });
  const [tagInput,  setTagInput]  = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving,    setSaving]    = useState(false);

  // ── Image upload ──────────────────────────────────────────────────────────
  const handleImageAdd = useCallback(async (file) => {
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm(f => ({ ...f, images:[...f.images, url], coverImage: f.coverImage || url }));
    } catch (err) { toast.error(err.message); }
    setUploading(false);
  }, []);

  const handleImageRemove = (i) =>
    setForm(f => {
      const imgs = f.images.filter((_,idx) => idx !== i);
      return { ...f, images:imgs, coverImage: f.coverImage===f.images[i] ? (imgs[0]||"") : f.coverImage };
    });

  // ── Tags ──────────────────────────────────────────────────────────────────
  const addTag    = () => { if (tagInput.trim()) { setForm(f => ({...f, tags:[...f.tags, tagInput.trim()]})); setTagInput(""); } };
  const removeTag = (i) => setForm(f => ({...f, tags: f.tags.filter((_,idx) => idx!==i)}));

  // ── Research papers ───────────────────────────────────────────────────────
  const addPaper    = () => setForm(f => ({...f, researchPapers:[...f.researchPapers, {...EMPTY_PAPER}]}));
  const removePaper = (i) => setForm(f => ({...f, researchPapers:f.researchPapers.filter((_,idx)=>idx!==i)}));
  const updatePaper = (i, key, val) =>
    setForm(f => ({...f, researchPapers:f.researchPapers.map((p,idx)=>idx===i?{...p,[key]:val}:p)}));

  const handleSave = async () => {
    if (!form.title.trim()) { toast.error("Title is required"); return; }
    setSaving(true);
    try { await onSave({ ...form, coverImage: form.coverImage || form.images[0] || "" }); onClose(); }
    catch {}
    setSaving(false);
  };

  const set = (key, val) => setForm(f => ({...f, [key]:val}));

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ opacity:0, scale:0.95, y:20 }} animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.95, y:20 }} onClick={e => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <div>
            <h3 className="font-black text-gray-900">{project ? "Edit Project" : "Add New Project"}</h3>
            <p className="text-xs text-gray-400 mt-0.5">Fill in as much as you like — everything except Title is optional</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">

          {/* ── BASIC INFO ─────────────────────────────────────────── */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider">Basic Information</h4>
            <div>
              <label className={lbl}>Project Title <span className="text-red-400">*</span></label>
              <input value={form.title} onChange={e => set("title",e.target.value)} className={inp} placeholder="e.g. Urban Residential Studio" />
            </div>
            <div>
              <label className={lbl}>Description</label>
              <textarea rows={3} value={form.description} onChange={e => set("description",e.target.value)}
                className={`${inp} resize-none`} placeholder="Describe the project — concept, approach, goals, what makes it unique…" />
            </div>
            <div className={half}>
              <div>
                <label className={lbl}>Category</label>
                <select value={form.category} onChange={e => set("category",e.target.value)} className={inp}>
                  <option value="">Select…</option>
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Institutional</option>
                  <option>Landscape</option>
                  <option>Urban Design</option>
                  <option>Interior</option>
                  <option>Mixed-Use</option>
                  <option>Industrial</option>
                  <option>Heritage / Restoration</option>
                  <option>Concept / Competition</option>
                  <option>Research</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className={lbl}>Year</label>
                <input value={form.year} onChange={e => set("year",e.target.value)} className={inp} placeholder="2024" />
              </div>
            </div>
            <div className={half}>
              <div>
                <label className={lbl}>Location</label>
                <input value={form.location} onChange={e => set("location",e.target.value)} className={inp} placeholder="City, Country" />
              </div>
              <div>
                <label className={lbl}>Client (optional)</label>
                <input value={form.client} onChange={e => set("client",e.target.value)} className={inp} placeholder="Client name" />
              </div>
            </div>
            <div className={half}>
              <div>
                <label className={lbl}>Area / Size</label>
                <input value={form.area} onChange={e => set("area",e.target.value)} className={inp} placeholder="e.g. 2,500 sq m" />
              </div>
              <div>
                <label className={lbl}>Project URL</label>
                <input value={form.link} onChange={e => set("link",e.target.value)} className={inp} placeholder="https://…" />
              </div>
            </div>
          </div>

          {/* ── IMAGES ─────────────────────────────────────────────── */}
          <div className="space-y-3 border-t border-gray-50 pt-5">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider">Project Images</h4>
            <ImageDropzone images={form.images} onAdd={handleImageAdd} onRemove={handleImageRemove} uploading={uploading} />
            {form.images.length > 1 && (
              <p className="text-xs text-gray-400">Click on a different image to set it as the cover photo.</p>
            )}
          </div>

          {/* ── TAGS ───────────────────────────────────────────────── */}
          <div className="space-y-3 border-t border-gray-50 pt-5">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider">Tags</h4>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {form.tags.map((tag, i) => (
                  <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-xl">
                    {tag}
                    <button onClick={() => removeTag(i)} className="text-white/50 hover:text-white"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <input value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => e.key==="Enter" && addTag()}
                className={inp} placeholder="Add a tag (press Enter)" />
              <button onClick={addTag} className="flex-shrink-0 flex items-center gap-1 px-4 py-3 border border-gray-200 hover:border-gray-400 rounded-xl text-sm font-semibold text-gray-700 transition-colors">
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>

          {/* ── RESEARCH PAPERS ────────────────────────────────────── */}
          <div className="space-y-3 border-t border-gray-50 pt-5">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider">Research Papers / Documents</h4>
                <p className="text-xs text-gray-400 mt-0.5">Attach academic papers, project reports, or studies related to this project</p>
              </div>
            </div>
            {form.researchPapers.map((paper, i) => (
              <ResearchPaperRow key={i} paper={paper}
                onChange={(key, val) => updatePaper(i, key, val)}
                onRemove={() => removePaper(i)} />
            ))}
            <button onClick={addPaper}
              className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-blue-200 rounded-xl text-sm font-bold text-blue-600 hover:border-blue-400 hover:bg-blue-50/30 transition-all">
              <BookOpen className="w-4 h-4" /> + Attach Research Paper / Document
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 flex-shrink-0 bg-gray-50/50">
          <button onClick={onClose} className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-white border border-gray-200 hover:border-gray-400 rounded-xl transition-colors">
            Cancel
          </button>
          <motion.button whileTap={{ scale:0.97 }} onClick={handleSave} disabled={saving||uploading}
            className="px-6 py-2.5 text-sm font-bold bg-violet-600 hover:bg-violet-700 text-white rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2 shadow-md shadow-violet-500/20">
            {(saving||uploading) && <Loader2 className="w-4 h-4 animate-spin" />}
            {project ? "Save Changes" : "Add Project"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PROJECT CARD
// ─────────────────────────────────────────────────────────────────────────────
const ProjectCard = ({ proj, onEdit, onDelete, index }) => (
  <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, scale:0.95 }}
    transition={{ delay:index*0.05 }}
    className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group">
    {/* Cover image */}
    <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
      {proj.coverImage ? (
        <Image src={proj.coverImage} alt={proj.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
      ) : (
        <div className="flex flex-col items-center justify-center h-full gap-2">
          <ImageIcon className="w-7 h-7 text-gray-300" />
          <p className="text-xs text-gray-400">No image yet</p>
        </div>
      )}
      {/* Badges */}
      <div className="absolute top-2 left-2 flex gap-1.5">
        {proj.category && (
          <span className="bg-black/60 backdrop-blur-sm text-white text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-wider">
            {proj.category}
          </span>
        )}
        {proj.researchPapers?.length > 0 && (
          <span className="bg-blue-600/80 backdrop-blur-sm text-white text-[10px] font-black px-2 py-0.5 rounded-lg flex items-center gap-1">
            <BookOpen className="w-2.5 h-2.5" /> {proj.researchPapers.length} paper{proj.researchPapers.length > 1 ? "s" : ""}
          </span>
        )}
      </div>
      {proj.images?.length > 1 && (
        <span className="absolute top-2 right-2 bg-white/90 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-lg">
          +{proj.images.length - 1} more
        </span>
      )}
    </div>

    <div className="p-4 flex-1 flex flex-col gap-1">
      <h4 className="font-black text-gray-900 text-sm truncate">{proj.title}</h4>
      {proj.description && <p className="text-xs text-gray-500 line-clamp-2 flex-1">{proj.description}</p>}
      <div className="flex items-center gap-2 mt-2 flex-wrap">
        {proj.year && <span className="text-[10px] text-gray-400 font-semibold">{proj.year}</span>}
        {proj.location && <span className="text-[10px] text-gray-400 flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" /> {proj.location}</span>}
        {proj.tags?.slice(0,2).map((t,i) => (
          <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-semibold">{t}</span>
        ))}
      </div>
    </div>

    <div className="px-4 pb-4 flex items-center gap-2">
      {proj.link && (
        <a href={proj.link} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-semibold">
          <ExternalLink className="w-3 h-3" /> View
        </a>
      )}
      <div className="ml-auto flex gap-1">
        <button onClick={() => onEdit(proj)} className="p-1.5 rounded-lg hover:bg-violet-50 text-gray-400 hover:text-violet-600 transition-colors">
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button onClick={() => onDelete(proj._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </motion.div>
);

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function ProjectsPage() {
  const { projects, fetchProjects, getAuthHeaders } = usePortfolio();
  const [modal,    setModal]    = useState(null);
  const [deleting, setDeleting] = useState(null);

  const getHeaders = (json = false) => {
    const base = getAuthHeaders ? getAuthHeaders() : {};
    return json ? { "Content-Type":"application/json", ...base } : base;
  };

  const handleAdd = async (formData) => {
    const res  = await fetch("/api/portfolio/projects", { method:"POST", headers:getHeaders(true), body:JSON.stringify(formData) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to add project");
    await fetchProjects();
    toast.success("Project added!");
  };

  const handleEdit = async (formData) => {
    const res  = await fetch(`/api/portfolio/projects/${modal._id}`, { method:"PATCH", headers:getHeaders(true), body:JSON.stringify(formData) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to update project");
    await fetchProjects();
    toast.success("Project updated!");
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    setDeleting(id);
    await fetch(`/api/portfolio/projects/${id}`, { method:"DELETE", headers:getHeaders() });
    await fetchProjects();
    toast.success("Project deleted");
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-black text-gray-900">Projects</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {projects.length} project{projects.length !== 1 ? "s" : ""} in your portfolio
          </p>
        </div>
        <motion.button whileTap={{ scale:0.97 }} onClick={() => setModal("add")}
          className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold rounded-xl transition-colors shadow-md shadow-violet-500/20">
          <Plus className="w-4 h-4" /> Add Project
        </motion.button>
      </div>

      {/* Grid */}
      {projects.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 py-20 flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center">
            <ImageIcon className="w-7 h-7 text-gray-300" />
          </div>
          <div className="text-center">
            <p className="text-base font-black text-gray-900">No projects yet</p>
            <p className="text-sm text-gray-500 mt-1">Add your best architectural work to showcase on your portfolio</p>
          </div>
          <button onClick={() => setModal("add")} className="mt-2 px-6 py-3 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors">
            Add First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {projects.map((proj, i) => (
              <ProjectCard key={proj._id} proj={proj} index={i}
                onEdit={p => setModal(p)} onDelete={handleDelete} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <ProjectFormModal
            project={modal === "add" ? null : modal}
            onClose={() => setModal(null)}
            onSave={modal === "add" ? handleAdd : handleEdit}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
