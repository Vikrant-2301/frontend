// src/components/admin/tables/BlogTable.jsx
"use client";
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  PlusIcon, PencilIcon, TrashIcon,
} from "@heroicons/react/24/outline";
import {
  Eye, Heart, Share2, Search, ChevronLeft, ChevronRight,
  Check, X, Newspaper, Filter,
} from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const statusConfig = {
  published: { label: "Published", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  draft:     { label: "Draft",     bg: "bg-gray-100",   text: "text-gray-600",   border: "border-gray-200",    dot: "bg-gray-400" },
  pending:   { label: "Pending",   bg: "bg-amber-50",   text: "text-amber-700",  border: "border-amber-200",   dot: "bg-amber-500 animate-pulse" },
};

const StatusBadge = ({ status }) => {
  const sc = statusConfig[status?.toLowerCase()] || statusConfig.draft;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-bold ${sc.bg} ${sc.text} ${sc.border}`}>
      <div className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
      {sc.label}
    </span>
  );
};

function BlogTable({ blogsData, onEdit, onDelete, onAdd, onApprove, onReject }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredData = blogsData.filter(post => {
    const term = searchTerm.toLowerCase();
    const matchSearch = post.title?.toLowerCase().includes(term) || post.author?.name?.toLowerCase().includes(term);
    const matchStatus = filterStatus === "all" || post.status?.toLowerCase() === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const statusFilters = [
    { key: "all",       label: "All" },
    { key: "published", label: "Published" },
    { key: "pending",   label: "Pending" },
    { key: "draft",     label: "Draft" },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Blog Posts</h2>
          <p className="text-sm text-gray-500 mt-0.5">{blogsData.length} total posts</p>
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
          >
            <PlusIcon className="w-4 h-4" /> New Post
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-wrap items-center gap-3"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <div className="flex items-center gap-1 flex-wrap">
          {statusFilters.map(f => (
            <button
              key={f.key}
              onClick={() => { setFilterStatus(f.key); setCurrentPage(1); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterStatus === f.key
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            placeholder="Search title, author…"
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="pl-8 pr-4 h-9 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-52"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        {paginatedData.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Post</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Author</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Created</th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider"><Eye className="w-3.5 h-3.5 inline" /></th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider"><Heart className="w-3.5 h-3.5 inline" /></th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider"><Share2 className="w-3.5 h-3.5 inline" /></th>
                    <th className="text-right px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginatedData.map((post, i) => (
                    <motion.tr key={post._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                      className="hover:bg-blue-50/20 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          {post.coverImage ? (
                            <img src={post.coverImage} alt={post.title}
                              className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-gray-100" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0">
                              <Newspaper className="w-4 h-4 text-gray-400" />
                            </div>
                          )}
                          <p className="text-sm font-semibold text-gray-900 max-w-[220px] truncate">{post.title}</p>
                        </div>
                      </td>
                      <td className="px-5 py-3.5"><StatusBadge status={post.status} /></td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-[9px] font-bold text-blue-700 flex-shrink-0">
                            {(post.author?.name || "A").charAt(0).toUpperCase()}
                          </div>
                          <span className="text-xs font-semibold text-gray-700">{post.author?.name || "N/A"}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-gray-500 font-medium">
                        {format(new Date(post.createdAt), "MMM d, yyyy")}
                      </td>
                      <td className="px-4 py-3.5 text-center text-xs font-bold text-gray-700">{post.viewCount || 0}</td>
                      <td className="px-4 py-3.5 text-center text-xs font-bold text-rose-500">{post.likeCount || 0}</td>
                      <td className="px-4 py-3.5 text-center text-xs font-bold text-blue-500">{post.shareCount || 0}</td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {onApprove && post.status === "pending" && (
                            <button onClick={() => onApprove(post)}
                              className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold transition-colors">
                              <Check className="w-3 h-3" /> Approve
                            </button>
                          )}
                          {onReject && post.status === "pending" && (
                            <button onClick={() => onReject(post)}
                              className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-xs font-bold transition-colors">
                              <X className="w-3 h-3" /> Reject
                            </button>
                          )}
                          {onEdit && (
                            <button onClick={() => onEdit(post)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors">
                              <PencilIcon className="w-4 h-4" />
                            </button>
                          )}
                          {onDelete && (
                            <button onClick={() => onDelete(post._id)}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {filteredData.length > itemsPerPage && (
              <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
                <p className="text-xs text-gray-500 font-medium">
                  Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length}
                </p>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
                    className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-white disabled:opacity-40 transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold text-gray-700 px-2">{currentPage} / {totalPages}</span>
                  <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                    className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-white disabled:opacity-40 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <Newspaper className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-1">No blog posts found</p>
            <button onClick={() => { setSearchTerm(""); setFilterStatus("all"); }}
              className="text-xs text-blue-600 font-semibold hover:text-blue-700">Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogTable;
