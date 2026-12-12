"use client";
import React, { useState, useMemo } from "react";
import { Plus, Trash2, Megaphone } from "lucide-react";
import DataTableShell from "./DataTableShell";

export default function NotificationsTable({ data = [], onAdd, onDelete, loading = false }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredData = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return data.filter(
      (n) =>
        !q ||
        n.title?.toLowerCase().includes(q) ||
        n.message?.toLowerCase().includes(q) ||
        n.targetEmail?.toLowerCase().includes(q)
    );
  }, [data, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  return (
    <DataTableShell
      title="Platform Notifications"
      subtitle={`${data.length} broadcast & targeted notifications`}
      icon={Megaphone}
      primaryAction={
        onAdd ? (
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" /> New Notification
          </button>
        ) : null
      }
      searchValue={searchTerm}
      onSearchChange={(v) => {
        setSearchTerm(v);
        setCurrentPage(1);
      }}
      searchPlaceholder="Search title, message, recipient…"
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
      emptyIcon={Megaphone}
      emptyTitle="No notifications sent"
      emptyDescription="Create a broadcast notification to reach users on their dashboard."
    >
      <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100">
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Message</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Target</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Sent</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedData.map((n) => (
                <tr key={n._id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-4 py-3 text-sm font-bold text-gray-900">{n.title}</td>
                  <td className="px-4 py-3 text-xs text-gray-600 max-w-[300px] truncate">{n.message}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      {n.targetType === "all" ? "All Users" : n.targetEmail || "Specific"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                    {n.createdAt ? new Date(n.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" }) : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {onDelete && (
                      <button
                        onClick={() => onDelete(n._id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"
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

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100">
          {paginatedData.map((n) => (
            <div key={n._id} className="p-4 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-gray-900">{n.title}</p>
                {onDelete && (
                  <button onClick={() => onDelete(n._id)} className="p-1 text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-600">{n.message}</p>
              <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                <span>{n.targetType === "all" ? "All Users" : n.targetEmail || "Specific"}</span>
                <span>{n.createdAt ? new Date(n.createdAt).toLocaleDateString() : ""}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DataTableShell>
  );
}
