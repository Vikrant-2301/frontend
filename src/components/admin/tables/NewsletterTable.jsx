import React, { useState } from "react";
import { Trash2, Send, CheckSquare, Square, Mail, ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { sendNewsletter } from "@/hooks/adminLocalApi";
import { motion } from "framer-motion";

export default function NewsletterTable({ data = [], onDelete }) {
  const [selected, setSelected] = useState([]);
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  const toggle = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const allSelected = selected.length === data.length && data.length > 0;
  const toggleAll = () => setSelected(allSelected ? [] : data.map(d => d._id));

  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) return toast.error("Subject and message required");
    await toast.promise(sendNewsletter({ ids: selected, subject, message }), {
      loading: "Sending newsletter…", success: "Newsletter sent!", error: "Failed to send",
    });
    setOpen(false); setSubject(""); setMessage(""); setSelected([]);
  };

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const paginatedData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getSourceStyle = (source) => {
    if (!source) return "bg-gray-100 text-gray-500 border-gray-200";
    const lower = source.toLowerCase();
    if (lower.includes("architopia") || lower.includes("priority")) return "bg-blue-50 text-blue-700 border-blue-200";
    if (lower.includes("blog") || lower.includes("resource")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
    return "bg-gray-100 text-gray-600 border-gray-200";
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Newsletter</h2>
          <p className="text-sm text-gray-500 mt-0.5">{data.length} subscribers</p>
        </div>
        <button onClick={() => setOpen(true)} disabled={selected.length === 0}
          className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed">
          <Send className="w-4 h-4" />
          Send Newsletter
          {selected.length > 0 && <span className="bg-white/20 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{selected.length}</span>}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-5 py-3 w-10">
                  <button onClick={toggleAll} className="text-gray-400 hover:text-gray-700 transition-colors">
                    {allSelected ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                  </button>
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email</th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Source</th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Subscribed</th>
                <th className="text-right px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedData.map((sub, i) => (
                <motion.tr key={sub._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className={`hover:bg-blue-50/20 transition-colors ${selected.includes(sub._id) ? "bg-blue-50/30" : ""}`}>
                  <td className="px-5 py-3.5">
                    <input type="checkbox" checked={selected.includes(sub._id)} onChange={() => toggle(sub._id)}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-3.5 h-3.5 text-gray-500" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{sub.email}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex text-[10px] font-bold px-2.5 py-1 rounded-full border ${getSourceStyle(sub.source)}`}>
                      {sub.source || "Website Footer"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-gray-500 font-medium">
                    {format(new Date(sub.createdAt), "MMM d, yyyy")}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => onDelete(sub._id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data.length > itemsPerPage && (
          <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
            <p className="text-xs text-gray-500 font-medium">{data.length} subscribers</p>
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
      </div>

      {/* Send Newsletter Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-2xl max-w-lg p-0 border-0 shadow-2xl">
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Send className="w-4 h-4 text-white" />
              </div>
              <DialogTitle className="text-base font-bold">Send Newsletter</DialogTitle>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-xs font-semibold text-blue-700">
              Sending to <strong>{selected.length}</strong> subscriber{selected.length !== 1 ? "s" : ""}
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Subject</label>
              <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Your newsletter subject…"
                className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Message</label>
              <textarea value={message} onChange={e => setMessage(e.target.value)} rows={5}
                placeholder="Write your newsletter content here…"
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-medium resize-none" />
            </div>
          </div>
          <div className="px-6 pb-5 flex gap-3">
            <button onClick={() => setOpen(false)}
              className="flex-1 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
              Cancel
            </button>
            <button onClick={handleSend} disabled={selected.length === 0}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50">
              <Send className="w-3.5 h-3.5" /> Send Now
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
