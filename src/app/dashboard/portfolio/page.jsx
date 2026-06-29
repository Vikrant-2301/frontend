// src/app/dashboard/portfolio/page.jsx
"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { usePortfolio } from "./layout";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors,
} from "@dnd-kit/core";
import {
  arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Globe, Check, ExternalLink, AlertCircle, Briefcase, GraduationCap, Code2, Layers,
  Phone, Loader2, Plus, Trash2, GripVertical, BookOpen, Award, AlignLeft,
  Cpu, Sparkles, Save, Settings, Palette, Search, Tag, ArrowRight,
  ChevronRight, ChevronLeft, Zap, Eye, EyeOff, LayoutGrid,
} from "lucide-react";
import Link from "next/link";
import SoftwarePicker from "@/components/portfolio/SoftwarePicker";

// ─────────────────────────────────────────────────────────────────────────────
// THEME DATA
// ─────────────────────────────────────────────────────────────────────────────
const THEMES = [
  {
    id: "minimal", name: "Minimal", desc: "Clean lines, generous whitespace",
    colors: ["#0F172A", "#F8FAFC", "#6366F1"],
    preview: "linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)",
    accent: "#6366F1",
  },
  {
    id: "brutalist", name: "Brutalist", desc: "High contrast, editorial, bold",
    colors: ["#000", "#00D4FF", "#FFD60A"],
    preview: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)",
    accent: "#00D4FF",
  },
  {
    id: "dark-studio", name: "Dark Studio", desc: "Dark mode, luxury, refined",
    colors: ["#080808", "#C9A84C", "#E8E4DC"],
    preview: "linear-gradient(135deg, #0D0D0D 0%, #1A1A1A 100%)",
    accent: "#C9A84C",
  },
];

const NAV_GROUPS = [
  {
    label: "Portfolio",
    items: [
      { id: "status",  label: "Status & URL",     icon: Globe },
      { id: "theme",   label: "Design Theme",     icon: Palette },
    ],
  },
  {
    label: "Profile Content",
    items: [
      { id: "bio",             label: "Biography",           icon: AlignLeft },
      { id: "services",        label: "Services",            icon: Sparkles },
      { id: "specializations", label: "Specializations",     icon: Tag },
      { id: "software",        label: "Software & Tools",    icon: Cpu },
      { id: "experience",      label: "Work Experience",     icon: Briefcase },
      { id: "education",       label: "Education",           icon: GraduationCap },
      { id: "skills",          label: "Skills",              icon: Code2 },
      { id: "certifications",  label: "Certifications",      icon: Award },
      { id: "research",        label: "Publications",        icon: BookOpen },
    ],
  },
  {
    label: "Settings",
    items: [
      { id: "sections", label: "Section Visibility", icon: Layers },
      { id: "contact",  label: "Contact",            icon: Phone },
      { id: "seo",      label: "SEO",                icon: Search },
    ],
  },
];

const SECTIONS_META = [
  { key: "hero",            showKey: null,                 label: "Hero Banner",             icon: LayoutGrid },
  { key: "about",           showKey: "showBio",            label: "Biography",               icon: AlignLeft },
  { key: "services",        showKey: "showServices",       label: "Services",                icon: Sparkles },
  { key: "specializations", showKey: "showSpecializations",label: "Specializations",         icon: Tag },
  { key: "skills",          showKey: "showSkills",         label: "Skills",                  icon: Code2 },
  { key: "software",        showKey: "showSoftware",       label: "Software & Languages",    icon: Cpu },
  { key: "experience",      showKey: "showExperience",     label: "Work Experience",         icon: Briefcase },
  { key: "education",       showKey: "showEducation",      label: "Education",               icon: GraduationCap },
  { key: "certifications",  showKey: "showCertifications", label: "Certifications",          icon: Award },
  { key: "research",        showKey: "showResearch",       label: "Publications",            icon: BookOpen },
  { key: "projects",        showKey: "showProjects",       label: "Projects",                icon: Layers },
  { key: "contact",         showKey: "showContact",        label: "Contact Section",         icon: Phone },
];

const DEFAULT_ORDER = ["hero","about","services","specializations","skills","software","experience","education","certifications","research","projects","contact"];

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const INPUT = [
  "w-full px-3.5 py-2.5 text-[13px] text-gray-900 placeholder:text-gray-400",
  "bg-white border border-gray-200 rounded-xl",
  "focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500",
  "transition-all duration-150",
].join(" ");

const TEXTAREA = INPUT + " resize-none leading-relaxed";

const LABEL = "text-[11px] font-semibold text-gray-500 uppercase tracking-[0.07em] block mb-1.5";

