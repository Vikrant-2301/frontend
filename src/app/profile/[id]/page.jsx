"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import {
  Loader2,
  Link as LinkIcon,
  Linkedin,
  Twitter,
  Github,
  Share2,
  Check,
  MapPin,
  Briefcase,
  GraduationCap,
  Download,
  Mail,
  Globe,
  Layers,
  Building,
  Calendar,
  Image as ImageIcon,
  User,
  Award,
  ExternalLink,
  Phone,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "react-hot-toast";
import Image from "next/image";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

export default function PublicProfilePage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const cvRef = useRef(null);

  useEffect(() => {
    if (id) {
      axios
        .get(`${API_BASE_URL}/auth/public/profile/${id}`)
        .then((res) => setUser(res.data))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("Profile link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCV = async () => {
    if (!cvRef.current) return;
    setDownloading(true);
    const toastId = toast.loading("Generating Professional PDF...");

    try {
      // Wait for images/icons to render
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const canvas = await html2canvas(cvRef.current, {
        scale: 2, // High resolution
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        windowWidth: 794, // Exact A4 width in px (at 96 DPI)
      });

      const imgData = canvas.toDataURL("image/png");

      // Calculate A4 dimensions in mm
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = 210;
      const pdfHeight = 297;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${user.firstName}_${user.lastName}_Resume.pdf`);
      toast.success("Downloaded successfully!", { id: toastId });
    } catch (error) {
      console.error("CV Error:", error);
      toast.error("Failed to generate CV", { id: toastId });
    } finally {
      setDownloading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <Loader2 className="animate-spin w-10 h-10 text-zinc-400" />
      </div>
    );

  if (!user)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 gap-4">
        <h2 className="text-2xl font-bold text-zinc-800">User not found</h2>
        <Button onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 pb-20">
      {/* ================= HIDDEN PROFESSIONAL CV TEMPLATE (A4 ONE PAGE) ================= */}
      <div
        ref={cvRef}
        style={{
          position: "absolute",
          left: "-9999px",
          top: 0,
          width: "210mm",
          height: "297mm", // Fixed A4 Height
          backgroundColor: "white",
          display: "flex",
          fontFamily: "'Inter', sans-serif",
          color: "#1f2937",
          overflow: "hidden",
        }}
      >
        {/* --- LEFT SIDEBAR (Dark Theme) --- */}
        <div
          style={{
            width: "35%",
            backgroundColor: "#1e293b",
            color: "#f3f4f6",
            padding: "40px 25px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Avatar */}
          {user.avatarUrl && (
            <div
              style={{
                width: "130px",
                height: "130px",
                borderRadius: "50%",
                overflow: "hidden",
                margin: "0 auto 30px auto",
                border: "4px solid #334155",
              }}
            >
              <img
                src={user.avatarUrl}
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          )}

          {/* Contact Info */}
          <div style={{ marginBottom: "30px" }}>
            <h3
              style={{
                fontSize: "12px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: "#94a3b8",
                borderBottom: "1px solid #334155",
                paddingBottom: "10px",
                marginBottom: "15px",
              }}
            >
              Contact
            </h3>
            <div
              style={{
                fontSize: "11px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {user.email && (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <span style={{ color: "#60a5fa" }}>
                    <Mail size={14} />
                  </span>
                  <span style={{ wordBreak: "break-all" }}>{user.email}</span>
                </div>
              )}
              {user.phoneNumber && (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <span style={{ color: "#60a5fa" }}>
                    <Phone size={14} />
                  </span>
                  <span>{user.phoneNumber}</span>
                </div>
              )}
              {user.currentLocation && (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <span style={{ color: "#60a5fa" }}>
                    <MapPin size={14} />
                  </span>
                  <span>{user.currentLocation}</span>
                </div>
              )}
              {user.portfolioLink && (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <span style={{ color: "#60a5fa" }}>
                    <Globe size={14} />
                  </span>
                  <span style={{ wordBreak: "break-all" }}>
                    {user.portfolioLink.replace(/(^\w+:|^)\/\//, "")}
                  </span>
                </div>
              )}
              {user.socialLinks?.linkedin && (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <span style={{ color: "#60a5fa" }}>
                    <Linkedin size={14} />
                  </span>
                  <span>LinkedIn Profile</span>
                </div>
              )}
            </div>
          </div>

          {/* Education */}
          <div style={{ marginBottom: "30px" }}>
            <h3
              style={{
                fontSize: "12px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: "#94a3b8",
                borderBottom: "1px solid #334155",
                paddingBottom: "10px",
                marginBottom: "15px",
              }}
            >
              Education
            </h3>
            {user.education && user.education.length > 0 ? (
              user.education.map((edu, i) => (
                <div key={i} style={{ marginBottom: "15px" }}>
                  <p
                    style={{
                      fontWeight: "bold",
                      fontSize: "12px",
                      color: "white",
                      margin: 0,
                    }}
                  >
                    {edu.degree}
                  </p>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "#cbd5e1",
                      margin: "2px 0",
                    }}
                  >
                    {edu.institution}
                  </p>
                  <p style={{ fontSize: "10px", color: "#94a3b8" }}>
                    {edu.year}
                  </p>
                </div>
              ))
            ) : (
              <div style={{ marginBottom: "15px" }}>
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "12px",
                    color: "white",
                    margin: 0,
                  }}
                >
                  Architecture Degree
                </p>
                <p style={{ fontSize: "11px", color: "#cbd5e1" }}>
                  {user.nameOfOrganisation}
                </p>
                <p style={{ fontSize: "10px", color: "#94a3b8" }}>
                  {user.yearOfGraduation}
                </p>
              </div>
            )}
          </div>

          {/* Skills */}
          <div style={{ marginBottom: "30px" }}>
            <h3
              style={{
                fontSize: "12px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: "#94a3b8",
                borderBottom: "1px solid #334155",
                paddingBottom: "10px",
                marginBottom: "15px",
              }}
            >
              Expertise
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {user.skills?.map((skill) => (
                <span
                  key={skill}
                  style={{
                    backgroundColor: "#334155",
                    color: "#e2e8f0",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "10px",
                    fontWeight: "500",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* --- RIGHT MAIN CONTENT (65%) --- */}
        <div
          style={{
            width: "65%",
            padding: "40px 35px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: "30px" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "800",
                textTransform: "uppercase",
                margin: "0 0 6px 0",
                color: "#111827",
                letterSpacing: "-0.5px",
                lineHeight: "1.1",
              }}
            >
              {user.firstName}{" "}
              <span style={{ color: "#3b82f6" }}>{user.lastName}</span>
            </h1>
            <p
              style={{
                fontSize: "14px",
                color: "#4b5563",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "2px",
                margin: 0,
              }}
            >
              {user.professionalTitle || "Architectural Designer"}
            </p>
          </div>

          {/* Profile/Bio */}
          {user.bio && (
            <div style={{ marginBottom: "30px" }}>
              <h3
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  color: "#111827",
                  borderBottom: "2px solid #e5e7eb",
                  paddingBottom: "8px",
                  marginBottom: "10px",
                  letterSpacing: "1px",
                }}
              >
                Profile
              </h3>
              <p
                style={{
                  fontSize: "11px",
                  lineHeight: "1.5",
                  color: "#374151",
                  textAlign: "justify",
                }}
              >
                {user.bio}
              </p>
            </div>
          )}

          {/* Work Experience */}
          <div style={{ marginBottom: "30px", flex: "1" }}>
            <h3
              style={{
                fontSize: "12px",
                fontWeight: "700",
                textTransform: "uppercase",
                color: "#111827",
                borderBottom: "2px solid #e5e7eb",
                paddingBottom: "8px",
                marginBottom: "15px",
                letterSpacing: "1px",
              }}
            >
              Experience
            </h3>
            {user.workExperience && user.workExperience.length > 0 ? (
              user.workExperience.slice(0, 3).map((exp, i) => (
                <div
                  key={i}
                  style={{
                    marginBottom: "20px",
                    position: "relative",
                    paddingLeft: "14px",
                    borderLeft: "2px solid #e5e7eb",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: "-5px",
                      top: "4px",
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: "#3b82f6",
                    }}
                  ></div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: "2px",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "13px",
                        fontWeight: "bold",
                        color: "#111827",
                        margin: 0,
                      }}
                    >
                      {exp.role}
                    </h4>
                    <span
                      style={{
                        fontSize: "10px",
                        color: "#6b7280",
                        backgroundColor: "#f3f4f6",
                        padding: "2px 6px",
                        borderRadius: "4px",
                        fontWeight: "600",
                      }}
                    >
                      {exp.duration}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "#2563eb",
                      fontWeight: "600",
                      margin: "0 0 4px 0",
                    }}
                  >
                    {exp.company}
                  </p>
                  <p
                    style={{
                      fontSize: "10px",
                      color: "#4b5563",
                      lineHeight: "1.4",
                      margin: 0,
                    }}
                  >
                    {exp.description}
                  </p>
                </div>
              ))
            ) : (
              <p
                style={{
                  fontSize: "11px",
                  color: "#9ca3af",
                  fontStyle: "italic",
                }}
              >
                No experience listed.
              </p>
            )}
          </div>

          {/* Selected Projects Portfolio (2-Col Grid) */}
          <div>
            <h3
              style={{
                fontSize: "12px",
                fontWeight: "700",
                textTransform: "uppercase",
                color: "#111827",
                borderBottom: "2px solid #e5e7eb",
                paddingBottom: "8px",
                marginBottom: "15px",
                letterSpacing: "1px",
              }}
            >
              Selected Works
            </h3>
            {user.projects && user.projects.length > 0 ? (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "15px",
                }}
              >
                {user.projects.slice(0, 4).map((proj, i) => (
                  <div
                    key={i}
                    style={{
                      border: "1px solid #e5e7eb",
                      borderRadius: "6px",
                      padding: "8px",
                      backgroundColor: "#f9fafb",
                    }}
                  >
                    {/* Project Image */}
                    {proj.image && (
                      <div
                        style={{
                          width: "100%",
                          height: "80px",
                          borderRadius: "4px",
                          overflow: "hidden",
                          marginBottom: "8px",
                          backgroundColor: "#e5e7eb",
                        }}
                      >
                        <img
                          src={proj.image}
                          alt={proj.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </div>
                    )}

                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "2px",
                        }}
                      >
                        <h4
                          style={{
                            fontSize: "11px",
                            fontWeight: "bold",
                            color: "#111827",
                            margin: 0,
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            textOverflow: "ellipsis",
                            maxWidth: "70%",
                          }}
                        >
                          {proj.title}
                        </h4>
                        <span
                          style={{
                            fontSize: "8px",
                            color: "#6b7280",
                            border: "1px solid #d1d5db",
                            padding: "1px 4px",
                            borderRadius: "3px",
                          }}
                        >
                          {proj.year}
                        </span>
                      </div>
                      <p
                        style={{
                          fontSize: "9px",
                          color: "#2563eb",
                          fontWeight: "600",
                          margin: "0 0 2px 0",
                          textTransform: "uppercase",
                        }}
                      >
                        {proj.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p
                style={{
                  fontSize: "11px",
                  color: "#9ca3af",
                  fontStyle: "italic",
                }}
              >
                No projects listed.
              </p>
            )}
          </div>
        </div>
      </div>
      {/* ================= END CV TEMPLATE ================= */}

      {/* ... (Rest of the existing component: Header, Banner, Tabs) ... */}
      {/* This part remains identical to the previous version */}

      {/* --- HERO BANNER --- */}
      <div className="relative w-full h-72 md:h-96 bg-zinc-900 overflow-hidden">
        {user.bannerUrl ? (
          <Image
            src={user.bannerUrl}
            alt="Banner"
            fill
            className="object-cover opacity-90"
            priority
          />
        ) : (
          <div className="w-full h-full bg-zinc-900 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-zinc-900 to-transparent"></div>
          </div>
        )}
      </div>

      {/* --- PROFILE CONTENT WRAPPER --- */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-24 md:-mt-32">
        {/* HEADER CARD */}
        <div className="bg-white rounded-3xl shadow-xl border border-white/50 backdrop-blur-sm p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-end relative">
          {/* Avatar */}
          <div className="flex-shrink-0 -mt-16 md:-mt-24 mx-auto md:mx-0 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
            <Avatar className="w-32 h-32 md:w-44 md:h-44 border-[6px] border-white shadow-2xl bg-zinc-100 relative">
              <AvatarImage
                src={
                  user.avatarUrl ||
                  `https://avatar.vercel.sh/${user.username || user.email}`
                }
                className="object-cover"
              />
              <AvatarFallback className="text-5xl bg-zinc-100 text-zinc-400 font-bold">
                {user.firstName?.[0] || "U"}
              </AvatarFallback>
            </Avatar>
            {user.isVerified && (
              <div
                className="absolute bottom-3 right-3 bg-blue-600 text-white p-1.5 rounded-full border-[3px] border-white shadow-sm z-10"
                title="Verified"
              >
                <Check size={18} strokeWidth={3} />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight mb-1">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-lg md:text-xl text-zinc-500 font-medium mb-4">
              {user.professionalTitle || "Architect / Designer"}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm font-medium text-zinc-600">
              {user.currentLocation && (
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-zinc-400" />{" "}
                  {user.currentLocation}
                </div>
              )}
              {user.nameOfOrganisation && (
                <div className="flex items-center gap-1.5">
                  <Building size={16} className="text-zinc-400" />{" "}
                  {user.nameOfOrganisation}
                </div>
              )}
              {user.portfolioLink && (
                <a
                  href={user.portfolioLink}
                  target="_blank"
                  className="flex items-center gap-1.5 text-blue-600 hover:underline transition-colors"
                >
                  <Globe size={16} /> Portfolio
                </a>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Button
              onClick={handleDownloadCV}
              disabled={downloading}
              variant="outline"
              className="border-zinc-300 hover:bg-zinc-50 h-11 px-5 font-medium rounded-xl"
            >
              {downloading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Resume
            </Button>
            <Button
              className="bg-zinc-900 hover:bg-zinc-800 h-11 px-6 rounded-xl font-semibold shadow-lg shadow-zinc-900/20"
              asChild
            >
              <a href={`mailto:${user.email}`}>
                <Mail className="w-4 h-4 mr-2" /> Contact
              </a>
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={handleShare}
              className="h-11 w-11 rounded-xl border-zinc-300 text-zinc-500 hover:text-zinc-900"
            >
              {copied ? (
                <Check size={20} className="text-green-600" />
              ) : (
                <Share2 size={20} />
              )}
            </Button>
          </div>
        </div>

        {/* MAIN CONTENT TABS */}
        <div className="mt-10">
          <Tabs defaultValue="portfolio" className="w-full">
            <div className="flex justify-center md:justify-start border-b border-zinc-200 mb-10">
              <TabsList className="bg-transparent h-auto p-0 space-x-10">
                <TabsTrigger
                  value="portfolio"
                  className="rounded-none border-b-[3px] border-transparent data-[state=active]:border-zinc-900 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-1 py-4 text-zinc-500 data-[state=active]:text-zinc-900 font-bold text-base transition-all hover:text-zinc-800"
                >
                  Portfolio
                </TabsTrigger>
                <TabsTrigger
                  value="resume"
                  className="rounded-none border-b-[3px] border-transparent data-[state=active]:border-zinc-900 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-1 py-4 text-zinc-500 data-[state=active]:text-zinc-900 font-bold text-base transition-all hover:text-zinc-800"
                >
                  Resume / CV
                </TabsTrigger>
                <TabsTrigger
                  value="about"
                  className="rounded-none border-b-[3px] border-transparent data-[state=active]:border-zinc-900 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-1 py-4 text-zinc-500 data-[state=active]:text-zinc-900 font-bold text-base transition-all hover:text-zinc-800"
                >
                  About
                </TabsTrigger>
              </TabsList>
            </div>

            {/* --- PORTFOLIO TAB (Enhanced) --- */}
            <TabsContent
              value="portfolio"
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              {user.projects && user.projects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {user.projects.map((project, index) => (
                    <div
                      key={index}
                      className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col h-full"
                    >
                      {/* Project Image */}
                      <div className="aspect-[4/3] relative bg-zinc-100 overflow-hidden">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-zinc-300">
                            <ImageIcon size={32} />
                          </div>
                        )}

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              className="bg-white text-black px-5 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
                            >
                              View Project <ExternalLink size={14} />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                          <h3
                            className="font-bold text-xl text-zinc-900 group-hover:text-blue-600 transition-colors line-clamp-1"
                            title={project.title}
                          >
                            {project.title}
                          </h3>
                          {project.year && (
                            <span className="text-xs font-mono font-medium text-zinc-500 bg-zinc-100 px-2 py-1 rounded-md whitespace-nowrap ml-2">
                              {project.year}
                            </span>
                          )}
                        </div>

                        {project.category && (
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-3">
                            {project.category}
                          </p>
                        )}

                        {project.description && (
                          <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 bg-white rounded-2xl border-2 border-dashed border-zinc-200">
                  <Layers className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-zinc-900">
                    Portfolio Empty
                  </h3>
                  <p className="text-zinc-500 mt-1">No projects added yet.</p>
                </div>
              )}
            </TabsContent>

            {/* --- RESUME TAB (Enhanced Layout) --- */}
            <TabsContent
              value="resume"
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="grid md:grid-cols-12 gap-8 lg:gap-12">
                {/* Left Column: Experience Timeline (8 columns) */}
                <div className="md:col-span-7 lg:col-span-8">
                  <div className="bg-white p-6 md:p-8 rounded-2xl border border-zinc-200 shadow-sm h-full">
                    <h3 className="text-xl font-bold text-zinc-900 mb-8 flex items-center gap-3 pb-4 border-b border-zinc-100">
                      <span className="p-2 bg-blue-50 rounded-lg text-blue-600">
                        <Briefcase size={20} />
                      </span>
                      Work Experience
                    </h3>

                    <div className="space-y-10 pl-2">
                      {user.workExperience && user.workExperience.length > 0 ? (
                        user.workExperience.map((exp, i) => (
                          <div
                            key={i}
                            className="relative pl-8 border-l-2 border-zinc-100 last:border-l-0 group"
                          >
                            {/* Connector Dot */}
                            <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-white bg-zinc-300 group-hover:bg-blue-600 group-hover:scale-125 transition-all duration-300 shadow-sm z-10"></div>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                              <h4 className="font-bold text-xl text-zinc-900">
                                {exp.role}
                              </h4>
                              <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 text-xs font-semibold text-zinc-600 whitespace-nowrap">
                                {exp.duration || "Date N/A"}
                              </span>
                            </div>

                            <div className="text-blue-700 font-medium mb-3 flex items-center gap-2 text-sm">
                              <Building size={14} /> {exp.company}
                            </div>

                            <p className="text-zinc-600 text-sm leading-relaxed bg-zinc-50/50 p-4 rounded-xl border border-zinc-100/50">
                              {exp.description}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-zinc-400 italic">
                            No work experience listed yet.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Education & Skills (4 columns) */}
                <div className="md:col-span-5 lg:col-span-4 space-y-8">
                  {/* Education Card */}
                  <div className="bg-white p-6 md:p-8 rounded-2xl border border-zinc-200 shadow-sm">
                    <h3 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2 pb-3 border-b border-zinc-100">
                      <GraduationCap size={20} className="text-emerald-600" />{" "}
                      Education
                    </h3>
                    <div className="space-y-6">
                      {user.education && user.education.length > 0 ? (
                        user.education.map((edu, i) => (
                          <div
                            key={i}
                            className="relative pl-4 border-l-2 border-emerald-100"
                          >
                            <h4 className="font-bold text-zinc-900 text-sm">
                              {edu.degree || "Degree Name"}
                            </h4>
                            <p className="text-zinc-600 text-xs mt-1 font-medium">
                              {edu.institution}
                            </p>
                            <p className="text-zinc-400 text-xs mt-1">
                              {edu.year}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div className="relative pl-4 border-l-2 border-emerald-100">
                          <h4 className="font-bold text-zinc-900 text-sm">
                            Architecture Degree
                          </h4>
                          <p className="text-zinc-600 text-xs mt-1">
                            {user.nameOfOrganisation || "University"}
                          </p>
                          <p className="text-zinc-400 text-xs mt-1">
                            {user.yearOfGraduation
                              ? `Class of ${user.yearOfGraduation}`
                              : "Year N/A"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Skills Card */}
                  <div className="bg-white p-6 md:p-8 rounded-2xl border border-zinc-200 shadow-sm">
                    <h3 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2 pb-3 border-b border-zinc-100">
                      <Award size={20} className="text-amber-500" /> Skills &
                      Tools
                    </h3>
                    {user.skills && user.skills.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {user.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-semibold text-zinc-700 hover:bg-zinc-100 hover:border-zinc-300 transition-all cursor-default"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-zinc-400 text-sm italic">
                        No skills listed.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* --- ABOUT TAB (Unchanged) --- */}
            <TabsContent
              value="about"
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="bg-white rounded-2xl p-8 md:p-12 border border-zinc-200 shadow-sm max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-6">
                  <div className="p-3 bg-zinc-100 rounded-full text-zinc-800">
                    <User size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-zinc-900">
                      About {user.firstName}
                    </h3>
                    <p className="text-zinc-500 text-sm">
                      Professional Profile & Background
                    </p>
                  </div>
                </div>

                {user.bio ? (
                  <div className="prose prose-zinc prose-lg max-w-none text-zinc-700 leading-relaxed">
                    <p className="whitespace-pre-wrap">{user.bio}</p>
                  </div>
                ) : (
                  <p className="text-zinc-400 italic text-center py-12">
                    No biography provided.
                  </p>
                )}

                <div className="grid sm:grid-cols-2 gap-6 mt-12 pt-12 border-t border-zinc-100">
                  <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100">
                    <h4 className="font-bold text-zinc-900 mb-3 text-sm uppercase tracking-wider text-opacity-70">
                      Languages
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {user.languages && user.languages.length > 0 ? (
                        user.languages.map((lang) => (
                          <span
                            key={lang}
                            className="bg-white px-3 py-1 rounded shadow-sm text-sm text-zinc-600"
                          >
                            {lang}
                          </span>
                        ))
                      ) : (
                        <span className="text-zinc-500 text-sm">
                          English (Default)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100">
                    <h4 className="font-bold text-zinc-900 mb-3 text-sm uppercase tracking-wider text-opacity-70">
                      Interests
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {user.interests && user.interests.length > 0 ? (
                        user.interests.map((int) => (
                          <span
                            key={int}
                            className="bg-white px-3 py-1 rounded shadow-sm text-sm text-zinc-600"
                          >
                            {int}
                          </span>
                        ))
                      ) : (
                        <span className="text-zinc-500 text-sm">
                          Architecture, Design
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Social Links Footer */}
                <div className="mt-12 flex justify-center gap-6">
                  {user.socialLinks?.linkedin && (
                    <a
                      href={user.socialLinks.linkedin}
                      target="_blank"
                      className="text-zinc-400 hover:text-[#0077b5] transition-all hover:scale-110"
                    >
                      <Linkedin size={24} />
                    </a>
                  )}
                  {user.socialLinks?.twitter && (
                    <a
                      href={user.socialLinks.twitter}
                      target="_blank"
                      className="text-zinc-400 hover:text-black transition-all hover:scale-110"
                    >
                      <Twitter size={24} />
                    </a>
                  )}
                  {user.socialLinks?.github && (
                    <a
                      href={user.socialLinks.github}
                      target="_blank"
                      className="text-zinc-400 hover:text-[#333] transition-all hover:scale-110"
                    >
                      <Github size={24} />
                    </a>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
