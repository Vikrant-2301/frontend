"use client";
import React, { useState, useMemo } from "react";
import {
  Search, GraduationCap, Mail, Phone, Building,
  Download, ChevronLeft, ChevronRight, Users, Award,
} from "lucide-react";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";

export default function MentorsTable({ mentorsData = [], loading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [compFilter, setCompFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const competitionOptions = useMemo(() => {
    const set = new Set();
    mentorsData.forEach((m) => (m.competitions || []).forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, [mentorsData]);

  const filteredData = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return mentorsData.filter((m) => {
      const matchComp =
        compFilter === "all" ||
        (m.competitions || []).includes(compFilter);
      if (!matchComp) return false;
      if (!term) return true;
      return (
        String(m.name || "").toLowerCase().includes(term) ||
        String(m.email || "").toLowerCase().includes(term) ||
        String(m.college || "").toLowerCase().includes(term) ||
        String(m.position || "").toLowerCase().includes(term) ||
        String(m.phone || "").toLowerCase().includes(term)
      );
    });
  }, [mentorsData, searchTerm, compFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const exportToExcel = () => {
    const rows = filteredData.map((m, i) => ({
      "S.No": i + 1,
      Name: m.name,
      Email: m.email?.startsWith("no-email-") ? "N/A" : m.email,
      Phone: m.phone || "N/A",
      College: m.college || "N/A",
      Position: m.position || "N/A",
      Competitions: (m.competitions || []).join(", "),
      "Mentored Students": (m.mentoredEntries || []).length,
      "Student Details": (m.mentoredEntries || [])
        .map((e) => `${e.studentName} (${e.studentEmail}) [${e.competitionName}]`)
        .join("; "),
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Mentors");
    XLSX.writeFile(wb, "mentors_export.xlsx");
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

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-xl font-black text-gray-900 tracking-tight">Mentors</h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              <GraduationCap className="w-3.5 h-3.5" />
              {mentorsData.length} total mentors
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-0.5">
            Faculty &amp; project mentors extracted from competition registrations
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
        className="bg-white rounded-2xl border border-gray-100 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
      >
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search mentor name, email, college, position..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Competition:</span>
          <select
            value={compFilter}
            onChange={(e) => { setCompFilter(e.target.value); setCurrentPage(1); }}
            className="p-2 px-3 text-sm border border-gray-200 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700"
          >
            <option value="all">All Competitions ({mentorsData.length})</option>
            {competitionOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div
        className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
      >
        {paginatedData.length === 0 ? (
          <div className="p-12 text-center text-gray-400 text-sm">
            No mentors match your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/70 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Mentor</th>
                  <th className="px-5 py-3.5">Institution &amp; Role</th>
                  <th className="px-5 py-3.5">Competitions</th>
                  <th className="px-5 py-3.5">Mentored Students</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginatedData.map((mentor, idx) => (
                  <motion.tr
                    key={mentor._id || mentor.email}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.02 }}
                    className="hover:bg-blue-50/20 transition-colors align-top"
                  >
                    <td className="px-5 py-4 text-xs font-medium text-gray-400">
                      {startIndex + idx + 1}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-gray-900">{mentor.name}</p>
                      <div className="mt-1 space-y-0.5">
                        {mentor.email && !mentor.email.startsWith("no-email-") && (
                          <span className="flex items-center gap-1.5 text-xs text-gray-500">
                            <Mail className="w-3 h-3 text-gray-400" /> {mentor.email}
                          </span>
                        )}
                        {mentor.phone && mentor.phone !== "N/A" && (
                          <span className="flex items-center gap-1.5 text-xs text-gray-500">
                            <Phone className="w-3 h-3 text-gray-400" /> {mentor.phone}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-2">
                        <Building className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{mentor.college || "N/A"}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{mentor.position || "Faculty / Mentor"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {(mentor.competitions || []).map((comp) => (
                          <span
                            key={comp}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                          >
                            <Award className="w-3 h-3" /> {comp}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 mb-1.5">
                        <Users className="w-3.5 h-3.5 text-gray-400" />
                        {(mentor.mentoredEntries || []).length} student{(mentor.mentoredEntries || []).length === 1 ? "" : "s"}
                      </div>
                      <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                        {(mentor.mentoredEntries || []).map((entry, eIdx) => (
                          <p key={eIdx} className="text-[11px] text-gray-500 leading-tight">
                            <span className="font-medium text-gray-700">{entry.studentName}</span>
                            {entry.studentEmail ? ` (${entry.studentEmail})` : ""}
                          </p>
                        ))}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-gray-500 px-1">
          <span>
            Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="p-2 rounded-xl border border-gray-200 bg-white disabled:opacity-40 hover:bg-gray-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-semibold">
              {safePage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="p-2 rounded-xl border border-gray-200 bg-white disabled:opacity-40 hover:bg-gray-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
