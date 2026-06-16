// src/components/admin/tables/ContactsTable.jsx
"use client";
import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Reply, Trash2, Loader2, Eye, RotateCcw, CheckCircle,
  MoreHorizontal, MessageSquare, Search, Download, ChevronLeft, ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import { replyToContact, closeContact, reopenContact } from "@/hooks/adminLocalApi";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";

const statusConfig = {
  open:    { label: "Open",    bg: "bg-amber-50",   text: "text-amber-700",  border: "border-amber-200",  dot: "bg-amber-500 animate-pulse" },
  replied: { label: "Replied", bg: "bg-blue-50",    text: "text-blue-700",   border: "border-blue-200",   dot: "bg-blue-500" },
  closed:  { label: "Closed",  bg: "bg-gray-100",   text: "text-gray-500",   border: "border-gray-200",   dot: "bg-gray-400" },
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

export default function ContactsTable({ data = [], onDelete, refreshData }) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const { user } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredData = data.filter(item => {
    const term = searchTerm.toLowerCase();
    const matchSearch = [item.name, item.email, item.ticketId, item.subject]
      .some(v => v?.toLowerCase().includes(term));
    const matchStatus = filterStatus === "all" || item.status?.toLowerCase() === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData.map(item => ({
      "Ticket ID": item.ticketId, "Name": item.name, "Email": item.email,
      "Subject": item.subject, "Message": item.message,
      "Status": item.status, "Date": new Date(item.createdAt).toLocaleDateString(),
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Messages");
    XLSX.writeFile(wb, "support_messages.xlsx");
  };

  const handleReply = async () => {
    if (!message.trim()) return toast.error("Message cannot be empty");
    setLoading(true);
    try {
      await replyToContact(selectedContact._id, {
        message, subject: `Re: Ticket #${selectedContact.ticketId}`,
        by: user?.email || user?.name || "Admin",
      });
      toast.success("Reply sent!");
      setReplyOpen(false); setMessage("");
      refreshData?.();
    } catch { toast.error("Failed to send reply"); }
    finally { setLoading(false); }
  };

  const handleClose = async (id) => {
    await toast.promise(closeContact(id), { loading: "Closing…", success: "Closed", error: "Failed" });
    refreshData?.();
  };

  const handleReopen = async (id) => {
    await toast.promise(reopenContact(id, user?.email || "Admin"), { loading: "Reopening…", success: "Reopened", error: "Failed" });
    refreshData?.();
  };

  const statusFilters = [
    { key: "all", label: "All" }, { key: "open", label: "Open" },
    { key: "replied", label: "Replied" }, { key: "closed", label: "Closed" },
  ];

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">Messages</h2>
            <p className="text-sm text-gray-500 mt-0.5">{data.length} support tickets</p>
          </div>
          <button onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl transition-colors shadow-sm">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-wrap items-center gap-3"
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-1 flex-wrap">
            {statusFilters.map(f => (
              <button key={f.key} onClick={() => { setFilterStatus(f.key); setCurrentPage(1); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === f.key ? "bg-gray-900 text-white shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input placeholder="Search ticket, name, subject…" value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="pl-8 pr-4 h-9 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-52" />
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
                      <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Ticket</th>
                      <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">User</th>
                      <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Subject & Preview</th>
                      <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Date</th>
                      <th className="text-right px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {paginatedData.map((item, i) => (
                      <motion.tr key={item._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                        className={`hover:bg-blue-50/20 transition-colors ${item.status?.toLowerCase() === "open" ? "bg-amber-50/20" : ""}`}>
                        <td className="px-5 py-3.5">
                          <span className="font-mono text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                            #{item.ticketId}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-[10px] font-bold text-blue-700 flex-shrink-0">
                              {(item.name || "?").charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-gray-900">{item.name}</p>
                              <p className="text-xs text-blue-500">{item.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 max-w-[220px]">
                          <p className="text-sm font-semibold text-gray-800 truncate">{item.subject}</p>
                          <p className="text-xs text-gray-400 truncate mt-0.5">{item.message}</p>
                        </td>
                        <td className="px-5 py-3.5"><StatusBadge status={item.status} /></td>
                        <td className="px-5 py-3.5 text-xs text-gray-500 font-medium">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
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
                              <DropdownMenuItem onClick={() => onDelete(item._id)} className="text-red-600 focus:text-red-600 focus:bg-red-50">
                                <Trash2 className="w-4 h-4 mr-2" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredData.length > itemsPerPage && (
                <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
                  <p className="text-xs text-gray-500 font-medium">{startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length}</p>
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
                <MessageSquare className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-500">No messages found</p>
            </div>
          )}
        </div>
      </div>

      {/* Reply Dialog */}
      <Dialog open={replyOpen} onOpenChange={setReplyOpen}>
        <DialogContent className="rounded-2xl max-w-lg p-0 border-0 shadow-2xl">
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Reply className="w-4 h-4 text-white" />
              </div>
              <div>
                <DialogTitle className="text-sm font-bold text-gray-900">Reply to {selectedContact?.name}</DialogTitle>
                <p className="text-[10px] text-gray-400 font-mono">Ticket #{selectedContact?.ticketId}</p>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Original Message</p>
              <p className="text-sm text-gray-700 leading-relaxed">{selectedContact?.message}</p>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Your Reply</label>
              <Textarea value={message} onChange={e => setMessage(e.target.value)}
                placeholder="Type your reply…" rows={5}
                className="border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 resize-none" />
            </div>
          </div>
          <div className="px-6 pb-5 flex gap-3">
            <button onClick={() => setReplyOpen(false)}
              className="flex-1 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">Cancel</button>
            <button onClick={handleReply} disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-60">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Reply className="w-3.5 h-3.5" /> Send Reply</>}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent className="rounded-2xl max-w-lg p-0 border-0 shadow-2xl">
          <div className="px-6 py-4 border-b border-gray-100">
            <DialogTitle className="text-sm font-bold">Conversation #{selectedContact?.ticketId}</DialogTitle>
          </div>
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <p className="text-xs font-bold text-gray-500 mb-1">{selectedContact?.subject}</p>
              <p className="text-sm text-gray-800 leading-relaxed">{selectedContact?.message}</p>
            </div>
            {(selectedContact?.replies || []).length > 0 && (
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Reply History</p>
                {selectedContact.replies.map((r, idx) => (
                  <div key={idx} className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                    <p className="text-sm text-gray-800 leading-relaxed">{r.message}</p>
                    <p className="text-[10px] text-gray-400 mt-1.5 font-medium">By {r.by || "Admin"} • {new Date(r.sentAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="px-6 pb-5">
            <button onClick={() => setViewOpen(false)}
              className="w-full py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors">Close</button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
