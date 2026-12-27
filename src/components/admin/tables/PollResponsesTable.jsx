"use client";

import React, { useState, useMemo } from "react";
import { BarChart3, Trash2 } from "lucide-react";
import * as XLSX from "xlsx";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import DataTableShell from "./DataTableShell";

const COLORS = ["#1D4ED8", "#0D9488", "#D97706", "#4F46E5", "#0284C7", "#64748B"];

export default function PollResponsesTable({
  pollData = { responses: [], summary: { total: 0, breakdown: [] } },
  onDelete,
  loading = false,
}) {
  const responses = Array.isArray(pollData?.responses) ? pollData.responses : [];
  const breakdown = Array.isArray(pollData?.summary?.breakdown) ? pollData.summary.breakdown : [];

  const [searchTerm, setSearchTerm] = useState("");
  const [filterTheme, setFilterTheme] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filtered = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return responses.filter((r) => {
      const matchTheme = filterTheme === "all" || r.selectedTheme === filterTheme;
      const matchSearch =
        !q ||
        r.selectedTheme?.toLowerCase().includes(q) ||
        r.customIdea?.toLowerCase().includes(q) ||
        r.email?.toLowerCase().includes(q) ||
        r.roleType?.toLowerCase().includes(q);
      return matchTheme && matchSearch;
    });
  }, [responses, searchTerm, filterTheme]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const exportToExcel = () => {
    const rows = filtered.map((r, i) => ({
      "S.No": i + 1,
      "Selected Theme": r.selectedTheme,
      "Custom Suggestion": r.customIdea || "—",
      Role: r.roleType || "—",
      Email: r.email || "—",
      Submitted: r.createdAt ? new Date(r.createdAt).toLocaleString() : "—",
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Competition Poll");
    XLSX.writeFile(wb, `next_competition_poll_${new Date().toISOString().split("T")[0]}.xlsx`);
  };

  return (
    <div className="space-y-4">
      {/* Live Breakdown Chart */}
      {breakdown.length > 0 && (
        <div className="bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111315]">
                Next competition poll breakdown
              </h3>
              <p className="text-xs text-[#5C626B]">
                {pollData?.summary?.total || responses.length} total community votes
              </p>
            </div>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={breakdown} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="theme"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  tickFormatter={(v) => (v.length > 16 ? v.slice(0, 14) + "…" : v)}
                />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#121417",
                    border: "1px solid #23272E",
                    borderRadius: "8px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" name="Votes" radius={[6, 6, 0, 0]} maxBarSize={44}>
                  {breakdown.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <DataTableShell
        title="Next competition poll"
        subtitle={`${responses.length} total responses from the announcement popup`}
        icon={BarChart3}
        onExport={exportToExcel}
        filterTabs={[
          { key: "all", label: "All", count: responses.length },
          ...breakdown.slice(0, 4).map((b) => ({
            key: b.theme,
            label: b.theme.split(" ")[0],
            count: b.count,
          })),
        ]}
        activeTab={filterTheme}
        onTabChange={(k) => {
          setFilterTheme(k);
          setCurrentPage(1);
        }}
        searchValue={searchTerm}
        onSearchChange={(v) => {
          setSearchTerm(v);
          setCurrentPage(1);
        }}
        searchPlaceholder="Search theme, custom idea, email…"
        page={safePage}
        totalPages={totalPages}
        totalItems={filtered.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setCurrentPage(1);
        }}
        loading={loading}
        emptyIcon={BarChart3}
        emptyTitle="No poll responses yet"
        emptyDescription="Responses submitted from the Social Hub 2.0 popup will appear here."
      >
        <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Selected theme</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Custom suggestion</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Role</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Email</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Date</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B] text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F1EC]">
                {paginated.map((r) => (
                  <tr key={r._id} className="hover:bg-[#F7F7F5]/60 transition-colors">
                    <td className="px-4 py-3 text-xs font-semibold text-[#111315]">{r.selectedTheme}</td>
                    <td className="px-4 py-3 text-xs text-[#5C626B] max-w-[260px] truncate">{r.customIdea || "—"}</td>
                    <td className="px-4 py-3">
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F7F7F5] border border-[#E5E5E0] text-[#5C626B]">
                        {r.roleType || "Student"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#5C626B]">{r.email || "—"}</td>
                    <td className="px-4 py-3 text-xs text-[#5C626B] whitespace-nowrap">
                      {r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {onDelete && (
                        <button
                          onClick={() => onDelete(r._id)}
                          className="p-1.5 rounded hover:bg-red-50 text-[#8B919A] hover:text-[#DC2626]"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[#F1F1EC]">
            {paginated.map((r) => (
              <div key={r._id} className="p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-[#111315]">{r.selectedTheme}</p>
                  {onDelete && (
                    <button onClick={() => onDelete(r._id)} className="p-1 text-[#DC2626]">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {r.customIdea && <p className="text-xs text-[#5C626B]">{r.customIdea}</p>}
                <div className="flex items-center justify-between text-[11px] text-[#8B919A]">
                  <span>{r.roleType || "Student"} {r.email ? `• ${r.email}` : ""}</span>
                  <span>{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ""}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DataTableShell>
    </div>
  );
}
