// src/components/admin/tables/BlogTable.jsx
"use client";
import React, { useState, useMemo } from "react";
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Eye, Heart, Share2, Check, X, Newspaper } from "lucide-react";
import { format } from "date-fns";
import DataTableShell from "./DataTableShell";

const statusConfig = {
  published: { label: "Published", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  draft:     { label: "Draft",     bg: "bg-gray-100",   text: "text-gray-600",   border: "border-gray-200",    dot: "bg-gray-400" },
  pending:   { label: "Pending",   bg: "bg-amber-50",   text: "text-amber-700",  border: "border-amber-200",   dot: "bg-amber-500 animate-pulse" },
  rejected:  { label: "Rejected",  bg: "bg-rose-50",    text: "text-rose-700",   border: "border-rose-200",    dot: "bg-rose-500" },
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

function BlogTable({ blogsData = [], onEdit, onDelete, onAdd, onApprove, onReject, loading = false }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const counts = useMemo(() => ({
    all: blogsData.length,
    published: blogsData.filter(b => b.status?.toLowerCase() === "published").length,
    pending: blogsData.filter(b => b.status?.toLowerCase() === "pending").length,
    draft: blogsData.filter(b => b.status?.toLowerCase() === "draft").length,
  }), [blogsData]);

  const filteredData = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return blogsData.filter(post => {
      const matchSearch =
        !term ||
        post.title?.toLowerCase().includes(term) ||
        post.author?.name?.toLowerCase().includes(term);
      const matchStatus =
        filterStatus === "all" || post.status?.toLowerCase() === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [blogsData, searchTerm, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  return (
    <DataTableShell
      title="Blog Posts"
      subtitle={`${blogsData.length} total posts (${counts.pending} pending review)`}
      icon={Newspaper}
      primaryAction={
        onAdd ? (
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            <PlusIcon className="w-4 h-4" />
            New Post
          </button>
        ) : null
      }
      filterTabs={[
        { key: "all", label: "All", count: counts.all },
        { key: "published", label: "Published", count: counts.published },
        { key: "pending", label: "Pending", count: counts.pending },
        { key: "draft", label: "Draft", count: counts.draft },
      ]}
      activeTab={filterStatus}
      onTabChange={(k) => {
        setFilterStatus(k);
        setCurrentPage(1);
      }}
      searchValue={searchTerm}
      onSearchChange={(v) => {
        setSearchTerm(v);
        setCurrentPage(1);
      }}
      searchPlaceholder="Search title or author…"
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
      emptyIcon={Newspaper}
      emptyTitle="No blog posts found"
      emptyDescription="Try clearing your filters or create a new post."
    >
      <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Post</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Status</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Author</th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Created</th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-[#5C626B] text-center"><Eye className="w-3.5 h-3.5 inline" /></th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-[#5C626B] text-center"><Heart className="w-3.5 h-3.5 inline" /></th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-[#5C626B] text-center"><Share2 className="w-3.5 h-3.5 inline" /></th>
                <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F1EC]">
              {paginatedData.map((post) => (
                <tr key={post._id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-gray-100"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <Newspaper className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                      <p className="text-sm font-semibold text-gray-900 max-w-[240px] truncate">{post.title}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={post.status} /></td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold text-gray-700">{post.author?.name || post.submittedBy || "N/A"}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                    {post.createdAt ? format(new Date(post.createdAt), "MMM d, yyyy") : "—"}
                  </td>
                  <td className="px-3 py-3 text-center text-xs font-bold text-gray-700">{post.viewCount || 0}</td>
                  <td className="px-3 py-3 text-center text-xs font-bold text-rose-500">{post.likeCount || 0}</td>
                  <td className="px-3 py-3 text-center text-xs font-bold text-blue-500">{post.shareCount || 0}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {onApprove && post.status === "pending" && (
                        <button
                          onClick={() => onApprove(post)}
                          className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold"
                        >
                          <Check className="w-3 h-3" /> Approve
                        </button>
                      )}
                      {onReject && post.status === "pending" && (
                        <button
                          onClick={() => onReject(post)}
                          className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-xs font-bold"
                        >
                          <X className="w-3 h-3" /> Reject
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(post)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-800"
                          title="Edit"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(post)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"
                          title="Delete"
                        >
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
          {paginatedData.map((post) => (
            <div key={post._id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  {post.coverImage ? (
                    <img src={post.coverImage} alt={post.title} className="w-11 h-11 rounded-lg object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <Newspaper className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-gray-900 line-clamp-1">{post.title}</p>
                    <p className="text-xs text-gray-500 truncate">{post.author?.name || "N/A"}</p>
                  </div>
                </div>
                <StatusBadge status={post.status} />
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-3 text-[11px] text-gray-500">
                  <span className="inline-flex items-center gap-1"><Eye className="w-3 h-3" /> {post.viewCount || 0}</span>
                  <span className="inline-flex items-center gap-1"><Heart className="w-3 h-3 text-rose-500" /> {post.likeCount || 0}</span>
                  <span>{post.createdAt ? format(new Date(post.createdAt), "MMM d") : ""}</span>
                </div>
                <div className="flex items-center gap-1">
                  {onApprove && post.status === "pending" && (
                    <button onClick={() => onApprove(post)} className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                      Approve
                    </button>
                  )}
                  {onEdit && (
                    <button onClick={() => onEdit(post)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
                      <PencilIcon className="w-4 h-4" />
                    </button>
                  )}
                  {onDelete && (
                    <button onClick={() => onDelete(post)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500">
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DataTableShell>
  );
}

export default BlogTable;
