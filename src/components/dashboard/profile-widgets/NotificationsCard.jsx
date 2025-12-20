import React, { useState, useEffect } from "react";
import { Trophy, Calendar, Megaphone } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

const icons = {
  default: <Megaphone size={18} />,
  result: <Trophy size={18} />,
  reminder: <Calendar size={18} />,
};

const linkify = (text) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.split(urlRegex).map((part, i) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {part}
        </a>
      );
    }
    return part;
  });
};

const NotificationItem = ({
  icon,
  title,
  description,
  time,
  isNew,
  onRead,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLongMessage = description.length > 120;

  const handleClick = () => {
    if (isNew) onRead(); // Mark as read when clicked
    if (isLongMessage) setIsExpanded(!isExpanded);
  };

  return (
    <div
      className="flex items-start gap-4 py-3 cursor-pointer relative"
      onClick={handleClick}
    >
      {isNew && (
        <span className="absolute top-4 left-0 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
      )}
      <div
        className={`p-2.5 bg-gray-100 text-gray-600 rounded-full mt-1 ${
          isNew ? "ml-4" : ""
        }`}
      >
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm font-semibold text-gray-900 mb-1">
          {title || "Notification"}
        </div>
        <p className="text-sm text-gray-600">
          {isLongMessage && !isExpanded
            ? `${description.substring(0, 120)}...`
            : linkify(description)}
        </p>
        {isLongMessage && (
          <div className="text-xs font-semibold text-blue-600 mt-1">
            {isExpanded ? "Read less" : "Read more"}
          </div>
        )}
      </div>
      <p className="text-xs text-gray-400 whitespace-nowrap mt-1">{time}</p>
    </div>
  );
};

const NotificationsCard = ({ notifications: initialNotifications = [] }) => {
  const [notifications, setNotifications] = useState([]);
  const [readNotificationIds, setReadNotificationIds] = useState(new Set());

  // On component load, get the list of read IDs from browser storage
  useEffect(() => {
    setNotifications(initialNotifications);
    try {
      const storedReadIds = JSON.parse(
        localStorage.getItem("readNotifications") || "[]"
      );
      setReadNotificationIds(new Set(storedReadIds));
    } catch (error) {
      console.error(
        "Could not parse read notifications from localStorage",
        error
      );
      setReadNotificationIds(new Set());
    }
  }, [initialNotifications]);

  // Function to mark a single notification as read
  const handleMarkAsRead = (id) => {
    const newReadIds = new Set(readNotificationIds);
    newReadIds.add(id);
    setReadNotificationIds(newReadIds);
    localStorage.setItem(
      "readNotifications",
      JSON.stringify(Array.from(newReadIds))
    );
  };

  // Function to mark all currently visible notifications as read
  const handleMarkAllRead = () => {
    const allCurrentIds = initialNotifications.map((n) => n._id);
    const newReadIds = new Set([...readNotificationIds, ...allCurrentIds]);
    setReadNotificationIds(newReadIds);
    localStorage.setItem(
      "readNotifications",
      JSON.stringify(Array.from(newReadIds))
    );
  };

  const getIcon = (title) => {
    const lowerCaseTitle = title.toLowerCase();
    if (lowerCaseTitle.includes("result")) return icons.result;
    if (lowerCaseTitle.includes("reminder")) return icons.reminder;
    return icons.default;
  };

  const unreadCount = notifications.filter(
    (n) => !readNotificationIds.has(n._id)
  ).length;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            Mark all as read
          </button>
        )}
      </div>
      <div className="divide-y divide-gray-100 max-h-64 overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map((n) => {
            // A notification is "new" if its ID is NOT in our read list
            const isNew = !readNotificationIds.has(n._id);
            return (
              <NotificationItem
                key={n._id}
                icon={getIcon(n.title)}
                title={n.title}
                description={n.message}
                time={formatDistanceToNow(new Date(n.createdAt), {
                  addSuffix: true,
                })}
                isNew={isNew}
                onRead={() => handleMarkAsRead(n._id)}
              />
            );
          })
        ) : (
          <div className="text-center py-8 text-gray-500">
            You have no new notifications.
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsCard;
