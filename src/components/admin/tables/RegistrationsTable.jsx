// src/components/admin/tables/RegistrationsTable.jsx
"use client";
import React, { useState, useMemo } from "react";
import {
  Users as TeamIcon, Mail, Phone, Calendar,
  GraduationCap, Building, CreditCard, BadgeCheck, User, Trophy, Eye, Copy, Globe,
} from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import DataTableShell from "./DataTableShell";

function RegistrationsTable({ registrationsData = [], onViewTeam, loading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedReg, setSelectedReg] = useState(null);

  const normalize = (v) => String(v || "").toLowerCase();

  const getCompName = (reg) =>
    reg.competitionName ||
    reg.raw?.["Competition Name"] ||
    reg.raw?.Competition ||
    reg.raw?.competitionName ||
    "";

  const teamCount = useMemo(
    () => registrationsData.filter((r) => r.registrationType === "team").length,
    [registrationsData]
  );
  const soloCount = useMemo(
    () => registrationsData.filter((r) => r.registrationType === "individual").length,
    [registrationsData]
  );

  const filteredData = useMemo(() => {
    const term = normalize(searchTerm);
    return registrationsData.filter((reg) => {
      const matchSearch =
        !term ||
        normalize(reg.fullName).includes(term) ||
        normalize(reg.email).includes(term) ||
        normalize(reg.paymentId).includes(term) ||
        normalize(reg.phoneNumber).includes(term) ||
        normalize(reg.collegeName).includes(term) ||
        normalize(reg.archicode).includes(term) ||
        normalize(getCompName(reg)).includes(term);
      const matchType =
        filterType === "all" ||
        (filterType === "team" && reg.registrationType === "team") ||
        (filterType === "individual" && reg.registrationType === "individual");
      return matchSearch && matchType;
    });
  }, [registrationsData, searchTerm, filterType]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  const exportToExcel = () => {
    const exportData = filteredData.map((reg, i) => {
      const base = {
        "S.No": i + 1,
        Competition: getCompName(reg) || "N/A",
        "Payment ID": reg.paymentId || "N/A",
        Archicode: reg.archicode || "N/A",
        Type: reg.registrationType,
        College: reg.collegeName,
        Course: `${reg.course || ""} ${reg.academicYear ? `(${reg.academicYear})` : ""}`.trim(),
        "Participant Name": reg.fullName,
        Email: reg.email,
        Phone: reg.phoneNumber,
        "Registration Date": reg.createdAt ? new Date(reg.createdAt).toLocaleDateString() : "N/A",
      };
      if (reg.registrationType === "team" && reg.teamMembers) {
        base["Team Members"] = reg.teamMembers.map((m) => `${m.name} (${m.email})`).join("; ");
      }
      return base;
    });
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Registrations");
    XLSX.writeFile(wb, `registrations_export_${new Date().toISOString().split("T")[0]}.xlsx`);
  };

  return (
    <>
    <DataTableShell
      title="Competition Registrations"
      subtitle={`${registrationsData.length} total entries (${teamCount} teams, ${soloCount} individual)`}
      icon={BadgeCheck}
      onExport={exportToExcel}
      filterTabs={[
        { key: "all", label: "All", count: registrationsData.length },
        { key: "individual", label: "Individual", count: soloCount },
        { key: "team", label: "Teams", count: teamCount },
      ]}
      activeTab={filterType}
      onTabChange={(k) => {
        setFilterType(k);
        setCurrentPage(1);
      }}
      searchValue={searchTerm}
      onSearchChange={(v) => {
        setSearchTerm(v);
        setCurrentPage(1);
      }}
      searchPlaceholder="Search name, email, payment ID, college, archicode…"
      page={safePage}
      totalPages={totalPages}
      totalItems={filteredData.length}
      pageSize={pageSize}
      onPageChange={setCurrentPage}
      onPageSizeChange={(sz) => {
        setPageSize(sz);
        setCurrentPage(1);
      }}
      loading={loading}
      emptyIcon={BadgeCheck}
      emptyTitle="No registrations found"
      emptyDescription="Try adjusting your search query or registration type filter."
    >
      <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E5E0] bg-[#F7F7F5]">
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Participant</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Competition</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Institution</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Payment / code</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Type</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Date</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B] text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F1EC]">
              {paginatedData.map((reg, idx) => (
                <tr key={reg._id || idx} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-4 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate max-w-[200px]">{reg.fullName}</p>
                      <p className="text-xs text-gray-500 truncate max-w-[200px]">{reg.email}</p>
                      {reg.phoneNumber && reg.phoneNumber !== "N/A" && (
                        <p className="text-[11px] text-gray-400">{reg.phoneNumber}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold">
                      <Trophy className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate max-w-[160px]">{getCompName(reg) || "—"}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-xs font-semibold text-gray-800 truncate max-w-[200px]">{reg.collegeName || "—"}</p>
                    <p className="text-[11px] text-gray-400 truncate max-w-[200px]">
                      {reg.course && reg.course !== "N/A" ? reg.course : ""}
                      {reg.academicYear && reg.academicYear !== "N/A" ? ` • ${reg.academicYear}` : ""}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-xs font-mono font-semibold text-gray-700 truncate max-w-[150px]">
                      {reg.paymentId || "—"}
                    </p>
                    {reg.archicode && (
                      <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {reg.archicode}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border capitalize ${
                        reg.registrationType === "team"
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : "bg-gray-100 text-gray-700 border-gray-200"
                      }`}
                    >
                      {reg.registrationType === "team" ? (
                        <TeamIcon className="w-3 h-3" />
                      ) : (
                        <User className="w-3 h-3" />
                      )}
                      {reg.registrationType}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                    {reg.createdAt
                      ? new Date(reg.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "2-digit",
                        })
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setSelectedReg(reg)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
                        title="View registration details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {reg.registrationType === "team" && reg.teamMembers?.length > 0 && (
                        <button
                          onClick={() => onViewTeam?.(reg.teamMembers)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition-colors"
                        >
                          <TeamIcon className="w-3.5 h-3.5" />
                          {reg.teamMembers.length}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Cards */}
        <div className="lg:hidden divide-y divide-gray-100">
          {paginatedData.map((reg, idx) => (
            <div key={reg._id || idx} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">{reg.fullName}</p>
                  <p className="text-xs text-gray-500 truncate flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3 flex-shrink-0" /> {reg.email}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize flex-shrink-0 ${
                    reg.registrationType === "team"
                      ? "bg-purple-50 text-purple-700 border-purple-200"
                      : "bg-gray-100 text-gray-700 border-gray-200"
                  }`}
                >
                  {reg.registrationType}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-600">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-semibold">
                  <Trophy className="w-3 h-3" /> {getCompName(reg) || "—"}
                </span>
                {reg.collegeName && reg.collegeName !== "N/A" && (
                  <span className="inline-flex items-center gap-1">
                    <Building className="w-3 h-3 text-gray-400" /> {reg.collegeName}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-gray-500">
                <div className="flex flex-wrap items-center gap-3">
                  {reg.phoneNumber && reg.phoneNumber !== "N/A" && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3 h-3" /> {reg.phoneNumber}
                    </span>
                  )}
                  {reg.paymentId && reg.paymentId !== "N/A" && (
                    <span className="inline-flex items-center gap-1 font-mono">
                      <CreditCard className="w-3 h-3" /> {reg.paymentId}
                    </span>
                  )}
                  {reg.createdAt && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(reg.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setSelectedReg(reg)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700 font-bold"
                  >
                    <Eye className="w-3 h-3" /> Details
                  </button>
                  {reg.registrationType === "team" && reg.teamMembers?.length > 0 && (
                    <button
                      onClick={() => onViewTeam?.(reg.teamMembers)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 font-bold"
                    >
                      <TeamIcon className="w-3 h-3" /> Team ({reg.teamMembers.length})
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DataTableShell>

    {/* View Registration Details Modal */}
    <Dialog open={Boolean(selectedReg)} onOpenChange={(open) => !open && setSelectedReg(null)}>
      <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-xl max-h-[88vh] rounded-lg border border-[#E5E5E0] p-0 overflow-hidden flex flex-col bg-white">
        <DialogHeader className="sr-only">
          <DialogTitle>Registration Details</DialogTitle>
        </DialogHeader>
        {selectedReg && (
          <>
            <div className="px-5 py-4 border-b border-[#E5E5E0] bg-[#F7F7F5]/60 flex items-start justify-between gap-3 pr-10">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1D4ED8]/10 text-[#1D4ED8] text-[11px] font-medium">
                    <Trophy className="w-3 h-3" /> {getCompName(selectedReg) || "Competition"}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-white border border-[#E5E5E0] text-[#5C626B] capitalize">
                    {selectedReg.registrationType}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#111315] truncate">{selectedReg.fullName}</h3>
                <p className="text-xs text-[#5C626B] truncate">{selectedReg.email}</p>
              </div>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                  <p className="text-[11px] text-[#5C626B]">Payment / reference ID</p>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <p className="text-xs font-mono font-semibold text-[#111315] truncate">{selectedReg.paymentId || "N/A"}</p>
                    {selectedReg.paymentId && selectedReg.paymentId !== "N/A" && (
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(selectedReg.paymentId);
                          toast.success("Payment ID copied");
                        }}
                        className="p-1 rounded hover:bg-[#E5E5E0]/60 text-[#5C626B]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                  <p className="text-[11px] text-[#5C626B]">Archicode & date</p>
                  <p className="text-xs font-semibold text-[#111315] mt-0.5">
                    {selectedReg.archicode || "—"} •{" "}
                    {selectedReg.createdAt ? new Date(selectedReg.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                  </p>
                </div>

                <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                  <p className="text-[11px] text-[#5C626B]">Phone</p>
                  <p className="text-xs font-semibold text-[#111315] mt-0.5">{selectedReg.phoneNumber || "—"}</p>
                </div>
                <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                  <p className="text-[11px] text-[#5C626B]">Institution</p>
                  <p className="text-xs font-semibold text-[#111315] mt-0.5 truncate">{selectedReg.collegeName || "—"}</p>
                </div>
                <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                  <p className="text-[11px] text-[#5C626B]">Course & year</p>
                  <p className="text-xs font-semibold text-[#111315] mt-0.5">
                    {selectedReg.course || "—"} {selectedReg.academicYear && selectedReg.academicYear !== "N/A" ? `(${selectedReg.academicYear})` : ""}
                  </p>
                </div>
                <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0]">
                  <p className="text-[11px] text-[#5C626B]">Nationality</p>
                  <p className="text-xs font-semibold text-[#111315] mt-0.5">{selectedReg.nationality || "—"}</p>
                </div>
              </div>

              {selectedReg.registrationType === "team" && selectedReg.teamMembers?.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#E5E5E0]">
                  <p className="text-xs font-semibold text-[#5C626B]">
                    Team members ({selectedReg.teamMembers.length})
                  </p>
                  <div className="space-y-1.5">
                    {selectedReg.teamMembers.map((m, i) => (
                      <div key={i} className="p-2.5 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <p className="font-semibold text-[#111315] truncate">{m.name}</p>
                          <p className="text-[11px] text-[#5C626B] truncate">{m.email}</p>
                        </div>
                        <span className="text-[11px] font-medium text-[#5C626B] bg-white px-2 py-0.5 rounded border border-[#E5E5E0] flex-shrink-0">
                          {m.college || m.role || "Member"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-[#E5E5E0] bg-[#F7F7F5]/60 flex justify-end">
              <button
                onClick={() => setSelectedReg(null)}
                className="px-3.5 py-1.5 rounded-md border border-[#E5E5E0] bg-white hover:bg-[#F7F7F5] text-xs font-medium text-[#111315]"
              >
                Close
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
    </>
  );
}

export default RegistrationsTable;
