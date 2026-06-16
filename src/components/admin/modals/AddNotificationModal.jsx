"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Megaphone, Users, User, Plus, Trash2, ChevronRight, Bell, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const audienceOptions = [
  {
    key: "all",
    icon: Users,
    label: "All Users",
    desc: "Send to every registered user",
    color: "bg-gradient-to-br from-blue-500 to-indigo-600",
  },
  {
    key: "selected",
    icon: User,
    label: "Selected Users",
    desc: "Choose specific recipients",
    color: "bg-gradient-to-br from-purple-500 to-pink-600",
  },
];

export default function AddNotificationModal({ isOpen, onClose, onSubmit, users = [] }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("all");
  const [recipients, setRecipients] = useState([{ name: "", email: "" }]);
  const [selectedUserEmails, setSelectedUserEmails] = useState([]);
  const [userSearch, setUserSearch] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setTitle(""); setMessage(""); setAudience("all");
      setRecipients([{ name: "", email: "" }]);
      setSelectedUserEmails([]); setUserSearch("");
    }
  }, [isOpen]);

  const addRecipient = () => setRecipients([...recipients, { name: "", email: "" }]);
  const removeRecipient = (i) => setRecipients(recipients.filter((_, idx) => idx !== i));
  const setField = (i, field, value) => {
    const next = [...recipients];
    next[i] = { ...next[i], [field]: value };
    setRecipients(next);
  };

  const toggleUser = (email) => {
    setSelectedUserEmails(prev => prev.includes(email) ? prev.filter(e => e !== email) : [...prev, email]);
  };

  const filteredUsers = (users || []).filter(u => {
    const name = [u.firstName, u.lastName].filter(Boolean).join(" ") || u.name || "";
    return name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email?.toLowerCase().includes(userSearch.toLowerCase());
  });

  const handleSubmit = () => {
    const fromUsers = (users || [])
      .filter(u => selectedUserEmails.includes(u.email))
      .map(u => ({
        name: [u.firstName, u.lastName].filter(Boolean).join(" ") || u.name || u.email,
        email: u.email,
      }));
    const manual = recipients.filter(r => r.email);
    const finalRecipients = audience === "selected" ? [...fromUsers, ...manual] : [];
    onSubmit({ title, message, audience, recipients: finalRecipients });
  };

  const totalRecipients = audience === "all"
    ? users.length
    : selectedUserEmails.length + recipients.filter(r => r.email).length;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[92vh] overflow-y-auto p-0 rounded-2xl border-0 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-white rounded-t-2xl sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-md">
              <Megaphone className="w-[18px] h-[18px] text-white" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-gray-900">Send Notification</DialogTitle>
              {totalRecipients > 0 && (
                <p className="text-[10px] text-gray-400 mt-0.5">
                  Sending to <strong className="text-purple-600">{totalRecipients}</strong> user{totalRecipients !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 bg-[#f9fafb] space-y-5">
          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
              <Bell className="w-3 h-3" /> Notification Title <span className="text-red-500">*</span>
            </label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g., Competition Results Announced"
              className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-medium placeholder:text-gray-300"
            />
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Message <span className="text-red-500">*</span></label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={4}
              placeholder="Write your notification message here…"
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-medium placeholder:text-gray-300 resize-none"
            />
          </div>

          {/* Audience selector */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Target Audience</label>
            <div className="grid grid-cols-2 gap-3">
              {audienceOptions.map(opt => {
                const isSelected = audience === opt.key;
                return (
                  <motion.button
                    key={opt.key}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setAudience(opt.key)}
                    className={`relative flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all ${
                      isSelected
                        ? "border-gray-900 bg-white shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl ${opt.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <opt.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${isSelected ? "text-gray-900" : "text-gray-600"}`}>{opt.label}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{opt.desc}</p>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-gray-900 rounded-full" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Selected users section */}
          <AnimatePresence>
            {audience === "selected" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 overflow-hidden"
              >
                {/* User list from DB */}
                {users?.length > 0 && (
                  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                      <p className="text-xs font-bold text-gray-700">Select from registered users</p>
                      {selectedUserEmails.length > 0 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                          {selectedUserEmails.length} selected
                        </span>
                      )}
                    </div>
                    <div className="p-3">
                      <div className="relative mb-2">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                        <input
                          value={userSearch}
                          onChange={e => setUserSearch(e.target.value)}
                          placeholder="Search users…"
                          className="w-full pl-8 pr-3 h-8 text-xs border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div className="max-h-40 overflow-y-auto space-y-1">
                        {filteredUsers.map(u => {
                          const name = [u.firstName, u.lastName].filter(Boolean).join(" ") || u.name || u.email;
                          const checked = selectedUserEmails.includes(u.email);
                          return (
                            <label key={u._id}
                              className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-pointer transition-colors ${
                                checked ? "bg-purple-50 border border-purple-200" : "hover:bg-gray-50"
                              }`}>
                              <input type="checkbox" checked={checked} onChange={() => toggleUser(u.email)}
                                className="w-3.5 h-3.5 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer" />
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-[9px] font-bold text-blue-700 flex-shrink-0">
                                {(name || "U").charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-gray-800 truncate">{name}</p>
                                <p className="text-[10px] text-gray-400 truncate">{u.email}</p>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Manual recipients */}
                <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-gray-700">Add manual recipients</p>
                    <button type="button" onClick={addRecipient}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                  {recipients.map((r, i) => (
                    <div key={i} className="grid grid-cols-2 gap-2">
                      <input placeholder="Name" value={r.name} onChange={e => setField(i, "name", e.target.value)}
                        className="h-9 px-3 text-xs border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 font-medium placeholder:text-gray-300" />
                      <div className="flex gap-1.5">
                        <input placeholder="Email" value={r.email} onChange={e => setField(i, "email", e.target.value)}
                          className="flex-1 h-9 px-3 text-xs border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 font-medium placeholder:text-gray-300" />
                        <button onClick={() => removeRecipient(i)}
                          className="p-1.5 rounded-xl hover:bg-red-50 hover:text-red-600 text-gray-400 transition-colors border border-gray-200">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-white rounded-b-2xl flex items-center justify-between">
          <button type="button" onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors">
            Cancel
          </button>
          <button type="button" onClick={handleSubmit} disabled={!title || !message}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors shadow-sm disabled:opacity-50">
            <Megaphone className="w-3.5 h-3.5" />
            Send Notification
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
