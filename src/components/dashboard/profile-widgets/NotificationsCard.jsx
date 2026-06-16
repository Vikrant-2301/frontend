"use client";

import React, { useState, useEffect } from "react";
import { Bell, Check, Info, Trophy, Calendar, Megaphone, CheckCheck } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";

// ── Notification type config ──────────────────────────────────────────────────
const getTypeConfig = (title = "") => {
  const lower = title.toLowerCase();
  if (lower.includes("result") || lower.includes("winner") || lower.includes("award")) {
    return {
      icon: Trophy,
      gradient: "from-[#ff9500] to-[#ffcc02]",
      dot: "bg-amber-500",
    };
  }
  if (lower.includes("reminder") || lower.includes("deadline") || lower.includes("date")) {
    return {
      icon: Calendar,
      gradient: "from-[#34c759] to-[#30d158]",
      dot: "bg-emerald-500",
    };
  }
  if (lower.includes("competition") || lower.includes("launch")) {
    return {
      icon: Megaphone,
      gradient: "from-[#af52de] to-[#bf5af2]",
      dot: "bg-purple-500",
    };
  }
  return {
    icon: Info,
    gradient: "from-[#0071e3] to-[#34aadc]",
    dot: "bg-blue-500",
  };
};

// ── Single Notification Item ──────────────────────────────────────────────────
const NotificationItem = ({ notification, isNew, onRead }) => {
  const config = getTypeConfig(notification.title);
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      onClick={isNew ? onRead : undefined}
      className={`relative flex gap-3 px-4 py-3.5 border-b border-gray-50 last:border-0 transition-colors cursor-pointer ${
        isNew ? "bg-blue-50/40 hover:bg-blue-50/60" : "hover:bg-gray-50/80"
      }`}
    >
      {/* Icon */}
      <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm`}>
        <Icon className="w-3.5 h-3.5 text-white" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={`text-xs font-semibold leading-snug line-clamp-1 ${isNew ? "text-gray-900" : "text-gray-600"}`}>
            {notification.title || "Update"}
          </p>
          <span className="text-[10px] text-gray-400 whitespace-nowrap font-medium flex-shrink-0">
            {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
          </span>
        </div>
        {notification.message && (
          <p className={`text-xs mt-0.5 line-clamp-2 leading-relaxed ${isNew ? "text-gray-600" : "text-gray-400"}`}>
            {notification.message}
          </p>
        )}
      </div>

      {/* Unread dot */}
      {isNew && (
        <div className={`absolute top-4 right-3.5 w-2 h-2 rounded-full ${config.dot} shadow-sm ring-2 ring-white`} />
      )}
    </motion.div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
const NotificationsCard = ({ notifications: initialNotifications = [] }) => {
  const [notifications, setNotifications] = useState([]);
  const [readNotificationIds, setReadNotificationIds] = useState(new Set());

  useEffect(() => {
    setNotifications(initialNotifications);
    try {
      const stored = JSON.parse(localStorage.getItem("readNotifications") || "[]");
      setReadNotificationIds(new Set(stored));
    } catch {
      setReadNotificationIds(new Set());
    }
  }, [initialNotifications]);

  const handleMarkAsRead = (id) => {
    const newReadIds = new Set(readNotificationIds);
    newReadIds.add(id);
    setReadNotificationIds(newReadIds);
    localStorage.setItem("readNotifications", JSON.stringify(Array.from(newReadIds)));
  };

  const handleMarkAllRead = () => {
    const allIds = initialNotifications.map((n) => n._id);
    const newReadIds = new Set([...readNotificationIds, ...allIds]);
    setReadNotificationIds(newReadIds);
    localStorage.setItem("readNotifications", JSON.stringify(Array.from(newReadIds)));
  };

  const unreadCount = notifications.filter((n) => !readNotificationIds.has(n._id)).length;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header row — hidden here since parent already has header */}
      {unreadCount > 0 && (
        <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-500 font-medium">{unreadCount} unread</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleMarkAllRead}
            className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600 hover:text-blue-700 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <CheckCheck className="w-3 h-3" /> Mark all read
          </motion.button>
        </div>
      )}

      <ScrollArea className="flex-1">
        <AnimatePresence>
          {notifications.length > 0 ? (
            <div>
              {notifications.map((n) => (
                <NotificationItem
                  key={n._id}
                  notification={n}
                  isNew={!readNotificationIds.has(n._id)}
                  onRead={() => handleMarkAsRead(n._id)}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-40 text-center px-6"
            >
              <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
                <Bell className="w-4.5 h-4.5 text-gray-400" size={18} />
              </div>
              <p className="text-sm font-semibold text-gray-500 mb-1">All caught up!</p>
              <p className="text-xs text-gray-400">No new notifications right now.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </ScrollArea>
    </div>
  );
};

export default NotificationsCard;
