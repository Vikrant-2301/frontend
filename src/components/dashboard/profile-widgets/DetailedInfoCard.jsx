"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  User,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Building,
  MapPin,
  Pencil,
  Link as LinkIcon,
  Linkedin,
  Twitter,
  Github,
  ExternalLink,
  Layers,
  Award,
  ImageIcon,
  Globe,
  ChevronRight,
  Calendar,
  Sparkles,
  BookOpen,
  Code2,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

// ─── Tab System ──────────────────────────────────────────────────────────────
const tabs = [
  { id: "about", label: "About", icon: User },
  { id: "portfolio", label: "Portfolio", icon: Layers },
  { id: "resume", label: "CV & Resume", icon: BookOpen },
];

// ─── Social Link Preview Card ─────────────────────────────────────────────────
const SocialLinkCard = ({ icon: Icon, label, value, accentColor }) => {
  if (!value) return null;
  const clean = value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <a
      href={value}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 p-3 bg-gray-50 hover:bg-white border border-gray-100 hover:border-gray-200 rounded-xl transition-all duration-200 hover:shadow-sm"
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-white flex-shrink-0"
        style={{ background: accentColor }}
      >
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 overflow-hidden">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-gray-700 truncate">{clean}</p>
      </div>
      <ExternalLink className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 flex-shrink-0 transition-colors" />
    </a>
  );
};

// ─── Info Item ────────────────────────────────────────────────────────────────
const InfoItem = ({ icon: Icon, label, value, isLink = false }) => {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 flex-shrink-0 mt-0.5">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
        {isLink ? (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 truncate block hover:underline"
          >
            {value.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
        ) : (
          <p className="text-sm font-semibold text-gray-800 truncate">{value}</p>
        )}
      </div>
    </div>
  );
};

// ─── Portfolio Project Card ───────────────────────────────────────────────────
const ProjectCard = ({ proj, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.07, duration: 0.35 }}
    className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
    style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
  >
    {/* Image */}
    <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
      {proj.image ? (
        <Image
          src={proj.image}
          alt={proj.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-full gap-2">
          <ImageIcon className="w-8 h-8 text-gray-300" />
          <p className="text-xs text-gray-400 font-medium">No image</p>
        </div>
      )}
      {/* Category overlay */}
      {proj.category && (
        <div className="absolute top-3 left-3">
          <span className="bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wide">
            {proj.category}
          </span>
        </div>
      )}
      {proj.year && (
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-[10px] font-bold px-2 py-1 rounded-lg">
            {proj.year}
          </span>
        </div>
      )}
    </div>

    {/* Content */}
    <div className="p-4 flex-1 flex flex-col">
      <h4 className="font-bold text-gray-900 text-sm line-clamp-1 mb-1.5">{proj.title}</h4>
      {proj.description && (
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-3 flex-1">
          {proj.description}
        </p>
      )}
      {proj.link && (
        <a
          href={proj.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 mt-auto transition-colors"
        >
          View Project <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  </motion.div>
);

// ─── Work Experience Timeline Item ────────────────────────────────────────────
const WorkTimelineItem = ({ exp, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -12 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.08, duration: 0.35 }}
    className="relative pl-8 pb-6 last:pb-0"
  >
    {/* Connector line */}
    <div className="absolute left-3 top-4 bottom-0 w-px bg-gradient-to-b from-blue-200 to-transparent last:hidden" />
    {/* Dot */}
    <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 border-2 border-white shadow-sm flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-white" />
    </div>

    {/* Content */}
    <div className="bg-white border border-gray-100 rounded-xl p-4 hover:shadow-sm transition-shadow"
      style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
        <h5 className="font-bold text-gray-900 text-sm">{exp.role}</h5>
        <span className="text-[10px] font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full whitespace-nowrap">
          {exp.duration}
        </span>
      </div>
      <p className="text-xs font-semibold text-blue-600 flex items-center gap-1 mb-1">
        <Building className="w-3 h-3" /> {exp.company}
      </p>
      {exp.description && (
        <p className="text-xs text-gray-500 leading-relaxed mt-2">{exp.description}</p>
      )}
    </div>
  </motion.div>
);

// ─── Education Card ───────────────────────────────────────────────────────────
const EducationCard = ({ edu, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.07, duration: 0.3 }}
    className="bg-white border border-gray-100 rounded-xl p-4 hover:shadow-sm transition-all hover:-translate-y-0.5 duration-200"
    style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
  >
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
        <GraduationCap className="w-4.5 h-4.5 text-white" size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <h5 className="font-bold text-gray-900 text-sm leading-tight">{edu.degree}</h5>
        <p className="text-xs text-gray-500 mt-0.5 truncate">{edu.institution}</p>
        {edu.year && (
          <span className="inline-block mt-2 text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
            {edu.year}
          </span>
        )}
      </div>
    </div>
  </motion.div>
);

// ─── Skill Tag ────────────────────────────────────────────────────────────────
const SkillTag = ({ skill, index }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.85 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.04, duration: 0.25 }}
    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 shadow-sm hover:border-blue-200 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-default"
  >
    <Code2 className="w-3 h-3 text-gray-400" />
    {skill}
  </motion.span>
);

