"use client";

import React from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const InfoItem = ({ icon, label, value, isLink = false }) => (
  <div className="flex items-start py-3">
    <div className="flex items-center gap-4">
      <div className="p-2 bg-gray-100 rounded-md text-gray-600">{icon}</div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {label}
        </p>
        {value ? (
          isLink ? (
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 break-all hover:underline"
            >
              {value.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          ) : (
            <p className="font-semibold text-gray-800 break-words">{value}</p>
          )
        ) : (
          <p className="text-gray-400 italic text-sm">Not provided</p>
        )}
      </div>
    </div>
  </div>
);

const DetailedInfoCard = ({ user, onEdit }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header Actions */}
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h3 className="text-lg font-bold text-gray-900">Profile Details</h3>
        <Button variant="outline" size="sm" onClick={onEdit} className="gap-2">
          <Pencil size={14} />
          <span>Edit Profile</span>
        </Button>
      </div>

      <div className="p-6">
        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="about">About & Contact</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="resume">Resume / CV</TabsTrigger>
          </TabsList>

          {/* --- TAB 1: ABOUT & CONTACT --- */}
          <TabsContent
            value="about"
            className="space-y-8 animate-in fade-in-50"
          >
            {/* Bio Section */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <User size={16} /> Biography
              </h4>
              {user.bio ? (
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {user.bio}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">
                  No biography added yet.
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
              <div className="space-y-1">
                <InfoItem
                  icon={<User size={18} />}
                  label="Full Name"
                  value={`${user.firstName} ${user.lastName}`}
                />
                <InfoItem
                  icon={<Mail size={18} />}
                  label="Email"
                  value={user.email}
                />
                <InfoItem
                  icon={<Phone size={18} />}
                  label="Phone"
                  value={user.phoneNumber}
                />
                <InfoItem
                  icon={<MapPin size={18} />}
                  label="Location"
                  value={user.currentLocation}
                />
              </div>
              <div className="space-y-1">
                <InfoItem
                  icon={<Briefcase size={18} />}
                  label="Title"
                  value={user.professionalTitle}
                />
                <InfoItem
                  icon={<Building size={18} />}
                  label="Organization"
                  value={user.nameOfOrganisation}
                />
                <InfoItem
                  icon={<GraduationCap size={18} />}
                  label="Graduation Year"
                  value={user.yearOfGraduation}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
                Social & Links
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                <InfoItem
                  icon={<LinkIcon size={18} />}
                  label="Portfolio Website"
                  value={user.portfolioLink}
                  isLink
                />
                <InfoItem
                  icon={<Linkedin size={18} />}
                  label="LinkedIn"
                  value={user.socialLinks?.linkedin}
                  isLink
                />
                <InfoItem
                  icon={<Twitter size={18} />}
                  label="Twitter / X"
                  value={user.socialLinks?.twitter}
                  isLink
                />
                <InfoItem
                  icon={<Github size={18} />}
                  label="GitHub"
                  value={user.socialLinks?.github}
                  isLink
                />
              </div>
            </div>
          </TabsContent>

          {/* --- TAB 2: PORTFOLIO --- */}
          <TabsContent value="portfolio" className="animate-in fade-in-50">
            {user.projects?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {user.projects.map((proj, i) => (
                  <div
                    key={i}
                    className="group border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-lg transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="aspect-video bg-gray-100 relative overflow-hidden">
                      {proj.image ? (
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-gray-300">
                          <ImageIcon size={32} />
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h4
                          className="font-bold text-gray-900 line-clamp-1"
                          title={proj.title}
                        >
                          {proj.title}
                        </h4>
                        {proj.year && (
                          <Badge variant="secondary" className="text-[10px]">
                            {proj.year}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                        {proj.category}
                      </p>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-grow">
                        {proj.description}
                      </p>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto text-sm font-semibold flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                          View Project <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                <Layers className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Portfolio Empty
                </h3>
                <p className="text-gray-500 mb-4">
                  Showcase your best work here.
                </p>
                <Button variant="outline" onClick={onEdit}>
                  Add Project
                </Button>
              </div>
            )}
          </TabsContent>

          {/* --- TAB 3: RESUME --- */}
          <TabsContent
            value="resume"
            className="animate-in fade-in-50 space-y-8"
          >
            {/* Work Experience */}
            <div>
              <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-100">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Briefcase size={18} />
                </div>
                <h4 className="font-bold text-gray-800 text-lg">
                  Work Experience
                </h4>
              </div>

              {user.workExperience?.length > 0 ? (
                <div className="space-y-6 pl-2">
                  {user.workExperience.map((exp, i) => (
                    <div
                      key={i}
                      className="relative border-l-2 border-gray-200 pl-6 pb-2 last:pb-0"
                    >
                      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-white bg-blue-500 shadow-sm"></div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-1">
                        <h5 className="font-bold text-gray-900 text-base">
                          {exp.role}
                        </h5>
                        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-blue-600 mb-2 flex items-center gap-1">
                        <Building size={12} /> {exp.company}
                      </p>
                      {exp.description && (
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">
                  No work experience added yet.
                </p>
              )}
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-100">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                  <GraduationCap size={18} />
                </div>
                <h4 className="font-bold text-gray-800 text-lg">Education</h4>
              </div>

              {user.education?.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {user.education.map((edu, i) => (
                    <div
                      key={i}
                      className="p-4 border border-gray-200 rounded-xl bg-gray-50/50 hover:bg-white hover:shadow-sm transition-all"
                    >
                      <h5 className="font-bold text-gray-900">{edu.degree}</h5>
                      <p className="text-sm text-gray-600 mt-1">
                        {edu.institution}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 font-medium">
                        <span className="bg-white border px-2 py-1 rounded-md">
                          {edu.year}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">
                  No education details added yet.
                </p>
              )}
            </div>

            {/* Skills */}
            <div>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                  <Award size={18} />
                </div>
                <h4 className="font-bold text-gray-800 text-lg">
                  Skills & Expertise
                </h4>
              </div>
              {user.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">
                  No skills listed.
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DetailedInfoCard;
