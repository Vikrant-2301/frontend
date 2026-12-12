// src/components/admin/tables/RegistrationsTable.jsx
"use client";
import React, { useState } from "react";
import {
  Search, Users as TeamIcon, Mail, Phone, Calendar,
  GraduationCap, Building, CreditCard, Download,
  ChevronLeft, ChevronRight, BadgeCheck, User, Trophy,
} from "lucide-react";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";

function RegistrationsTable({ registrationsData, onViewTeam, loading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const normalize = (v) => String(v || "").toLowerCase();

  const getCompName = (reg) =>
    reg.competitionName ||
    reg.raw?.["Competition Name"] ||
    reg.raw?.Competition ||
    reg.raw?.competitionName ||
    "";

  const filteredData = registrationsData.filter((reg) => {
    const term = normalize(searchTerm);
    const matchSearch =
      normalize(reg.fullName).includes(term) ||
      normalize(reg.email).includes(term) ||
      normalize(reg.paymentId).includes(term) ||
      normalize(reg.phoneNumber).includes(term) ||
      normalize(reg.collegeName).includes(term) ||
      normalize(getCompName(reg)).includes(term);
    const matchType =
      filterType === "all" ||
      (filterType === "team" && reg.registrationType === "team") ||
      (filterType === "individual" && reg.registrationType === "individual");
    return matchSearch && matchType;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const exportToExcel = () => {
    const exportData = filteredData.map((reg, i) => {
      const base = {
        "S.No": i + 1,
        Competition: getCompName(reg) || "N/A",
        "Payment ID": reg.paymentId || "N/A",
        Type: reg.registrationType,
        College: reg.collegeName,
        Course: `${reg.course} (${reg.academicYear})`,
        "Participant Name": reg.fullName,
        Email: reg.email,
        Phone: reg.phoneNumber,
        "Registration Date": new Date(reg.createdAt).toLocaleDateString(),
      };
      if (reg.registrationType === "team" && reg.teamMembers) {
        base["Team Members"] = reg.teamMembers.map((m) => `${m.name} (${m.email})`).join("; ");
      }
      return base;
    });
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Registrations");
    XLSX.writeFile(wb, "registrations_export.xlsx");
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-24 bg-white rounded-2xl animate-pulse border border-gray-100" />
        ))}
      </div>
    );
  }

  const teamRegs = registrationsData.filter((r) => r.registrationType === "team");
  const teamCount = teamRegs.length;
  const indivCount = registrationsData.filter((r) => r.registrationType === "individual").length;
  const teamPeopleCount = teamRegs.reduce(
    (sum, r) => sum + (Array.isArray(r.teamMembers) && r.teamMembers.length > 0 ? r.teamMembers.length : 1),
    0
  );
  const totalPeople = registrationsData.reduce(
    (sum, r) =>
      sum +
      (r.registrationType === "team" && Array.isArray(r.teamMembers) && r.teamMembers.length > 0
        ? r.teamMembers.length
        : 1),
    0
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-xl font-black text-gray-900 tracking-tight">Registrations</h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
              <TeamIcon className="w-3.5 h-3.5" />
              {totalPeople} total people
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-0.5">
            {registrationsData.length} entries · {teamCount} teams ({teamPeopleCount} people) · {indivCount} individuals
          </p>
        </div>
        <button
          onClick={exportToExcel}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl transition-colors shadow-sm w-fit"
        >
          <Download className="w-4 h-4" /> Export Excel
        </button>
      </div>

      {/* Filters */}
      <div
        className="bg-white rounded-2xl border border-gray-100 p-3 flex flex-col sm:flex-row sm:items-center gap-3"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
      >
        <div className="flex items-center gap-1 flex-wrap">
          {[
            { key: "all", label: "All", count: registrationsData.length },
            { key: "individual", label: "Individual", count: indivCount },
            { key: "team", label: "Team", count: teamCount },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => { setFilterType(f.key); setCurrentPage(1); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterType === f.key
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              {f.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                filterType === f.key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
              }`}>{f.count}</span>
            </button>
          ))}
        </div>
        <div className="relative sm:ml-auto w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search name, college, payment…"
            className="pl-8 pr-4 h-9 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-56"
          />
        </div>
      </div>

      {/* Table — desktop / Cards — mobile */}
      <div
        className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
      >
        {paginatedData.length > 0 ? (
          <>
            {/* ── Desktop Table ── */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider w-10">#</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Payment</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Participant(s)</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Institute</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginatedData.map((reg, index) => (
                    <motion.tr
                      key={reg._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-blue-50/20 transition-colors align-top"
                    >
                      {/* Serial */}
                      <td className="px-5 py-4 text-xs font-medium text-gray-400">
                        {startIndex + index + 1}
                      </td>

                      {/* Payment ID */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 bg-gray-100 w-fit px-2.5 py-1 rounded-lg font-mono text-[10px] text-gray-600 mb-1">
                          <CreditCard className="w-3 h-3 flex-shrink-0" />
                          {reg.paymentId || "N/A"}
                        </div>
                        {reg.source === "mongodb-failedregistration" && (
                          <span className="inline-block mb-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-red-50 text-red-700 border border-red-200">
                            Failed Sync
                          </span>
                        )}
                        {reg.source === "google-sheet" && (
                          <span className="inline-block mb-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
                            Google Sheet
                          </span>
                        )}
                        {reg.source === "architopia-archive" && (
                          <span className="inline-block mb-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">
                            Archive JSON
                          </span>
                        )}
                        {reg.source === "backend-legacy" && (
                          <span className="inline-block mb-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 border border-purple-200">
                            Backend Legacy
                          </span>
                        )}
                        <p className="text-[10px] text-gray-400">
                          {new Date(reg.createdAt).toLocaleDateString()}
                        </p>
                      </td>

                      {/* Participants */}
                      <td className="px-5 py-4">
                        {reg.registrationType === "team" && reg.teamMembers?.length > 0 ? (
                          <div className="space-y-2">
                            {reg.teamMembers.map((member, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-[9px] font-bold text-blue-700 flex-shrink-0 mt-0.5">
                                  {idx + 1}
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-gray-900 leading-tight">{member.name || "Unknown"}</p>
                                  <div className="flex flex-wrap gap-x-3 mt-0.5">
                                    <span className="flex items-center gap-1 text-[10px] text-gray-400">
                                      <Mail className="w-2.5 h-2.5" /> {member.email || "N/A"}
                                    </span>
                                    <span className="flex items-center gap-1 text-[10px] text-gray-400">
                                      <Phone className="w-2.5 h-2.5" /> {member.phone || "N/A"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-200 flex items-center justify-center flex-shrink-0">
                                <User className="w-3.5 h-3.5 text-emerald-700" />
                              </div>
                              <p className="text-sm font-bold text-gray-900">{reg.fullName}</p>
                            </div>
                            <div className="ml-9 space-y-0.5">
                              <span className="flex items-center gap-1.5 text-xs text-gray-400">
                                <Mail className="w-3 h-3" /> {reg.email}
                              </span>
                              <span className="flex items-center gap-1.5 text-xs text-gray-400">
                                <Phone className="w-3 h-3" /> {reg.phoneNumber}
                              </span>
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Institute */}
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-2">
                          <Building className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-gray-800 leading-tight">{reg.collegeName || "N/A"}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <GraduationCap className="w-3 h-3 text-gray-400" />
                              <span className="text-[10px] text-gray-400 font-medium">{reg.course} · {reg.academicYear}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Type & Competition badge */}
                      <td className="px-5 py-4">
                        <div className="flex flex-col items-start gap-1.5">
                          {reg.registrationType === "team" ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-bold bg-blue-50 text-blue-700 border-blue-200">
                              <TeamIcon className="w-3 h-3" /> Team
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-bold bg-emerald-50 text-emerald-700 border-emerald-200">
                              <BadgeCheck className="w-3 h-3" /> Individual
                            </span>
                          )}
                          {getCompName(reg) && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 max-w-[180px] truncate" title={getCompName(reg)}>
                              <Trophy className="w-2.5 h-2.5 text-amber-500 flex-shrink-0" />
                              <span className="truncate">{getCompName(reg)}</span>
                            </span>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ── Mobile Cards ── */}
            <div className="sm:hidden divide-y divide-gray-100">
              {paginatedData.map((reg, index) => (
                <motion.div
                  key={reg._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="p-4 space-y-3"
                >
                  {/* Top row: index + type + date */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400">#{startIndex + index + 1}</span>
                    <div className="flex items-center gap-2">
                      {reg.registrationType === "team" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-bold bg-blue-50 text-blue-700 border-blue-200">
                          <TeamIcon className="w-2.5 h-2.5" /> Team
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-bold bg-emerald-50 text-emerald-700 border-emerald-200">
                          <BadgeCheck className="w-2.5 h-2.5" /> Individual
                        </span>
                      )}
                      <span className="text-[10px] text-gray-400">{new Date(reg.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Competition badge on mobile */}
                  {getCompName(reg) && (
                    <div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        <Trophy className="w-2.5 h-2.5 text-amber-500 flex-shrink-0" />
                        {getCompName(reg)}
                      </span>
                    </div>
                  )}

                  {/* Participant name */}
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{reg.fullName}</p>
                    <div className="flex flex-col gap-0.5 mt-1">
                      <span className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Mail className="w-3 h-3 flex-shrink-0" />{reg.email}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Phone className="w-3 h-3 flex-shrink-0" />{reg.phoneNumber || "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* College */}
                  <div className="flex items-start gap-2">
                    <Building className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-gray-700 leading-tight">{reg.collegeName || "N/A"}</p>
                      <p className="text-[10px] text-gray-400">{reg.course} · {reg.academicYear}</p>
                    </div>
                  </div>

                  {/* Payment ID */}
                  {reg.paymentId && reg.paymentId !== "N/A" && (
                    <div className="flex items-center gap-1.5 bg-gray-100 w-fit px-2.5 py-1 rounded-lg font-mono text-[10px] text-gray-600">
                      <CreditCard className="w-3 h-3 flex-shrink-0" />
                      {reg.paymentId}
                    </div>
                  )}

                  {/* Team members */}
                  {reg.registrationType === "team" && reg.teamMembers?.length > 1 && (
                    <div className="border-t border-gray-100 pt-2 space-y-1">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Team Members</p>
                      {reg.teamMembers.map((m, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center text-[8px] font-bold text-blue-700 flex-shrink-0">{i + 1}</div>
                          <span className="text-xs text-gray-600 truncate">{m.name} · {m.email}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
              <p className="text-xs text-gray-500 font-medium">
                {startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-white disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-gray-700 px-2">{currentPage} / {totalPages || 1}</span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-white disabled:opacity-40 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <BadgeCheck className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-1">No registrations found</p>
            <button
              onClick={() => { setSearchTerm(""); setFilterType("all"); }}
              className="text-xs text-blue-600 font-semibold hover:text-blue-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default RegistrationsTable;
