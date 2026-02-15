"use client";

import React, { useState, useEffect } from "react";
import { Bell, Check, Info, Trophy, Calendar } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

const icons = {
  default: <Info size={16} />,
  result: <Trophy size={16} />,
  reminder: <Calendar size={16} />,
};

const NotificationItem = ({
  icon,
  title,
  description,
  time,
  isNew,
  onRead,
}) => {
  return (
    <div
      onClick={isNew ? onRead : undefined}
      className={`
        relative flex gap-3 p-4 transition-colors cursor-pointer border-b border-gray-50 last:border-0
        ${isNew ? "bg-blue-50/30" : "hover:bg-gray-50"}
      `}
    >
      <div className={`mt-0.5 text-gray-400`}>{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <p
            className={`text-sm font-medium ${isNew ? "text-gray-900" : "text-gray-600"}`}
          >
            {title || "Update"}
          </p>
          <span className="text-[10px] text-gray-400 whitespace-nowrap">
            {time}
          </span>
        </div>
        <p
          className={`text-xs mt-1 line-clamp-2 ${isNew ? "text-gray-700" : "text-gray-500"}`}
        >
          {description}
        </p>
      </div>
      {isNew && (
        <div className="absolute top-4 right-2 w-2 h-2 rounded-full bg-blue-600 ring-4 ring-blue-50/0" />
      )}
    </div>
  );
};

const NotificationsCard = ({ notifications: initialNotifications = [] }) => {
  const [notifications, setNotifications] = useState([]);
  const [readNotificationIds, setReadNotificationIds] = useState(new Set());

  useEffect(() => {
    setNotifications(initialNotifications);
    try {
      const storedReadIds = JSON.parse(
        localStorage.getItem("readNotifications") || "[]",
      );
      setReadNotificationIds(new Set(storedReadIds));
    } catch {
      setReadNotificationIds(new Set());
    }
  }, [initialNotifications]);

  const handleMarkAsRead = (id) => {
    const newReadIds = new Set(readNotificationIds);
    newReadIds.add(id);
    setReadNotificationIds(newReadIds);
    localStorage.setItem(
      "readNotifications",
      JSON.stringify(Array.from(newReadIds)),
    );
  };

  const handleMarkAllRead = () => {
    const allCurrentIds = initialNotifications.map((n) => n._id);
    const newReadIds = new Set([...readNotificationIds, ...allCurrentIds]);
    setReadNotificationIds(newReadIds);
    localStorage.setItem(
      "readNotifications",
      JSON.stringify(Array.from(newReadIds)),
    );
  };

  const getIcon = (title) => {
    const lower = title?.toLowerCase() || "";
    if (lower.includes("result")) return icons.result;
    if (lower.includes("reminder")) return icons.reminder;
    return icons.default;
  };

  const unreadCount = notifications.filter(
    (n) => !readNotificationIds.has(n._id),
  ).length;

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Bell size={18} className="text-gray-900" />
          <h3 className="font-bold text-gray-900">Notifications</h3>
          {unreadCount > 0 && (
            <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleMarkAllRead}
            className="h-6 w-6"
            title="Mark all read"
          >
            <Check size={14} className="text-gray-400 hover:text-blue-600" />
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div>
          {notifications.length > 0 ? (
            notifications.map((n) => (
              <NotificationItem
                key={n._id}
                icon={getIcon(n.title)}
                title={n.title}
                description={n.message}
                time={formatDistanceToNow(new Date(n.createdAt), {
                  addSuffix: true,
                })}
                isNew={!readNotificationIds.has(n._id)}
                onRead={() => handleMarkAsRead(n._id)}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-center px-6">
              <p className="text-gray-400 text-sm">No new notifications.</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

export default NotificationsCard;
