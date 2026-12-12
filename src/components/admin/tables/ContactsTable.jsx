// src/components/admin/tables/ContactsTable.jsx
"use client";
import React, { useState, useMemo } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Reply, Trash2, Loader2, Eye, RotateCcw, CheckCircle,
  MoreHorizontal, MessageSquare,
} from "lucide-react";
import { toast } from "sonner";
import { replyToContact, closeContact, reopenContact } from "@/hooks/adminLocalApi";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import * as XLSX from "xlsx";
import DataTableShell from "./DataTableShell";

const statusConfig = {
  open:    { label: "Open",    bg: "bg-amber-50",  text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-500 animate-pulse" },
  replied: { label: "Replied", bg: "bg-blue-50",   text: "text-blue-700",  border: "border-blue-200",  dot: "bg-blue-500" },
  closed:  { label: "Closed",  bg: "bg-gray-100",  text: "text-gray-500",  border: "border-gray-200",  dot: "bg-gray-400" },
};

const StatusBadge = ({ status }) => {
  const sc = statusConfig[status?.toLowerCase()] || statusConfig.open;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-bold ${sc.bg} ${sc.text} ${sc.border}`}>
      <div className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
      {sc.label}
    </span>
  );
};

export default function ContactsTable({ data = [], onDelete, refreshData, loading: tableLoading = false }) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const { user } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const counts = useMemo(() => ({
    all: data.length,
    open: data.filter(i => i.status?.toLowerCase() === "open").length,
    replied: data.filter(i => i.status?.toLowerCase() === "replied").length,
    closed: data.filter(i => i.status?.toLowerCase() === "closed").length,
  }), [data]);

  const filteredData = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return data.filter(item => {
      const matchSearch =
        !term ||
        [item.name, item.email, item.ticketId, item.subject, item.message]
          .some(v => v?.toLowerCase().includes(term));
      const matchStatus = filterStatus === "all" || item.status?.toLowerCase() === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [data, searchTerm, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData.map(item => ({
      "Ticket ID": item.ticketId,
      "Name": item.name,
      "Email": item.email,
      "Subject": item.subject,
      "Message": item.message,
      "Status": item.status,
      "Date": item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "N/A",
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Messages");
    XLSX.writeFile(wb, `support_messages_${new Date().toISOString().split("T")[0]}.xlsx`);
  };

  const handleReply = async () => {
    if (!message.trim()) return toast.error("Message cannot be empty");
    setLoading(true);
    try {
      await replyToContact(selectedContact._id, {
        message,
        subject: `Re: Ticket #${selectedContact.ticketId}`,
        by: user?.email || user?.name || "Admin",
      });
      toast.success("Reply sent!");
      setReplyOpen(false);
      setMessage("");
      refreshData?.();
    } catch {
      toast.error("Failed to send reply");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = async (id) => {
    await toast.promise(closeContact(id), { loading: "Closing…", success: "Closed", error: "Failed" });
    refreshData?.();
  };

  const handleReopen = async (id) => {
    await toast.promise(reopenContact(id, user?.email || "Admin"), { loading: "Reopening…", success: "Reopened", error: "Failed" });
    refreshData?.();
  };

  return (
    <>
      <DataTableShell
        title="Support Messages"
        subtitle={`${data.length} total tickets (${counts.open} open)`}
        icon={MessageSquare}
        onExport={exportToExcel}
        filterTabs={[
          { key: "all", label: "All", count: counts.all },
          { key: "open", label: "Open", count: counts.open },
          { key: "replied", label: "Replied", count: counts.replied },
          { key: "closed", label: "Closed", count: counts.closed },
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
        searchPlaceholder="Search ticket, name, subject…"
        page={safePage}
        totalPages={totalPages}
        totalItems={filteredData.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setCurrentPage(1);
        }}
        loading={tableLoading}
        emptyIcon={MessageSquare}
        emptyTitle="No messages found"
        emptyDescription="No support tickets match your current filter."
      >
        <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Ticket</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Sender</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Subject & preview</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Status</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Date</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F1EC]">
                {paginatedData.map((item) => (
                  <tr
                    key={item._id}
                    className={`hover:bg-gray-50/70 transition-colors ${
                      item.status?.toLowerCase() === "open" ? "bg-amber-50/20" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <span className="font-mono text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded-lg">
                        #{item.ticketId}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-[11px] font-bold text-blue-700 flex-shrink-0">
                          {(item.name || "?").charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-gray-900 truncate max-w-[160px]">{item.name}</p>
                          <p className="text-xs text-blue-600 truncate max-w-[180px]">{item.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 max-w-[240px]">
                      <p className="text-sm font-semibold text-gray-800 truncate">{item.subject}</p>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{item.message}</p>
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                    <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" }) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl shadow-lg border-gray-100 w-44">
                          <DropdownMenuItem onClick={() => { setSelectedContact(item); setViewOpen(true); }}>
                            <Eye className="w-4 h-4 mr-2" /> View Conversation
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => { setSelectedContact(item); setReplyOpen(true); }}>
                            <Reply className="w-4 h-4 mr-2" /> Reply
                          </DropdownMenuItem>
                          {item.status?.toLowerCase() !== "closed" ? (
                            <DropdownMenuItem onClick={() => handleClose(item._id)}>
                              <CheckCircle className="w-4 h-4 mr-2" /> Close Request
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => handleReopen(item._id)}>
                              <RotateCcw className="w-4 h-4 mr-2" /> Reopen
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => onDelete(item._id)} className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-gray-100">
            {paginatedData.map((item) => (
              <div key={item._id} className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                        #{item.ticketId}
                      </span>
                      <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
                    </div>
                    <p className="text-xs text-blue-600 truncate mt-0.5">{item.email}</p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
                <p className="text-xs font-semibold text-gray-800">{item.subject}</p>
                <p className="text-xs text-gray-500 line-clamp-2">{item.message}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-gray-400">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => { setSelectedContact(item); setViewOpen(true); }}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700 text-[11px] font-bold"
                    >
                      View
                    </button>
                    <button
                      onClick={() => { setSelectedContact(item); setReplyOpen(true); }}
                      className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[11px] font-bold"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DataTableShell>

      {/* Reply Dialog */}
      <Dialog open={replyOpen} onOpenChange={setReplyOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-lg max-h-[88vh] rounded-lg border border-[#E5E5E0] p-0 overflow-hidden flex flex-col bg-white">
          <div className="px-5 py-4 border-b border-[#E5E5E0] bg-[#F7F7F5]/60 pr-10">
            <DialogTitle className="text-sm font-semibold text-[#111315]">Reply to {selectedContact?.name}</DialogTitle>
            <p className="text-xs text-[#5C626B] mt-0.5 font-mono">Ticket #{selectedContact?.ticketId}</p>
          </div>
          <div className="p-5 space-y-4 overflow-y-auto flex-1">
            <div className="bg-[#F7F7F5] rounded-md p-3.5 border border-[#E5E5E0]">
              <p className="text-[11px] font-medium text-[#5C626B] mb-1">Original message</p>
              <p className="text-xs text-[#111315] leading-relaxed">{selectedContact?.message}</p>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#111315]">Your reply</label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your reply…"
                rows={5}
                className="border-[#E5E5E0] bg-[#F7F7F5] focus:bg-white rounded-md focus:border-[#1D4ED8] resize-none text-xs"
              />
            </div>
          </div>
          <div className="px-5 py-3 border-t border-[#E5E5E0] bg-[#F7F7F5]/60 flex justify-end gap-2">
            <button
              onClick={() => setReplyOpen(false)}
              className="px-3.5 py-1.5 text-xs font-medium text-[#5C626B] hover:text-[#111315] rounded-md border border-[#E5E5E0] bg-white"
            >
              Cancel
            </button>
            <button
              onClick={handleReply}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#111315] hover:bg-black text-white text-xs font-medium rounded-md disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <><Reply className="w-3.5 h-3.5" /> Send reply</>}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-lg max-h-[88vh] rounded-lg border border-[#E5E5E0] p-0 overflow-hidden flex flex-col bg-white">
          <div className="px-5 py-4 border-b border-[#E5E5E0] bg-[#F7F7F5]/60 pr-10">
            <DialogTitle className="text-sm font-semibold text-[#111315]">Conversation #{selectedContact?.ticketId}</DialogTitle>
            <p className="text-xs text-[#5C626B] mt-0.5">{selectedContact?.name} • {selectedContact?.email}</p>
          </div>
          <div className="p-5 space-y-3 overflow-y-auto flex-1">
            <div className="bg-[#F7F7F5] rounded-md p-3.5 border border-[#E5E5E0]">
              <p className="text-xs font-semibold text-[#111315] mb-1">{selectedContact?.subject}</p>
              <p className="text-xs text-[#5C626B] leading-relaxed">{selectedContact?.message}</p>
            </div>
            {(selectedContact?.replies || []).length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#5C626B]">Reply history</p>
                {selectedContact.replies.map((r, idx) => (
                  <div key={idx} className="bg-[#1D4ED8]/5 border border-[#1D4ED8]/20 rounded-md p-3">
                    <p className="text-xs text-[#111315] leading-relaxed">{r.message}</p>
                    <p className="text-[11px] text-[#5C626B] mt-1.5">
                      By {r.by || "Admin"} • {new Date(r.sentAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="px-5 py-3 border-t border-[#E5E5E0] bg-[#F7F7F5]/60 flex justify-end gap-2">
            <button
              onClick={() => setViewOpen(false)}
              className="px-3.5 py-1.5 text-xs font-medium text-[#111315] border border-[#E5E5E0] bg-white hover:bg-[#F7F7F5] rounded-md"
            >
              Close
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