// ─────────────────────────────────────────────────────────────────────────────
// MICRO COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
function Toggle({ checked, onChange, size = "md" }) {
  const w = size === "sm" ? "w-8 h-[18px]" : "w-10 h-[22px]";
  const knob = size === "sm" ? "w-3 h-3 top-[3px] left-[3px]" : "w-4 h-4 top-[3px] left-[3px]";
  const travel = size === "sm" ? 14 : 16;
  return (
    <button type="button" onClick={() => onChange(!checked)}
      className={`relative ${w} rounded-full transition-colors duration-200 focus:outline-none flex-shrink-0 ${
        checked ? "bg-blue-500" : "bg-gray-200"
      }`}
    >
      <motion.div
        layout
        className={`absolute ${knob} bg-white rounded-full shadow-sm`}
        animate={{ x: checked ? travel : 0 }}
        transition={{ type: "spring", stiffness: 600, damping: 35 }}
      />
    </button>
  );
}

function Btn({ onClick, loading, icon: Icon, children, variant = "primary", size = "sm" }) {
  const base = "inline-flex items-center gap-1.5 font-semibold transition-all duration-150 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-1";
  const sizes = {
    xs: "text-[11px] px-3 py-1.5 rounded-lg",
    sm: "text-[12px] px-3.5 py-2 rounded-xl",
    md: "text-[13px] px-4 py-2.5 rounded-xl",
  };
  const variants = {
    primary: "bg-gray-900 text-white hover:bg-black focus:ring-gray-900/30 shadow-sm",
    secondary: "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm",
    ghost: "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
    danger: "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100",
    success: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm",
  };
  return (
    <button type="button" onClick={onClick} disabled={loading}
      className={`${base} ${sizes[size]} ${variants[variant]}`}>
      {loading
        ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
        : Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

function AddRowBtn({ onClick, label }) {
  return (
    <button type="button" onClick={onClick}
      className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-xl text-[12px] font-semibold text-gray-400 hover:border-blue-300 hover:text-blue-500 hover:bg-blue-50/50 transition-all duration-150">
      <Plus className="w-3.5 h-3.5" /> {label}
    </button>
  );
}

function SectionTitle({ title, desc }) {
  return (
    <div className="mb-6">
      <h2 className="text-[15px] font-bold text-gray-900 tracking-tight">{title}</h2>
      {desc && <p className="text-[12px] text-gray-500 mt-0.5 leading-relaxed">{desc}</p>}
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div className="space-y-1.5">
      {label && <label className={LABEL}>{label}</label>}
      {children}
      {hint && <p className="text-[11px] text-gray-400 leading-relaxed">{hint}</p>}
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

function CardSection({ children, className = "" }) {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>;
}

function Divider() {
  return <div className="border-t border-gray-100" />;
}

function ItemRow({ children, onDelete }) {
  return (
    <div className="relative group bg-gray-50/60 hover:bg-gray-50 border border-gray-200 rounded-2xl p-4 transition-colors duration-100">
      {children}
      {onDelete && (
        <button type="button" onClick={onDelete}
          className="absolute top-3.5 right-3.5 w-7 h-7 flex items-center justify-center rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all duration-150">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, label }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 border-2 border-dashed border-gray-200 rounded-2xl">
      <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
        <Icon className="w-5 h-5 text-gray-400" />
      </div>
      <p className="text-[12px] font-medium text-gray-400 text-center">{label}</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DRAG SORT ITEM
// ─────────────────────────────────────────────────────────────────────────────
function SortableSectionItem({ id, portfolio, onToggle }) {
  const meta = SECTIONS_META.find(s => s.key === id);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  if (!meta) return null;
  const isVisible = meta.showKey ? portfolio?.[meta.showKey] !== false : true;
  const Icon = meta.icon;
  return (
    <div ref={setNodeRef} style={style}
      className={`flex items-center gap-3 py-3 border-b border-gray-100 last:border-0 select-none ${
        isDragging ? "bg-blue-50 rounded-xl px-3 shadow-md border border-blue-200 opacity-90" : ""
      }`}>
      <button {...attributes} {...listeners}
        className="cursor-grab active:cursor-grabbing p-1 -ml-1 text-gray-300 hover:text-gray-500 transition-colors">
        <GripVertical className="w-3.5 h-3.5" />
      </button>
      <div className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
        <Icon className="w-3 h-3 text-gray-500" />
      </div>
      <span className="text-[13px] font-medium text-gray-800 flex-1">{meta.label}</span>
      {meta.showKey ? (
        <div className="flex items-center gap-2">
          <span className={`text-[11px] font-medium ${isVisible ? "text-emerald-600" : "text-gray-400"}`}>
            {isVisible ? "Visible" : "Hidden"}
          </span>
          <Toggle checked={isVisible} onChange={val => onToggle(meta.showKey, val)} size="sm" />
        </div>
      ) : (
        <span className="text-[11px] text-gray-400 font-medium">Always shown</span>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR NAV ITEM
// ─────────────────────────────────────────────────────────────────────────────
function NavItem({ item, isActive, onClick }) {
  const Icon = item.icon;
  return (
    <button onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all duration-150 group ${
        isActive
          ? "bg-white shadow-sm border border-gray-200/80 text-gray-900"
          : "text-gray-500 hover:bg-white/60 hover:text-gray-800"
      }`}>
      <div className={`w-5 h-5 flex items-center justify-center flex-shrink-0 transition-colors ${
        isActive ? "text-blue-500" : "text-gray-400 group-hover:text-gray-600"
      }`}>
        <Icon className="w-[15px] h-[15px]" />
      </div>
      <span className={`text-[12.5px] font-medium truncate ${isActive ? "font-semibold" : ""}`}>
        {item.label}
      </span>
      {isActive && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
      )}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function PortfolioOverviewPage() {
  const { portfolio, updatePortfolio, userProfile, updateUserProfile } = usePortfolio();

  const [activeSection, setActiveSection] = useState("status");

  // ── Portfolio fields ───────────────────────────────────────────────────────
  const [slugInput,    setSlugInput]    = useState("");
  const [slugError,    setSlugError]    = useState("");
  const [slugSaving,   setSlugSaving]   = useState(false);
  const [headline,     setHeadline]     = useState("");
  const [story,        setStory]        = useState("");
  const [services,     setServices]     = useState([]);
  const [specs,        setSpecs]        = useState([]);
  const [specInput,    setSpecInput]    = useState("");
  const [software,     setSoftware]     = useState([]);
  const [certs,        setCerts]        = useState([]);
  const [research,     setResearch]     = useState([]);
  const [sectionOrder, setSectionOrder] = useState(DEFAULT_ORDER);
  const [showSoftwarePicker, setShowSoftwarePicker] = useState(false);
  const [availability, setAvailability] = useState("available");
  const [showEmail,    setShowEmail]    = useState(true);
  const [showLinkedin, setShowLinkedin] = useState(true);
  const [formEnabled,  setFormEnabled]  = useState(true);
  const [formTitle,    setFormTitle]    = useState("Get In Touch");
  const [formSubtitle, setFormSubtitle] = useState("Let's work together");
  const [seoTitle,     setSeoTitle]     = useState("");
  const [seoDesc,      setSeoDesc]      = useState("");

  // ── User profile (resume) fields ───────────────────────────────────────────
  const [workExperience, setWorkExperience] = useState([]);
  const [education,      setEducation]      = useState([]);
  const [skills,         setSkills]         = useState("");

  // ── Save states ────────────────────────────────────────────────────────────
  const [saving, setSaving] = useState({});
  const setSavingKey = (k, v) => setSaving(s => ({ ...s, [k]: v }));

  // ── Sync from context ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!portfolio) return;
    setSlugInput(portfolio.slug || "");
    setHeadline(portfolio.headline || "");
    setStory(portfolio.story || "");
    setServices(portfolio.services?.length ? portfolio.services : []);
    setSpecs(portfolio.specializations?.length ? portfolio.specializations : []);
    setSoftware(portfolio.softwareList?.length ? portfolio.softwareList : []);
    setCerts(portfolio.certifications?.length ? portfolio.certifications : []);
    setResearch(portfolio.researchList?.length ? portfolio.researchList : []);
    setSectionOrder(portfolio.sectionOrder?.length ? portfolio.sectionOrder : DEFAULT_ORDER);
    setAvailability(portfolio.contactAvailability || "available");
    setShowEmail(portfolio.contactShowEmail !== false);
    setShowLinkedin(portfolio.contactShowLinkedin !== false);
    setFormEnabled(portfolio.contactFormEnabled !== false);
    setFormTitle(portfolio.contactFormTitle || "Get In Touch");
    setFormSubtitle(portfolio.contactFormSubtitle || "Let's work together");
    setSeoTitle(portfolio.seoTitle || "");
    setSeoDesc(portfolio.seoDescription || "");
  }, [portfolio]);

  useEffect(() => {
    if (!userProfile) return;
    setWorkExperience(userProfile.workExperience || []);
    setEducation(userProfile.education || []);
    setSkills(Array.isArray(userProfile.skills)
      ? userProfile.skills.join(", ")
      : (userProfile.skills || ""));
  }, [userProfile]);

  if (!portfolio) return (
    <div className="flex items-center justify-center py-32">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
        <p className="text-[12px] text-gray-400 font-medium">Loading portfolio…</p>
      </div>
    </div>
  );

  // ── Save helpers ───────────────────────────────────────────────────────────
  const save = async (key, payload) => {
    setSavingKey(key, true);
    try { await updatePortfolio(payload); } catch {}
    setSavingKey(key, false);
  };
  const saveUser = async (key, payload) => {
    setSavingKey(key, true);
    try { await updateUserProfile(payload); } catch {}
    setSavingKey(key, false);
  };

  const handleSlugSave = async () => {
    const clean = slugInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (!/^[a-z0-9-]{3,40}$/.test(clean)) {
      setSlugError("Use 3–40 characters: lowercase letters, numbers, and hyphens only.");
      return;
    }
    setSlugError(""); setSlugSaving(true);
    try { await updatePortfolio({ slug: clean }); } catch {}
    setSlugSaving(false);
  };

  const handlePublishToggle = async () => {
    if (portfolio.status === "draft" && !portfolio.slug) {
      toast.error("Set a portfolio URL first."); return;
    }
    await updatePortfolio({ status: portfolio.status === "live" ? "draft" : "live" });
  };

  const handleSectionToggle = (key, val) => updatePortfolio({ [key]: val });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const handleDragEnd = useCallback(async ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const newOrder = arrayMove(sectionOrder, sectionOrder.indexOf(active.id), sectionOrder.indexOf(over.id));
    setSectionOrder(newOrder);
    await updatePortfolio({ sectionOrder: newOrder });
  }, [sectionOrder, updatePortfolio]);

  // ── CRUD helpers ───────────────────────────────────────────────────────────
  const addService    = () => setServices(s => [...s, { title: "", description: "", icon: "" }]);
  const removeService = i  => setServices(s => s.filter((_, idx) => idx !== i));
  const updateService = (i, f, v) => setServices(s => s.map((x, idx) => idx === i ? { ...x, [f]: v } : x));

  const addSpec    = () => { if (specInput.trim()) { setSpecs(s => [...s, specInput.trim()]); setSpecInput(""); } };
  const removeSpec = i  => setSpecs(s => s.filter((_, idx) => idx !== i));

  const addSoftwareFromPicker = (name) => {
    if (!software.find(s => s.name === name)) setSoftware(s => [...s, { name, level: "proficient" }]);
  };
  const removeSoftware = i => setSoftware(s => s.filter((_, idx) => idx !== i));
  const updateSoftware = (i, f, v) => setSoftware(s => s.map((x, idx) => idx === i ? { ...x, [f]: v } : x));

  const addCert    = () => setCerts(c => [...c, { title: "", issuer: "", year: "", url: "" }]);
  const removeCert = i  => setCerts(c => c.filter((_, idx) => idx !== i));
  const updateCert = (i, f, v) => setCerts(c => c.map((x, idx) => idx === i ? { ...x, [f]: v } : x));

  const addResearch    = () => setResearch(r => [...r, { title: "", publication: "", year: "", url: "", description: "" }]);
  const removeResearch = i  => setResearch(r => r.filter((_, idx) => idx !== i));
  const updateResearch = (i, f, v) => setResearch(r => r.map((x, idx) => idx === i ? { ...x, [f]: v } : x));

  const addExp    = () => setWorkExperience(e => [...e, { role: "", company: "", duration: "", description: "" }]);
  const removeExp = i  => setWorkExperience(e => e.filter((_, idx) => idx !== i));
  const updateExp = (i, f, v) => setWorkExperience(e => e.map((x, idx) => idx === i ? { ...x, [f]: v } : x));

  const addEdu    = () => setEducation(e => [...e, { degree: "", institution: "", year: "", description: "" }]);
  const removeEdu = i  => setEducation(e => e.filter((_, idx) => idx !== i));
  const updateEdu = (i, f, v) => setEducation(e => e.map((x, idx) => idx === i ? { ...x, [f]: v } : x));

  // ── PANELS ─────────────────────────────────────────────────────────────────
  const isLive = portfolio.status === "live";

  const PANELS = {

    // ──────── STATUS & URL ────────────────────────────────────────────────────
    status: (
      <div className="space-y-4">
        <SectionTitle title="Portfolio Status" desc="Control whether your portfolio is publicly visible." />

        {/* Status card */}
        <Card>
          <CardSection className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isLive ? "bg-emerald-100" : "bg-amber-100"}`}>
                <Zap className={`w-4 h-4 ${isLive ? "text-emerald-600" : "text-amber-600"}`} />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-gray-900">{isLive ? "Your portfolio is live" : "Portfolio is in draft"}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {isLive ? "Visitors can view your public portfolio." : "Only you can see it. Publish to go live."}
                </p>
              </div>
            </div>
            <Btn
              onClick={handlePublishToggle}
              variant={isLive ? "danger" : "success"}
              size="sm"
            >
              {isLive ? "Unpublish" : "Publish Now"}
            </Btn>
          </CardSection>
        </Card>

        {/* URL card */}
        <Card>
          <CardSection>
            <Field label="Your portfolio URL" hint="Use 3–40 lowercase letters, numbers, or hyphens.">
              <div className="flex gap-2 mt-1">
                <div className="flex items-center gap-1.5 px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-[12px] text-gray-500 whitespace-nowrap flex-shrink-0">
                  <Globe className="w-3 h-3" />
                  discoverarch.in/u/
                </div>
                <input
                  value={slugInput}
                  onChange={e => { setSlugInput(e.target.value); setSlugError(""); }}
                  onKeyDown={e => e.key === "Enter" && handleSlugSave()}
                  placeholder="your-name"
                  className={INPUT + " flex-1"}
                />
                <Btn onClick={handleSlugSave} loading={slugSaving} size="sm">Save</Btn>
              </div>
              {slugError && (
                <p className="text-[11px] text-red-500 mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {slugError}
                </p>
              )}
            </Field>

            {portfolio.slug && (
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <p className="text-[12px] text-gray-500 font-mono">/u/{portfolio.slug}</p>
                <Link href={`/u/${portfolio.slug}`} target="_blank"
                  className="inline-flex items-center gap-1 text-[12px] text-blue-500 font-semibold hover:text-blue-600 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" /> View Live
                </Link>
              </div>
            )}
          </CardSection>
        </Card>
      </div>
    ),

    // ──────── THEME ───────────────────────────────────────────────────────────
    theme: (
      <div className="space-y-4">
        <SectionTitle title="Design Theme" desc="Choose the visual identity of your public portfolio." />
        <div className="grid grid-cols-1 gap-3">
          {THEMES.map(t => {
            const isActive = portfolio.themeId === t.id;
            return (
              <button key={t.id} type="button"
                onClick={() => updatePortfolio({ themeId: t.id })}
                className={`relative flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                  isActive
                    ? "border-blue-500 bg-blue-50/50 shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                }`}>
                {/* Preview swatch */}
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-black/10 shadow-sm"
                  style={{ background: t.preview }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="flex gap-1">
                      {t.colors.map((c, i) => (
                        <div key={i} className="w-2.5 h-2.5 rounded-full border border-white/30"
                          style={{ background: c }} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-gray-900">{t.name}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{t.desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  isActive ? "border-blue-500 bg-blue-500" : "border-gray-300"
                }`}>
                  {isActive && <Check className="w-2.5 h-2.5 text-white" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    ),

    // ──────── BIOGRAPHY ───────────────────────────────────────────────────────
    bio: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Biography & Story"
            desc="Your professional headline and about section." />
          <Btn onClick={() => save("bio", { headline, story })} loading={saving.bio} icon={Save} size="sm">
            Save
          </Btn>
        </div>
        <Card>
          <CardSection className="space-y-4">
            <Field label="Headline" hint="Appears prominently in your portfolio hero section.">
              <input value={headline} onChange={e => setHeadline(e.target.value)}
                placeholder="e.g. Architect specializing in sustainable urban design"
                className={INPUT} />
            </Field>
            <Field label="Your Story">
              <textarea rows={7} value={story} onChange={e => setStory(e.target.value)}
                placeholder="Write a compelling narrative about your architectural journey, design philosophy, and what drives your practice…"
                className={TEXTAREA} />
              <div className="flex justify-between mt-1">
                <span className="text-[11px] text-gray-400">Write 2–4 paragraphs for best results.</span>
                <span className="text-[11px] text-gray-400">{story.length} chars</span>
              </div>
            </Field>
          </CardSection>
        </Card>
      </div>
    ),

    // ──────── SERVICES ────────────────────────────────────────────────────────
    services: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Services" desc="Architectural services you offer to clients." />
          <div className="flex gap-2">
            <Btn onClick={addService} icon={Plus} variant="secondary" size="sm">Add</Btn>
            <Btn onClick={() => save("services", { services })} loading={saving.services} icon={Save} size="sm">Save</Btn>
          </div>
        </div>

        <div className="space-y-3">
          {services.length === 0 && <EmptyState icon={Sparkles} label="No services yet. Click 'Add' to create one." />}
          {services.map((svc, i) => (
            <ItemRow key={i} onDelete={() => removeService(i)}>
              <div className="grid grid-cols-[72px_1fr] gap-3 mb-3">
                <Field label="Icon">
                  <input value={svc.icon || ""} onChange={e => updateService(i, "icon", e.target.value)}
                    placeholder="★" className={INPUT + " text-center text-lg"} maxLength={4} />
                </Field>
                <Field label="Title">
                  <input value={svc.title} onChange={e => updateService(i, "title", e.target.value)}
                    placeholder="e.g. Residential Design" className={INPUT} />
                </Field>
              </div>
              <Field label="Description">
                <textarea rows={2} value={svc.description} onChange={e => updateService(i, "description", e.target.value)}
                  placeholder="Brief description…" className={TEXTAREA} />
              </Field>
            </ItemRow>
          ))}
        </div>
      </div>
    ),

    // ──────── SPECIALIZATIONS ─────────────────────────────────────────────────
    specializations: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Specializations" desc="Areas of focus shown as tags on your portfolio." />
          <Btn onClick={() => save("specs", { specializations: specs })} loading={saving.specs} icon={Save} size="sm">Save</Btn>
        </div>
        <Card>
          <CardSection>
            <div className="flex gap-2 mb-4">
              <input value={specInput} onChange={e => setSpecInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addSpec(); } }}
                placeholder="e.g. Sustainable Architecture"
                className={INPUT + " flex-1"} />
              <Btn onClick={addSpec} variant="secondary" size="sm">Add</Btn>
            </div>
            {specs.length === 0 && (
              <p className="text-[12px] text-gray-400 text-center py-4">
                Type a specialization above and press Add or Enter.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {specs.map((spec, i) => (
                <span key={i}
                  className="inline-flex items-center gap-1 pl-3 pr-2 py-1.5 bg-gray-900 text-white text-[11px] font-semibold rounded-full">
                  {spec}
                  <button type="button" onClick={() => removeSpec(i)}
                    className="w-4 h-4 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors">
                    <Trash2 className="w-2.5 h-2.5" />
                  </button>
                </span>
              ))}
            </div>
          </CardSection>
        </Card>
      </div>
    ),

    // ──────── SOFTWARE ────────────────────────────────────────────────────────
    software: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Software & Tools" desc="Tools and technologies with proficiency levels." />
          <div className="flex gap-2">
            <Btn onClick={() => setShowSoftwarePicker(true)} icon={Plus} variant="secondary" size="sm">Add Software</Btn>
            <Btn onClick={() => save("software", { softwareList: software })} loading={saving.software} icon={Save} size="sm">Save</Btn>
          </div>
        </div>
        <Card>
          <div className="divide-y divide-gray-100">
            {software.length === 0 && (
              <CardSection>
                <EmptyState icon={Cpu} label="No software added yet. Click 'Add Software' to browse." />
              </CardSection>
            )}
            {software.map((sw, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                  {sw.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}
                </div>
                <span className="text-[13px] font-medium text-gray-900 flex-1">{sw.name}</span>
                <select value={sw.level} onChange={e => updateSoftware(i, "level", e.target.value)}
                  className="text-[11px] font-medium border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all">
                  {["learning", "familiar", "proficient", "expert"].map(l => (
                    <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>
                  ))}
                </select>
                <button type="button" onClick={() => removeSoftware(i)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    ),

    // ──────── WORK EXPERIENCE ─────────────────────────────────────────────────
    experience: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Work Experience" desc="Your professional history, roles, and responsibilities." />
          <div className="flex gap-2">
            <Btn onClick={addExp} icon={Plus} variant="secondary" size="sm">Add</Btn>
            <Btn onClick={() => saveUser("experience", { workExperience })} loading={saving.experience} icon={Save} size="sm">Save</Btn>
          </div>
        </div>
        <div className="space-y-3">
          {workExperience.length === 0 && <EmptyState icon={Briefcase} label="No work experience yet. Click 'Add' to get started." />}
          {workExperience.map((exp, i) => (
            <ItemRow key={i} onDelete={() => removeExp(i)}>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Field label="Job Title">
                  <input value={exp.role || ""} onChange={e => updateExp(i, "role", e.target.value)}
                    placeholder="e.g. Senior Architect" className={INPUT} />
                </Field>
                <Field label="Company">
                  <input value={exp.company || ""} onChange={e => updateExp(i, "company", e.target.value)}
                    placeholder="e.g. Foster + Partners" className={INPUT} />
                </Field>
              </div>
              <div className="mb-3">
                <Field label="Duration">
                  <input value={exp.duration || ""} onChange={e => updateExp(i, "duration", e.target.value)}
                    placeholder="e.g. Jan 2022 – Present" className={INPUT} />
                </Field>
              </div>
              <Field label="Description">
                <textarea rows={3} value={exp.description || ""} onChange={e => updateExp(i, "description", e.target.value)}
                  placeholder="Key responsibilities and achievements…" className={TEXTAREA} />
              </Field>
            </ItemRow>
          ))}
        </div>
      </div>
    ),

    // ──────── EDUCATION ───────────────────────────────────────────────────────
    education: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Education" desc="Academic background and qualifications." />
          <div className="flex gap-2">
            <Btn onClick={addEdu} icon={Plus} variant="secondary" size="sm">Add</Btn>
            <Btn onClick={() => saveUser("education", { education })} loading={saving.education} icon={Save} size="sm">Save</Btn>
          </div>
        </div>
        <div className="space-y-3">
          {education.length === 0 && <EmptyState icon={GraduationCap} label="No education entries yet. Click 'Add' to start." />}
          {education.map((edu, i) => (
            <ItemRow key={i} onDelete={() => removeEdu(i)}>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Field label="Degree">
                  <input value={edu.degree || ""} onChange={e => updateEdu(i, "degree", e.target.value)}
                    placeholder="e.g. B.Arch, M.Arch" className={INPUT} />
                </Field>
                <Field label="Institution">
                  <input value={edu.institution || ""} onChange={e => updateEdu(i, "institution", e.target.value)}
                    placeholder="e.g. Bartlett School of Architecture" className={INPUT} />
                </Field>
              </div>
              <div className="mb-3">
                <Field label="Year">
                  <input value={edu.year || ""} onChange={e => updateEdu(i, "year", e.target.value)}
                    placeholder="e.g. 2022" className={INPUT} />
                </Field>
              </div>
              <Field label="Description (optional)">
                <textarea rows={2} value={edu.description || ""} onChange={e => updateEdu(i, "description", e.target.value)}
                  placeholder="Thesis, achievements, notable projects…" className={TEXTAREA} />
              </Field>
            </ItemRow>
          ))}
        </div>
      </div>
    ),

    // ──────── SKILLS ──────────────────────────────────────────────────────────
    skills: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Skills" desc="Technical and design skills displayed as tags." />
          <Btn onClick={() => saveUser("skills", {
            skills: skills.split(",").map(s => s.trim()).filter(Boolean)
          })} loading={saving.skills} icon={Save} size="sm">Save</Btn>
        </div>
        <Card>
          <CardSection className="space-y-4">
            <Field label="Skills — comma separated">
              <textarea rows={4} value={skills} onChange={e => setSkills(e.target.value)}
                placeholder="AutoCAD, Revit, SketchUp, Rhino, Grasshopper, Adobe Creative Suite, Lumion…"
                className={TEXTAREA} />
            </Field>
            {skills.trim() && (
              <div>
                <span className={LABEL}>Preview</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.split(",").map(s => s.trim()).filter(Boolean).map((s, i) => (
                    <span key={i} className="px-2.5 py-1 bg-gray-100 text-gray-700 text-[11px] font-medium rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </CardSection>
        </Card>
      </div>
    ),

    // ──────── CERTIFICATIONS ──────────────────────────────────────────────────
    certifications: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Certifications" desc="Licenses, certificates, and credentials." />
          <div className="flex gap-2">
            <Btn onClick={addCert} icon={Plus} variant="secondary" size="sm">Add</Btn>
            <Btn onClick={() => save("certs", { certifications: certs })} loading={saving.certs} icon={Save} size="sm">Save</Btn>
          </div>
        </div>
        <div className="space-y-3">
          {certs.length === 0 && <EmptyState icon={Award} label="No certifications yet. Click 'Add' to start." />}
          {certs.map((cert, i) => (
            <ItemRow key={i} onDelete={() => removeCert(i)}>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Field label="Title">
                  <input value={cert.title} onChange={e => updateCert(i, "title", e.target.value)}
                    placeholder="e.g. LEED Green Associate" className={INPUT} />
                </Field>
                <Field label="Issuing Body">
                  <input value={cert.issuer} onChange={e => updateCert(i, "issuer", e.target.value)}
                    placeholder="e.g. USGBC" className={INPUT} />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Year">
                  <input value={cert.year} onChange={e => updateCert(i, "year", e.target.value)}
                    placeholder="e.g. 2023" className={INPUT} />
                </Field>
                <Field label="Credential URL">
                  <input value={cert.url} onChange={e => updateCert(i, "url", e.target.value)}
                    placeholder="https://…" className={INPUT} />
                </Field>
              </div>
            </ItemRow>
          ))}
        </div>
      </div>
    ),

    // ──────── RESEARCH ────────────────────────────────────────────────────────
    research: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Research & Publications" desc="Papers, articles, and academic work." />
          <div className="flex gap-2">
            <Btn onClick={addResearch} icon={Plus} variant="secondary" size="sm">Add</Btn>
            <Btn onClick={() => save("research", { researchList: research })} loading={saving.research} icon={Save} size="sm">Save</Btn>
          </div>
        </div>
        <div className="space-y-3">
          {research.length === 0 && <EmptyState icon={BookOpen} label="No publications yet. Click 'Add' to start." />}
          {research.map((item, i) => (
            <ItemRow key={i} onDelete={() => removeResearch(i)}>
              <div className="mb-3">
                <Field label="Title">
                  <input value={item.title} onChange={e => updateResearch(i, "title", e.target.value)}
                    placeholder="e.g. Biophilic Design in Urban Housing" className={INPUT} />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Field label="Journal / Conference">
                  <input value={item.publication} onChange={e => updateResearch(i, "publication", e.target.value)}
                    placeholder="e.g. Architectural Science Review" className={INPUT} />
                </Field>
                <Field label="Year">
                  <input value={item.year} onChange={e => updateResearch(i, "year", e.target.value)}
                    placeholder="2024" className={INPUT} />
                </Field>
              </div>
              <div className="mb-3">
                <Field label="URL / DOI">
                  <input value={item.url} onChange={e => updateResearch(i, "url", e.target.value)}
                    placeholder="https://…" className={INPUT} />
                </Field>
              </div>
              <Field label="Abstract">
                <textarea rows={2} value={item.description} onChange={e => updateResearch(i, "description", e.target.value)}
                  placeholder="Brief research summary…" className={TEXTAREA} />
              </Field>
            </ItemRow>
          ))}
        </div>
      </div>
    ),

    // ──────── SECTION VISIBILITY ──────────────────────────────────────────────
    sections: (
      <div className="space-y-4">
        <SectionTitle title="Section Order & Visibility"
          desc="Drag to reorder. Toggle visibility of each section." />
        <Card>
          <CardSection>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={sectionOrder} strategy={verticalListSortingStrategy}>
                {sectionOrder.map(id => (
                  <SortableSectionItem key={id} id={id} portfolio={portfolio} onToggle={handleSectionToggle} />
                ))}
              </SortableContext>
            </DndContext>
          </CardSection>
        </Card>
      </div>
    ),

    // ──────── CONTACT ─────────────────────────────────────────────────────────
    contact: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="Contact Settings" desc="Control how visitors can reach you." />
          <Btn onClick={() => save("contact", {
            contactAvailability: availability,
            contactShowEmail: showEmail,
            contactShowLinkedin: showLinkedin,
            contactFormEnabled: formEnabled,
            contactFormTitle: formTitle,
            contactFormSubtitle: formSubtitle,
          })} loading={saving.contact} icon={Save} size="sm">Save</Btn>
        </div>

        <Card>
          <CardSection>
            <Field label="Availability status">
              <select value={availability} onChange={e => setAvailability(e.target.value)}
                className={INPUT}>
                <option value="available">Available for new projects</option>
                <option value="open">Open to opportunities</option>
                <option value="busy">Currently busy</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </Field>
          </CardSection>
          <Divider />
          <CardSection className="space-y-0 divide-y divide-gray-100">
            {[
              { label: "Show email address", desc: "Display your email on the contact section", val: showEmail, set: setShowEmail },
              { label: "Show LinkedIn profile", desc: "Display a link to your LinkedIn", val: showLinkedin, set: setShowLinkedin },
              { label: "Enable contact form", desc: "Allow visitors to send you a message directly", val: formEnabled, set: setFormEnabled },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-3.5">
                <div>
                  <p className="text-[13px] font-medium text-gray-900">{item.label}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{item.desc}</p>
                </div>
                <Toggle checked={item.val} onChange={item.set} />
              </div>
            ))}
          </CardSection>

          {formEnabled && (
            <>
              <Divider />
              <CardSection className="space-y-3">
                <span className={LABEL}>Contact Form Text</span>
                <Field label="Form heading">
                  <input value={formTitle} onChange={e => setFormTitle(e.target.value)}
                    placeholder="Get In Touch" className={INPUT} />
                </Field>
                <Field label="Form subheading">
                  <input value={formSubtitle} onChange={e => setFormSubtitle(e.target.value)}
                    placeholder="Let's work together" className={INPUT} />
                </Field>
              </CardSection>
            </>
          )}
        </Card>
      </div>
    ),

    // ──────── SEO ─────────────────────────────────────────────────────────────
    seo: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <SectionTitle title="SEO Settings" desc="Optimize how your portfolio appears in search engines." />
          <Btn onClick={() => save("seo", { seoTitle, seoDescription: seoDesc })} loading={saving.seo} icon={Save} size="sm">Save</Btn>
        </div>
        <Card>
          <CardSection className="space-y-4">
            <Field label="Page title" hint={`${seoTitle.length}/70 — shorter titles rank better`}>
              <input value={seoTitle} onChange={e => setSeoTitle(e.target.value)}
                placeholder="John Smith — Architect & Urban Designer | DiscoverArch"
                className={INPUT} maxLength={70} />
            </Field>
            <Field label="Meta description" hint={`${seoDesc.length}/160 — describe your portfolio for search results`}>
              <textarea rows={3} value={seoDesc} onChange={e => setSeoDesc(e.target.value)}
                placeholder="Award-winning architect based in London. Specializing in sustainable urban design, residential projects, and adaptive reuse."
                className={TEXTAREA} maxLength={160} />
            </Field>
          </CardSection>
          <Divider />
          {/* Search preview */}
          <CardSection>
            <span className={LABEL}>Search result preview</span>
            <div className="mt-2 p-4 bg-white border border-gray-200 rounded-xl">
              <p className="text-[13px] text-[#1a0dab] font-medium truncate leading-snug">
                {seoTitle || "Your Portfolio — DiscoverArch"}
              </p>
              <p className="text-[11px] text-[#006621] mt-0.5">
                discoverarch.in/u/{portfolio.slug || "your-name"}
              </p>
              <p className="text-[11px] text-gray-600 mt-1.5 leading-relaxed line-clamp-2">
                {seoDesc || "Your portfolio description will appear here in search results."}
              </p>
            </div>
          </CardSection>
        </Card>
      </div>
    ),
  };

  const allNavItems = NAV_GROUPS.flatMap(g => g.items);
  const activeNav = allNavItems.find(n => n.id === activeSection);

  return (
    <div className="flex flex-col md:flex-row gap-5 min-h-[calc(100vh-120px)]">

      {/* ── Sidebar ────────────────────────────────────────────────────────── */}
      <aside data-tour-id="portfolio-sidebar" className="w-full md:w-[196px] flex-shrink-0">
        <div className="sticky top-5">
          <nav className="space-y-5">
            {NAV_GROUPS.map(group => (
              <div key={group.label}>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.09em] px-3 mb-1.5">
                  {group.label}
                </p>
                <div className="space-y-0.5">
                  {group.items.map(item => (
                    <NavItem
                      key={item.id}
                      item={item}
                      isActive={activeSection === item.id}
                      onClick={() => setActiveSection(item.id)}
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* Manage Projects link */}
            <div className="pt-3 border-t border-gray-200">
              <Link href="/dashboard/portfolio/projects"
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-gray-500 hover:bg-white/60 hover:text-gray-800 transition-all duration-150 group">
                <Layers className="w-[15px] h-[15px] text-gray-400 group-hover:text-gray-600" />
                Manage Projects
                <ArrowRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </div>
          </nav>
        </div>
      </aside>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <div data-tour-id="portfolio-content" className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            {PANELS[activeSection] ?? (
              <div className="flex flex-col items-center justify-center py-32">
                <Settings className="w-7 h-7 text-gray-300 mb-2" />
                <p className="text-[12px] text-gray-400">Select a section from the sidebar.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Software Picker */}
      <AnimatePresence>
        {showSoftwarePicker && (
          <SoftwarePicker
            selectedSoftwareNames={software.map(s => s.name)}
            onAdd={addSoftwareFromPicker}
            onClose={() => setShowSoftwarePicker(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
