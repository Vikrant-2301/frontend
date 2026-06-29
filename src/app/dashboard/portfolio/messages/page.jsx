"use client";

import React, { useState, useEffect } from "react";
import { usePortfolio } from "../layout";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Mail, Trash2, Eye, MailOpen, Inbox, Loader2, Clock, ChevronDown, ChevronUp,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

// ── Message Card ──────────────────────────────────────────────────────────────
const MessageCard = ({ msg, onMarkRead, onDelete }) => {
  const [expanded, setExpanded] = useState(false);

  const handleExpand = () => {
    setExpanded((v) => !v);
    if (!msg.isRead) onMarkRead(msg._id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className={`bg-white rounded-2xl border overflow-hidden transition-shadow hover:shadow-md ${
        msg.isRead ? "border-gray-100" : "border-violet-200 ring-1 ring-violet-200/50"
      }`}
    >
      {/* Header row */}
      <div
        className="flex items-center gap-4 px-5 py-4 cursor-pointer"
        onClick={handleExpand}
      >
        {/* Avatar */}
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${
          msg.isRead ? "bg-gray-100 text-gray-500" : "bg-violet-100 text-violet-700"
        }`}>
          {msg.senderName?.[0]?.toUpperCase() || "?"}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {!msg.isRead && <div className="w-2 h-2 bg-violet-500 rounded-full flex-shrink-0" />}
            <p className={`text-sm font-semibold truncate ${msg.isRead ? "text-gray-700" : "text-gray-900"}`}>
              {msg.senderName}
            </p>
          </div>
          <p className="text-xs text-gray-500 truncate">
            {msg.subject || msg.message.slice(0, 60) + (msg.message.length > 60 ? "…" : "")}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
          </span>
          {expanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </div>
      </div>

      {/* Expanded body */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-5 pb-5 pt-1 border-t border-gray-50">
              <div className="flex items-center gap-2 mb-3">
                <Mail className="w-3.5 h-3.5 text-gray-400" />
                <a href={`mailto:${msg.senderEmail}`} className="text-xs text-blue-600 hover:underline font-medium">
                  {msg.senderEmail}
                </a>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 rounded-xl p-4 border border-gray-100">
                {msg.message}
              </p>
              <div className="flex items-center gap-2 mt-4 justify-end">
                <button
                  onClick={() => onMarkRead(msg._id, !msg.isRead)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <MailOpen className="w-3.5 h-3.5" />
                  {msg.isRead ? "Mark Unread" : "Mark Read"}
                </button>
                <button
                  onClick={() => onDelete(msg._id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function MessagesPage() {
  const { authHeaders } = usePortfolio();
  const [messages, setMessages]   = useState([]);
  const [loading,  setLoading]    = useState(true);
  const [filter,   setFilter]     = useState("all"); // 'all' | 'unread' | 'read'

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/portfolio/messages", { headers: authHeaders });
      const data = await res.json();
      setMessages(data.messages || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);

  const handleMarkRead = async (id, value = true) => {
    await fetch(`/api/portfolio/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...authHeaders },
      body: JSON.stringify({ isRead: value }),
    });
    setMessages((prev) => prev.map((m) => m._id === id ? { ...m, isRead: value } : m));
  };

  const handleDelete = async (id) => {
    await fetch(`/api/portfolio/messages/${id}`, { method: "DELETE", headers: authHeaders });
    setMessages((prev) => prev.filter((m) => m._id !== id));
    toast.success("Message deleted");
  };

  const filtered = messages.filter((m) =>
    filter === "all"    ? true
    : filter === "unread" ? !m.isRead
    : m.isRead
  );
  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-900">Inbox</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {unreadCount > 0 ? `${unreadCount} unread message${unreadCount > 1 ? "s" : ""}` : "All caught up!"}
          </p>
        </div>
        {/* Filter tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {[["all", "All"], ["unread", "Unread"], ["read", "Read"]].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                filter === val ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {label}
              {val === "unread" && unreadCount > 0 && (
                <span className="ml-1.5 bg-violet-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Messages list */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-7 h-7 animate-spin text-violet-400" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 py-16 flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
            <Inbox className="w-6 h-6 text-gray-400" />
          </div>
          <p className="text-base font-bold text-gray-900">
            {filter === "unread" ? "No unread messages" : filter === "read" ? "No read messages" : "Inbox is empty"}
          </p>
          <p className="text-sm text-gray-500 text-center max-w-xs">
            Messages from your portfolio contact form will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((msg) => (
              <MessageCard
                key={msg._id}
                msg={msg}
                onMarkRead={handleMarkRead}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
