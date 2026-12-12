"use client";
import React, { useState, useMemo } from "react";
import { Trash2, Send, CheckSquare, Square, Mail } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { sendNewsletter } from "@/hooks/adminLocalApi";
import DataTableShell from "./DataTableShell";

export default function NewsletterTable({ data = [], onDelete, loading = false }) {
  const [selected, setSelected] = useState([]);
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  const filteredData = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return data.filter(
      (d) =>
        !q ||
        d.email?.toLowerCase().includes(q) ||
        d.source?.toLowerCase().includes(q)
    );
  }, [data, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  const toggle = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const allSelected = selected.length === filteredData.length && filteredData.length > 0;
  const toggleAll = () => setSelected(allSelected ? [] : filteredData.map((d) => d._id));

  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) return toast.error("Subject and message required");
    await toast.promise(sendNewsletter({ ids: selected, subject, message }), {
      loading: "Sending newsletter…",
      success: "Newsletter sent!",
      error: "Failed to send",
    });
    setOpen(false);
    setSubject("");
    setMessage("");
    setSelected([]);
  };

  const getSourceStyle = (source) => {
    if (!source) return "bg-gray-100 text-gray-500 border-gray-200";
    const lower = source.toLowerCase();
    if (lower.includes("architopia") || lower.includes("priority")) return "bg-blue-50 text-blue-700 border-blue-200";
    if (lower.includes("social")) return "bg-purple-50 text-purple-700 border-purple-200";
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  };

  return (
    <>
      <DataTableShell
        title="Newsletter Subscribers"
        subtitle={`${data.length} total subscribers • ${selected.length} selected`}
        icon={Mail}
        primaryAction={
          <button
            disabled={selected.length === 0}
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gray-900 hover:bg-black disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            <Send className="w-3.5 h-3.5" />
            Send Newsletter ({selected.length})
          </button>
        }
        searchValue={searchTerm}
        onSearchChange={(v) => {
          setSearchTerm(v);
          setCurrentPage(1);
        }}
        searchPlaceholder="Search email or source…"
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
        emptyIcon={Mail}
        emptyTitle="No subscribers found"
        emptyDescription="Subscribers who sign up on the website will appear here."
      >
        <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100">
                  <th className="px-4 py-3 w-10">
                    <button onClick={toggleAll} className="text-gray-500 hover:text-gray-900">
                      {allSelected ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4" />}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Source</th>
                  <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Subscribed</th>
                  <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginatedData.map((item) => {
                  const isChecked = selected.includes(item._id);
                  return (
                    <tr key={item._id} className={`hover:bg-gray-50/70 transition-colors ${isChecked ? "bg-blue-50/30" : ""}`}>
                      <td className="px-4 py-3">
                        <button onClick={() => toggle(item._id)} className="text-gray-500 hover:text-gray-900">
                          {isChecked ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4" />}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{item.email}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getSourceStyle(item.source)}`}>
                          {item.source || "Website"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                        {item.createdAt ? format(new Date(item.createdAt), "MMM d, yyyy") : "—"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {onDelete && (
                          <button
                            onClick={() => onDelete(item._id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </DataTableShell>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">
              Send Newsletter ({selected.length} recipients)
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <input
              type="text"
              placeholder="Email Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Write your newsletter content…"
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setOpen(false)} className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl">
              Cancel
            </button>
            <button onClick={handleSend} className="px-4 py-2 text-xs font-bold bg-gray-900 hover:bg-black text-white rounded-xl">
              Send Now
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
