// src/components/admin/tables/AuthorsTable.jsx
"use client";
import React, { useState, useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PencilIcon, TrashIcon, EyeIcon, PlusIcon } from "@heroicons/react/24/outline";
import { format } from "date-fns";
import { PenTool } from "lucide-react";
import DataTableShell from "./DataTableShell";

function AuthorsTable({ authorsData = [], onEdit, onDelete, onView, onAdd, loading = false }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredData = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return authorsData.filter(
      (a) =>
        !q ||
        a.name?.toLowerCase().includes(q) ||
        a.email?.toLowerCase().includes(q) ||
        a.bio?.toLowerCase().includes(q)
    );
  }, [authorsData, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  return (
    <DataTableShell
      title="Authors"
      subtitle={`${authorsData.length} registered blog authors`}
      icon={PenTool}
      primaryAction={
        onAdd ? (
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            <PlusIcon className="w-4 h-4" /> New Author
          </button>
        ) : null
      }
      searchValue={searchTerm}
      onSearchChange={(v) => {
        setSearchTerm(v);
        setCurrentPage(1);
      }}
      searchPlaceholder="Search author name or email…"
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
      emptyIcon={PenTool}
      emptyTitle="No authors found"
      emptyDescription="Try adjusting your search or add a new author."
    >
      <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100">
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Author</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Bio</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Added</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedData.map((author) => (
                <tr key={author._id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-gray-100">
                        <AvatarImage src={author.avatar} />
                        <AvatarFallback className="text-xs font-bold bg-blue-50 text-blue-700">
                          {(author.name || "A").charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-bold text-gray-900">{author.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">{author.email || "—"}</td>
                  <td className="px-4 py-3 text-xs text-gray-500 max-w-[260px] truncate">{author.bio || "—"}</td>
                  <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                    {author.createdAt ? format(new Date(author.createdAt), "MMM d, yyyy") : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {onView && (
                        <button onClick={() => onView(author._id)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="View">
                          <EyeIcon className="w-4 h-4" />
                        </button>
                      )}
                      {onEdit && (
                        <button onClick={() => onEdit(author)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Edit">
                          <PencilIcon className="w-4 h-4" />
                        </button>
                      )}
                      {onDelete && (
                        <button onClick={() => onDelete(author._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500" title="Delete">
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100">
          {paginatedData.map((author) => (
            <div key={author._id} className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar className="h-10 w-10 border border-gray-100 flex-shrink-0">
                  <AvatarImage src={author.avatar} />
                  <AvatarFallback className="text-xs font-bold bg-blue-50 text-blue-700">
                    {(author.name || "A").charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">{author.name}</p>
                  <p className="text-xs text-gray-500 truncate">{author.email || "—"}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                {onView && <button onClick={() => onView(author._id)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><EyeIcon className="w-4 h-4" /></button>}
                {onEdit && <button onClick={() => onEdit(author)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><PencilIcon className="w-4 h-4" /></button>}
                {onDelete && <button onClick={() => onDelete(author._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><TrashIcon className="w-4 h-4" /></button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DataTableShell>
  );
}

export default AuthorsTable;