// ─── Empty State ──────────────────────────────────────────────────────────────
const EmptyState = ({ icon: Icon, title, subtitle, onAction, actionLabel }) => (
  <div className="text-center py-12 px-6">
    <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
      <Icon className="w-6 h-6 text-gray-400" />
    </div>
    <h3 className="text-base font-bold text-gray-900 mb-1">{title}</h3>
    <p className="text-sm text-gray-500 mb-5">{subtitle}</p>
    {onAction && (
      <button
        onClick={onAction}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-black text-white text-sm font-semibold rounded-xl transition-colors"
      >
        <Plus className="w-3.5 h-3.5" /> {actionLabel}
      </button>
    )}
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const DetailedInfoCard = ({ user, onEdit }) => {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-base font-bold text-gray-900">Profile Details</h3>
        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-3.5 py-2 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit Profile
        </button>
      </div>

      {/* Tab Bar */}
      <div className="px-6 pt-4 pb-0 border-b border-gray-100">
        <div className="flex gap-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-t-xl transition-all duration-200 ${
                  isActive
                    ? "text-gray-900 bg-white"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Bio */}
              {user.bio && (
                <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" /> Biography
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{user.bio}</p>
                </div>
              )}

              {/* Contact Details */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Contact & Info</p>
                <div className="grid md:grid-cols-2 gap-x-8">
                  <div>
                    <InfoItem icon={User} label="Full Name" value={`${user.firstName || ""} ${user.lastName || ""}`.trim()} />
                    <InfoItem icon={Mail} label="Email" value={user.email} />
                    <InfoItem icon={Phone} label="Phone" value={user.phoneNumber} />
                    <InfoItem icon={MapPin} label="Location" value={user.currentLocation} />
                  </div>
                  <div>
                    <InfoItem icon={Briefcase} label="Professional Title" value={user.professionalTitle} />
                    <InfoItem icon={Building} label="Organization" value={user.nameOfOrganisation} />
                    <InfoItem icon={GraduationCap} label="Graduation Year" value={user.yearOfGraduation} />
                    <InfoItem icon={Calendar} label="Member Since" value={user.createdAt ? new Date(user.createdAt).getFullYear().toString() : null} />
                  </div>
                </div>
              </div>

              {/* Social Links */}
              {(user.portfolioLink || user.socialLinks?.linkedin || user.socialLinks?.twitter || user.socialLinks?.github) && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Social & Links</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {user.portfolioLink && (
                      <SocialLinkCard icon={Globe} label="Portfolio" value={user.portfolioLink} accentColor="linear-gradient(135deg,#1d1d1f,#434345)" />
                    )}
                    {user.socialLinks?.linkedin && (
                      <SocialLinkCard icon={Linkedin} label="LinkedIn" value={user.socialLinks.linkedin} accentColor="linear-gradient(135deg,#0077b5,#00a0dc)" />
                    )}
                    {user.socialLinks?.twitter && (
                      <SocialLinkCard icon={Twitter} label="Twitter / X" value={user.socialLinks.twitter} accentColor="linear-gradient(135deg,#1d1d1f,#434345)" />
                    )}
                    {user.socialLinks?.github && (
                      <SocialLinkCard icon={Github} label="GitHub" value={user.socialLinks.github} accentColor="linear-gradient(135deg,#24292e,#3d4449)" />
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "portfolio" && (
            <motion.div
              key="portfolio"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {user.projects?.length > 0 ? (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      {user.projects.length} Project{user.projects.length > 1 ? "s" : ""}
                    </p>
                    <button onClick={onEdit} className="flex items-center gap-1 text-xs text-blue-600 font-semibold hover:text-blue-700">
                      <Plus className="w-3.5 h-3.5" /> Add Project
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {user.projects.map((proj, i) => (
                      <ProjectCard key={i} proj={proj} index={i} />
                    ))}
                  </div>
                </>
              ) : (
                <EmptyState
                  icon={Layers}
                  title="Portfolio Empty"
                  subtitle="Showcase your best architecture & design work here."
                  onAction={onEdit}
                  actionLabel="Add First Project"
                />
              )}
            </motion.div>
          )}

          {activeTab === "resume" && (
            <motion.div
              key="resume"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Work Experience */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">Work Experience</h4>
                  </div>
                  {user.workExperience?.length > 0 && (
                    <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                      {user.workExperience.length} role{user.workExperience.length > 1 ? "s" : ""}
                    </span>
                  )}
                </div>
                {user.workExperience?.length > 0 ? (
                  <div className="ml-1">
                    {user.workExperience.map((exp, i) => (
                      <WorkTimelineItem key={i} exp={exp} index={i} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl px-5 py-8 text-center">
                    <p className="text-sm text-gray-400 font-medium">No work experience added yet.</p>
                    <button onClick={onEdit} className="mt-3 text-sm text-blue-600 font-semibold hover:text-blue-700">
                      + Add Experience
                    </button>
                  </div>
                )}
              </div>

              {/* Education */}
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">Education</h4>
                </div>
                {user.education?.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-3">
                    {user.education.map((edu, i) => (
                      <EducationCard key={i} edu={edu} index={i} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl px-5 py-8 text-center">
                    <p className="text-sm text-gray-400 font-medium">No education details added yet.</p>
                    <button onClick={onEdit} className="mt-3 text-sm text-blue-600 font-semibold hover:text-blue-700">
                      + Add Education
                    </button>
                  </div>
                )}
              </div>

              {/* Skills */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">Skills & Expertise</h4>
                </div>
                {user.skills?.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, i) => (
                      <SkillTag key={i} skill={skill} index={i} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl px-5 py-8 text-center">
                    <p className="text-sm text-gray-400 font-medium">No skills listed yet.</p>
                    <button onClick={onEdit} className="mt-3 text-sm text-blue-600 font-semibold hover:text-blue-700">
                      + Add Skills
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DetailedInfoCard;
