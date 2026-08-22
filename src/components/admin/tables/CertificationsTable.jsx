// components/admin/tables/CertificationsTable.jsx
"use client";

import React, { useState, useMemo, useRef } from "react";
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
import { toast } from "sonner";
import {
  Search,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Upload,
  Download,
  Eye,
  Copy,
  Check,
  Award,
  Trophy,
  Star,
  Users,
  ShieldCheck,
  Calendar,
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  X,
  FileCheck,
} from "lucide-react";
import * as XLSX from "xlsx";
import api from "@/hooks/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function CertificationsTable({
  certificationsData = [],
  fetchCertifications,
  handleDeleteCertification,
  handleOpenAddCertificationModal,
  handleOpenEditCertificationModal,
  loading,
}) {
  const [deletingCertId, setDeletingCertId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompetition, setSelectedCompetition] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [isUploadingBulk, setIsUploadingBulk] = useState(false);
  const [previewCert, setPreviewCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const fileInputRef = useRef(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  // Extract unique competitions
  const competitionList = useMemo(() => {
    const set = new Set();
    certificationsData.forEach((cert) => {
      if (cert.event) set.add(cert.event);
    });
    return Array.from(set).sort();
  }, [certificationsData]);

  // Summary counts
  const stats = useMemo(() => {
    let total = certificationsData.length;
    let winners = 0;
    let honorableMentions = 0;
    let top50 = 0;
    let participants = 0;

    certificationsData.forEach((c) => {
      if (c.type === "winner") winners++;
      else if (c.type === "honorableMention") honorableMentions++;
      else if (c.type === "top50") top50++;
      else participants++;
    });

    return { total, winners, honorableMentions, top50, participants };
  }, [certificationsData]);

  // Filtering
  const filteredData = useMemo(() => {
    return certificationsData.filter((cert) => {
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !term ||
        cert.name?.toLowerCase().includes(term) ||
        cert.email?.toLowerCase().includes(term) ||
        cert.certificateSerialNumber?.toLowerCase().includes(term) ||
        cert.teamId?.toLowerCase().includes(term) ||
        cert.position?.toLowerCase().includes(term);

      const matchesComp =
        selectedCompetition === "all" || cert.event === selectedCompetition;

      const matchesType =
        selectedType === "all" || cert.type === selectedType;

      return matchesSearch && matchesComp && matchesType;
    });
  }, [certificationsData, searchTerm, selectedCompetition, selectedType]);

  // Paginated Data
  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  // Delete
  const handleDelete = async (certificationId) => {
    if (window.confirm("Are you sure you want to delete this certification?")) {
      try {
        setDeletingCertId(certificationId);
        await handleDeleteCertification(certificationId);
        toast.success("Certification deleted successfully");
        if (fetchCertifications) fetchCertifications();
      } catch (error) {
        toast.error(error.message || "Error deleting certification");
      } finally {
        setDeletingCertId(null);
      }
    }
  };

  // Copy Link
  const handleCopyLink = (serialNumber) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/competitions/get-certificate/${serialNumber}`;
    navigator.clipboard.writeText(url);
    setCopiedId(serialNumber);
    toast.success("Verification URL copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Export to Excel
  const handleExportExcel = () => {
    try {
      const exportRows = filteredData.map((c, i) => ({
        "S.No": i + 1,
        Name: c.name,
        Email: c.email,
        "Certificate ID": c.certificateSerialNumber,
        Competition: c.event || "",
        Type: c.type || "participation",
        Position: c.position || "",
        "Team ID": c.teamId || "",
        "SVG Template": c.svgTemplate || "",
        "Verification Link": `https://www.discoverarch.org/competitions/get-certificate/${c.certificateSerialNumber}`,
      }));

      const ws = XLSX.utils.json_to_sheet(exportRows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Certificates");

      const compName =
        selectedCompetition === "all"
          ? "All-Competitions"
          : selectedCompetition.replace(/[^a-zA-Z0-9]/g, "_");
      XLSX.writeFile(wb, `DiscoverArch_Certificates_${compName}.xlsx`);
      toast.success(`Exported ${exportRows.length} certificates to Excel!`);
    } catch (err) {
      toast.error("Failed to export Excel file");
    }
  };

  // Bulk Upload
  const handleBulkUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        setIsUploadingBulk(true);
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: "binary" });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const rawData = XLSX.utils.sheet_to_json(ws);

        const mappedData = rawData
          .map((row) => {
            const getVal = (keys) => {
              for (const k of keys) {
                if (row[k] !== undefined) return String(row[k]).trim();
                const foundKey = Object.keys(row).find(
                  (dk) => dk.toLowerCase() === k.toLowerCase()
                );
                if (foundKey) return String(row[foundKey]).trim();
              }
              return "";
            };

            return {
              name: getVal(["Name", "Full Name", "Participant Name"]),
              email: getVal(["Email", "Email Address"]),
              certificateSerialNumber: getVal([
                "Certificate Serial Number",
                "Serial Number",
                "Certificate ID",
                "ID",
              ]),
              type: getVal(["Type", "Certificate Type"]) || "participation",
              position: getVal(["Position", "Rank"]),
              event: getVal(["Event", "Competition"]) || "Architopia 2.0",
              teamId: getVal(["Team ID", "Team", "TeamId"]),
              svgTemplate: getVal(["SVG Template", "Template"]),
            };
          })
          .filter((item) => item.name && item.email && item.certificateSerialNumber);

        if (mappedData.length === 0) {
          toast.error(
            "No valid records found in Excel. Please check columns: Name, Email, Serial Number."
          );
          return;
        }

        const response = await api.post("/certifications/upload-bulk", mappedData);
        toast.success(`Successfully uploaded ${response.data.count || mappedData.length} certifications!`);
        if (fetchCertifications) fetchCertifications();
      } catch (error) {
        toast.error(error.message || "Error processing bulk upload");
      } finally {
        setIsUploadingBulk(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsBinaryString(file);
  };

  const getTierBadge = (type, position) => {
    switch (type) {
      case "winner":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 shadow-sm">
            <Trophy className="w-3 h-3 text-amber-600" />
            {position ? `${position} Place` : "Winner"}
          </span>
        );
      case "honorableMention":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-900 border border-purple-300">
            <Award className="w-3 h-3 text-purple-600" />
            Honourable Mention
          </span>
        );
      case "top50":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-300">
            <Star className="w-3 h-3 text-blue-600" />
            Top 50
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            <FileCheck className="w-3 h-3 text-slate-500" />
            Participation
          </span>
        );
    }
  };

  const generatePreviewUrl = (cert) => {
    if (!cert) return "";
    const params = new URLSearchParams({
      name: cert.name,
      certificateId: cert.certificateSerialNumber,
      type: cert.type || "participation",
      event: cert.event || "Architopia 2.0",
    });
    if (cert.position) params.append("position", cert.position);
    if (cert.svgTemplate) params.append("svgTemplate", cert.svgTemplate);
    return `/api/generate-certificate?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      {/* ── Top Metric Cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          {
            label: "Total Certificates",
            count: stats.total,
            icon: Layers,
            bg: "bg-slate-900 text-white",
            border: "border-slate-800",
            iconColor: "text-blue-400",
          },
          {
            label: "Winners",
            count: stats.winners,
            icon: Trophy,
            bg: "bg-amber-50 text-amber-950",
            border: "border-amber-200",
            iconColor: "text-amber-600",
          },
          {
            label: "Honorable Mentions",
            count: stats.honorableMentions,
            icon: Award,
            bg: "bg-purple-50 text-purple-950",
            border: "border-purple-200",
            iconColor: "text-purple-600",
          },
          {
            label: "Top 50 Shortlisted",
            count: stats.top50,
            icon: Star,
            bg: "bg-blue-50 text-blue-950",
            border: "border-blue-200",
            iconColor: "text-blue-600",
          },
          {
            label: "Participants",
            count: stats.participants,
            icon: Users,
            bg: "bg-emerald-50 text-emerald-950",
            border: "border-emerald-200",
            iconColor: "text-emerald-600",
          },
        ].map((card, i) => (
          <div
            key={i}
            className={`p-4 rounded-2xl border ${card.border} ${card.bg} shadow-sm flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
                {card.label}
              </span>
              <card.icon className={`w-4 h-4 ${card.iconColor}`} />
            </div>
            <p className="text-2xl sm:text-3xl font-black tabular-nums">
              {card.count}
            </p>
          </div>
        ))}
      </div>

      {/* ── Main Container ────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        {/* Header toolbar */}
        <div className="p-5 md:p-6 border-b border-gray-100 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
                <FileCheck className="w-6 h-6 text-blue-600" />
                Certificate Management
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                View, filter, edit, preview, and generate certificates across all DiscoverArch competitions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="file"
                accept=".xlsx, .xls, .csv"
                className="hidden"
                ref={fileInputRef}
                onChange={handleBulkUpload}
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploadingBulk}
                variant="outline"
                size="sm"
                className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50 font-semibold gap-1.5"
              >
                {isUploadingBulk ? (
                  <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                ) : (
                  <Upload className="w-4 h-4 text-blue-600" />
                )}
                <span>Import Excel</span>
              </Button>

              <Button
                onClick={handleExportExcel}
                variant="outline"
                size="sm"
                className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50 font-semibold gap-1.5"
              >
                <Download className="w-4 h-4 text-emerald-600" />
                <span>Export Excel</span>
              </Button>

              <Button
                onClick={handleOpenAddCertificationModal}
                size="sm"
                className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold gap-1.5 shadow-sm shadow-blue-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Add Certificate</span>
              </Button>
            </div>
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
            {/* Search */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by recipient name, email, serial number, team..."
                className="pl-9 bg-gray-50/70 border-gray-200 rounded-xl text-sm focus-visible:ring-blue-500"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Competition Filter */}
            <div className="md:col-span-4">
              <select
                value={selectedCompetition}
                onChange={(e) => {
                  setSelectedCompetition(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-10 px-3 text-sm font-medium border border-gray-200 rounded-xl bg-gray-50/70 text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">🏆 All Competitions ({certificationsData.length})</option>
                {competitionList.map((comp) => {
                  const count = certificationsData.filter(
                    (c) => c.event === comp
                  ).length;
                  return (
                    <option key={comp} value={comp}>
                      {comp} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Tier / Type Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-10 px-3 text-sm font-medium border border-gray-200 rounded-xl bg-gray-50/70 text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">🎖️ All Award Tiers</option>
                <option value="winner">🥇 Winners</option>
                <option value="honorableMention">🎖️ Honourable Mention</option>
                <option value="top50">⭐ Top 50</option>
                <option value="participation">📜 Participation</option>
              </select>
            </div>
          </div>

          {/* Quick Active Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Showing {filteredData.length} records:
            </span>
            {selectedCompetition !== "all" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                <span>Event: {selectedCompetition}</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-blue-900"
                  onClick={() => setSelectedCompetition("all")}
                />
              </span>
            )}
            {selectedType !== "all" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                <span>Tier: {selectedType}</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-purple-900"
                  onClick={() => setSelectedType("all")}
                />
              </span>
            )}
            {searchTerm && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                <span>Query: "{searchTerm}"</span>
                <X
                  className="w-3 h-3 cursor-pointer hover:text-amber-950"
                  onClick={() => setSearchTerm("")}
                />
              </span>
            )}
          </div>
        </div>

        {/* ── Table Content ────────────────────────────────────────── */}
        {loading ? (
          <div className="p-16 flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
            <p className="text-sm font-medium text-gray-500">
              Loading certificates from database...
            </p>
          </div>
        ) : filteredData.length === 0 ? (
          <div className="text-center py-16 px-4 bg-gray-50/50">
            <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-900 font-bold text-base">
              No matching certificates found
            </p>
            <p className="text-gray-500 text-xs mt-1 max-w-sm mx-auto">
              Try adjusting your search terms or filters above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table className="w-full min-w-[900px]">
              <TableHeader className="bg-gray-50/80 border-b border-gray-200/80">
                <TableRow>
                  <TableHead className="w-[60px] text-xs font-bold text-gray-700 uppercase tracking-wider pl-6">
                    #
                  </TableHead>
                  <TableHead className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Recipient
                  </TableHead>
                  <TableHead className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Certificate ID
                  </TableHead>
                  <TableHead className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Competition
                  </TableHead>
                  <TableHead className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Status / Tier
                  </TableHead>
                  <TableHead className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Team ID
                  </TableHead>
                  <TableHead className="text-xs font-bold text-gray-700 uppercase tracking-wider text-right pr-6">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((cert, index) => {
                  const globalIdx = (currentPage - 1) * pageSize + index + 1;
                  const initial = cert.name ? cert.name.charAt(0).toUpperCase() : "?";

                  return (
                    <TableRow
                      key={cert._id || cert.certificateSerialNumber || index}
                      className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors group"
                    >
                      {/* S.No */}
                      <TableCell className="pl-6 text-xs text-gray-400 font-mono">
                        {globalIdx}
                      </TableCell>

                      {/* Recipient */}
                      <TableCell className="py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold text-xs shadow-sm flex-shrink-0">
                            {initial}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">
                              {cert.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              {cert.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Certificate ID */}
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200 select-all">
                            {cert.certificateSerialNumber}
                          </span>
                          <button
                            onClick={() => handleCopyLink(cert.certificateSerialNumber)}
                            className="p-1 text-gray-400 hover:text-blue-600 rounded hover:bg-blue-50 transition-colors"
                            title="Copy Verification Link"
                          >
                            {copiedId === cert.certificateSerialNumber ? (
                              <Check className="w-3.5 h-3.5 text-green-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </TableCell>

                      {/* Event */}
                      <TableCell>
                        <span className="text-xs font-semibold text-gray-700 bg-gray-100/80 px-2.5 py-1 rounded-lg border border-gray-200">
                          {cert.event || "The Social Hub"}
                        </span>
                      </TableCell>

                      {/* Status / Tier */}
                      <TableCell>
                        {getTierBadge(cert.type, cert.position)}
                      </TableCell>

                      {/* Team ID */}
                      <TableCell>
                        <span className="text-xs text-gray-500 font-mono">
                          {cert.teamId || "—"}
                        </span>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="text-right pr-6">
                        <div className="flex items-center justify-end gap-1">
                          {/* Live Preview Button */}
                          <button
                            onClick={() => setPreviewCert(cert)}
                            className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Preview Certificate"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* External Link Button */}
                          <a
                            href={`/competitions/get-certificate/${cert.certificateSerialNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Open Public Certificate Page"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>

                          {/* Edit Button */}
                          <button
                            onClick={() => handleOpenEditCertificationModal(cert)}
                            className="p-1.5 text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                            title="Edit Details"
                          >
                            <Edit className="w-4 h-4" />
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => handleDelete(cert._id)}
                            disabled={deletingCertId === cert._id}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                            title="Delete"
                          >
                            {deletingCertId === cert._id ? (
                              <RefreshCw className="w-4 h-4 animate-spin text-red-600" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}

        {/* ── Pagination Footer ────────────────────────────────────── */}
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2 py-1 border border-gray-200 rounded-lg bg-gray-50 text-gray-800 font-medium outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span className="text-gray-400">|</span>
            <span>
              Showing {Math.min((currentPage - 1) * pageSize + 1, filteredData.length)} to{" "}
              {Math.min(currentPage * pageSize, filteredData.length)} of{" "}
              {filteredData.length} records
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0 rounded-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="font-semibold text-gray-800 px-2">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage >= totalPages}
              className="h-8 w-8 p-0 rounded-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* ── Live Certificate Preview Modal ───────────────────────── */}
      <Dialog
        open={!!previewCert}
        onOpenChange={(open) => {
          if (!open) setPreviewCert(null);
        }}
      >
        <DialogContent className="max-w-[95vw] lg:max-w-4xl p-0 overflow-hidden bg-slate-950 text-white border-slate-800 rounded-2xl">
          <DialogHeader className="p-5 border-b border-slate-800/80 bg-slate-900/50 flex flex-row items-center justify-between">
            <DialogTitle className="text-base font-bold flex items-center gap-2 text-white">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              Certificate Preview: {previewCert?.name}
            </DialogTitle>
          </DialogHeader>

          {previewCert && (
            <div className="p-6 space-y-6">
              {/* SVG Preview Container */}
              <div className="relative rounded-xl overflow-hidden bg-white shadow-2xl border border-slate-800 p-2 max-h-[50vh] flex items-center justify-center">
                <img
                  src={generatePreviewUrl(previewCert)}
                  alt={`Certificate for ${previewCert.name}`}
                  className="max-h-[46vh] w-auto object-contain rounded-lg shadow"
                />
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Recipient
                  </p>
                  <p className="font-bold text-slate-200">{previewCert.name}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 truncate">{previewCert.email}</p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Certificate ID
                  </p>
                  <p className="font-mono font-bold text-blue-400">
                    {previewCert.certificateSerialNumber}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Team: {previewCert.teamId || "N/A"}</p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Competition
                  </p>
                  <p className="font-bold text-slate-200">{previewCert.event}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Template: {previewCert.svgTemplate || "Default"}</p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Award Tier
                  </p>
                  <p className="font-bold text-amber-400 capitalize">
                    {previewCert.type} {previewCert.position && `(${previewCert.position})`}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Includes QR Code</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => handleCopyLink(previewCert.certificateSerialNumber)}
                  className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Verification URL</span>
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => {
                      const url = generatePreviewUrl(previewCert);
                      window.open(url, "_blank");
                    }}
                    variant="outline"
                    className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Raw SVG</span>
                  </Button>

                  <Button
                    onClick={() => {
                      window.open(
                        `/competitions/get-certificate/${previewCert.certificateSerialNumber}`,
                        "_blank"
                      );
                    }}
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Public View</span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CertificationsTable;
