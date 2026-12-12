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
  Calendar,
  BookOpen,
  Plus,
} from "lucide-react";

const tabs = [
  { id: "about", label: "About", icon: User },
  { id: "portfolio", label: "Portfolio", icon: Layers },
  { id: "resume", label: "CV & Resume", icon: BookOpen },
];

const InfoCell = ({ icon: Icon, label, value, isLink = false }) => (
  <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] flex items-start gap-2.5 min-w-0">
    <Icon className="w-4 h-4 text-[#5C626B] flex-shrink-0 mt-0.5" />
    <div className="min-w-0 flex-1">
      <p className="text-[11px] text-[#5C626B]">{label}</p>
      {isLink && value ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-[#1D4ED8] hover:underline truncate block mt-0.5"
        >
          {value.replace(/^https?:\/\/(www\.)?/, "")}
        </a>
      ) : (
        <p className="text-xs font-semibold text-[#111315] truncate mt-0.5">
          {value || "—"}
        </p>
      )}
    </div>
  </div>
);

const SocialLinkCard = ({ icon: Icon, label, value }) => {
  if (!value) return null;
  const clean = value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <a
      href={value}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 p-3 bg-[#F7F7F5] hover:bg-white border border-[#E5E5E0] rounded-md transition-colors"
    >
      <div className="w-8 h-8 rounded bg-[#111315] flex items-center justify-center text-white flex-shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-[#5C626B]">{label}</p>
        <p className="text-xs font-semibold text-[#111315] truncate">{clean}</p>
      </div>
      <ExternalLink className="w-3.5 h-3.5 text-[#8B919A] group-hover:text-[#111315] flex-shrink-0" />
    </a>
  );
};

const DetailedInfoCard = ({ user, onEdit }) => {
  const [activeTab, setActiveTab] = useState("about");

  const fullName =
    [user.firstName, user.lastName].filter(Boolean).join(" ") || "—";

  return (
    <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
      {/* Header + Tabs */}
      <div className="px-5 py-3.5 border-b border-[#E5E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F7F7F5]/60">
        <div className="flex items-center gap-1 flex-wrap">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#111315] text-white"
                    : "text-[#5C626B] hover:text-[#111315] hover:bg-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {onEdit && (
          <button
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#111315] bg-white hover:bg-[#F7F7F5] border border-[#E5E5E0] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#5C626B]" />
            Edit details
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div className="p-5 sm:p-6">
        {activeTab === "about" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold text-[#5C626B] mb-3">
                Contact & background
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <InfoCell icon={User} label="Full name" value={fullName} />
                <InfoCell icon={Mail} label="Email address" value={user.email} />
                <InfoCell icon={Phone} label="Phone number" value={user.phoneNumber} />
                <InfoCell icon={MapPin} label="Location" value={user.currentLocation} />
                <InfoCell icon={Briefcase} label="Professional title" value={user.professionalTitle} />
                <InfoCell icon={Building} label="Organization" value={user.nameOfOrganisation} />
                <InfoCell icon={GraduationCap} label="Graduation year" value={user.yearOfGraduation} />
                <InfoCell icon={LinkIcon} label="Portfolio URL" value={user.portfolioLink} isLink />
                <InfoCell
                  icon={Calendar}
                  label="Member since"
                  value={
                    user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"
                  }
                />
              </div>
            </div>

            {user.bio && (
              <div>
                <h3 className="text-xs font-semibold text-[#5C626B] mb-2">Biography</h3>
                <p className="text-sm text-[#111315] leading-relaxed p-4 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                  {user.bio}
                </p>
              </div>
            )}

            {(user.socialLinks?.linkedin ||
              user.socialLinks?.twitter ||
              user.socialLinks?.github) && (
              <div>
                <h3 className="text-xs font-semibold text-[#5C626B] mb-3">Social links</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <SocialLinkCard icon={Linkedin} label="LinkedIn" value={user.socialLinks.linkedin} />
                  <SocialLinkCard icon={Twitter} label="Twitter / X" value={user.socialLinks.twitter} />
                  <SocialLinkCard icon={Github} label="GitHub" value={user.socialLinks.github} />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "portfolio" && (
          <div>
            {user.projects?.length > 0 ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-medium text-[#5C626B]">
                    {user.projects.length} project{user.projects.length > 1 ? "s" : ""}
                  </p>
                  {onEdit && (
                    <button
                      onClick={onEdit}
                      className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] font-medium hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add project
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {user.projects.map((proj, i) => (
                    <div
                      key={i}
                      className="bg-white border border-[#E5E5E0] rounded-lg overflow-hidden flex flex-col"
                    >
                      <div className="aspect-video bg-[#F7F7F5] relative">
                        {proj.image ? (
                          <Image src={proj.image} alt={proj.title} fill className="object-cover" />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <ImageIcon className="w-7 h-7 text-[#8B919A]" />
                          </div>
                        )}
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#111315] truncate">{proj.title}</p>
                          {proj.category && (
                            <p className="text-[11px] text-[#5C626B]">{proj.category}</p>
                          )}
                        </div>
                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
                          >
                            View project <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-[#F7F7F5] border border-dashed border-[#E5E5E0] rounded-lg p-10 text-center space-y-3">
                <Layers className="w-6 h-6 text-[#5C626B] mx-auto" />
                <div>
                  <p className="text-sm font-semibold text-[#111315]">No projects added</p>
                  <p className="text-xs text-[#5C626B] mt-0.5">
                    Add architecture or design projects to your profile.
                  </p>
                </div>
                {onEdit && (
                  <button
                    onClick={onEdit}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#111315] text-white text-xs font-medium hover:bg-black cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add first project
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === "resume" && (
          <div className="space-y-6">
            {/* Work Experience */}
            <div>
              <h4 className="text-xs font-semibold text-[#5C626B] mb-3">Work experience</h4>
              {user.workExperience?.length > 0 ? (
                <div className="space-y-2.5">
                  {user.workExperience.map((exp, i) => (
                    <div key={i} className="p-3.5 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#111315]">{exp.role}</p>
                        <span className="text-xs text-[#5C626B]">{exp.duration}</span>
                      </div>
                      <p className="text-xs text-[#1D4ED8] font-medium mt-0.5">{exp.company}</p>
                      {exp.description && (
                        <p className="text-xs text-[#5C626B] mt-2 leading-relaxed">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#F7F7F5] border border-dashed border-[#E5E5E0] rounded-md p-6 text-center">
                  <p className="text-xs text-[#5C626B]">No work experience added yet.</p>
                </div>
              )}
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-semibold text-[#5C626B] mb-3">Education</h4>
              {user.education?.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-3">
                  {user.education.map((edu, i) => (
                    <div key={i} className="p-3.5 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                      <p className="text-sm font-semibold text-[#111315]">{edu.degree}</p>
                      <p className="text-xs text-[#5C626B] mt-0.5">{edu.institution}</p>
                      {edu.year && <p className="text-[11px] text-[#8B919A] mt-1">{edu.year}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#F7F7F5] border border-dashed border-[#E5E5E0] rounded-md p-6 text-center">
                  <p className="text-xs text-[#5C626B]">No education details added yet.</p>
                </div>
              )}
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-xs font-semibold text-[#5C626B] mb-3">Skills</h4>
              {user.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] text-xs font-medium text-[#111315]"
                    >
                      <Award className="w-3 h-3 text-[#1D4ED8]" />
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="bg-[#F7F7F5] border border-dashed border-[#E5E5E0] rounded-md p-6 text-center">
                  <p className="text-xs text-[#5C626B]">No skills listed yet.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailedInfoCard;
