"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Bell,
  Megaphone,
  Clock,
  Trophy,
} from "lucide-react";

const REMINDERS_KEY = "da_admin_reminders_v1";

const DEFAULT_REMINDERS = [
  { id: "r1", text: "Review pending blog submissions", priority: "high", done: false },
  { id: "r2", text: "Verify open support tickets and replies", priority: "high", done: false },
  { id: "r3", text: "Audit competition registration deadlines", priority: "normal", done: false },
];

export const AdminCalendarWidget = ({ competitions = [] }) => {
  const [cursor, setCursor] = useState(() => new Date());

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const monthLabel = cursor.toLocaleString("default", { month: "long", year: "numeric" });

  const eventsMap = useMemo(() => {
    const map = {};
    (Array.isArray(competitions) ? competitions : []).forEach((c) => {
      [
        { date: c.startDate, type: "Start", color: "bg-[#1D4ED8]" },
        { date: c.endDate, type: "Deadline", color: "bg-[#DC2626]" },
        { date: c.resultDate, type: "Results", color: "bg-[#0D9488]" },
      ].forEach((ev) => {
        if (!ev.date) return;
        const d = new Date(ev.date);
        if (Number.isNaN(d.getTime())) return;
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        if (!map[key]) map[key] = [];
        map[key].push({ title: c.name, type: ev.type, color: ev.color, date: d });
      });
    });
    return map;
  }, [competitions]);

  const upcomingEvents = useMemo(() => {
    const now = new Date();
    const list = [];
    Object.values(eventsMap).forEach((arr) => {
      arr.forEach((ev) => {
        if (ev.date >= new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
          list.push(ev);
        }
      });
    });
    return list.sort((a, b) => a.date - b.date).slice(0, 3);
  }, [eventsMap]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 flex flex-col justify-between min-w-0 h-full">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-[#0D9488]" />
            <div>
              <h3 className="text-[14px] font-semibold text-[#111315]">Schedule & deadlines</h3>
              <p className="text-xs text-[#5C626B]">{monthLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCursor(new Date(year, month - 1, 1))}
              className="p-1 rounded-md hover:bg-[#F7F7F5] text-[#5C626B]"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCursor(new Date(year, month + 1, 1))}
              className="p-1 rounded-md hover:bg-[#F7F7F5] text-[#5C626B]"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 text-center mb-1 border-b border-[#F1F1EC] pb-1">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <span key={d} className="text-[11px] font-medium text-[#5C626B]">
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center pt-1">
          {cells.map((day, idx) => {
            if (!day) return <div key={idx} className="h-7" />;
            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear();
            const evs = eventsMap[`${year}-${month}-${day}`] || [];
            return (
              <div
                key={idx}
                title={evs.map((e) => `${e.title} (${e.type})`).join(", ")}
                className={`relative h-7 rounded-md flex flex-col items-center justify-center text-xs font-medium ${
                  isToday
                    ? "bg-[#111315] text-white font-semibold"
                    : evs.length > 0
                    ? "bg-[#1D4ED8]/10 text-[#1D4ED8] font-semibold"
                    : "text-[#111315] hover:bg-[#F7F7F5]"
                }`}
              >
                {day}
                {evs.length > 0 && (
                  <span className={`w-1 h-1 rounded-full ${isToday ? "bg-[#60A5FA]" : evs[0].color} mt-0.5`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-[#E5E5E0] space-y-1.5">
        <p className="text-xs font-medium text-[#5C626B]">Upcoming milestones</p>
        {upcomingEvents.length === 0 ? (
          <p className="text-xs text-[#8B919A]">No upcoming competition dates</p>
        ) : (
          upcomingEvents.map((ev, i) => (
            <div key={i} className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 text-[#111315] font-medium truncate">
                <Trophy className="w-3.5 h-3.5 text-[#D97706] flex-shrink-0" />
                <span className="truncate">{ev.title}</span>
                <span className="text-[#5C626B]">({ev.type})</span>
              </span>
              <span className="text-[11px] font-semibold text-[#5C626B] flex-shrink-0 tabular-nums">
                {ev.date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export const AdminRemindersWidget = () => {
  const [reminders, setReminders] = useState(DEFAULT_REMINDERS);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("normal");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMINDERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setReminders(parsed);
      }
    } catch {}
  }, []);

  const persist = (next) => {
    setReminders(next);
    try {
      localStorage.setItem(REMINDERS_KEY, JSON.stringify(next));
    } catch {}
  };

  const addReminder = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const next = [
      { id: String(Date.now()), text: input.trim(), priority, done: false },
      ...reminders,
    ];
    persist(next);
    setInput("");
  };

  const toggle = (id) => {
    persist(reminders.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));
  };

  const remove = (id) => {
    persist(reminders.filter((r) => r.id !== id));
  };

  const openCount = reminders.filter((r) => !r.done).length;

  return (
    <div className="bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 flex flex-col min-w-0 h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#D97706]" />
          <div>
            <h3 className="text-[14px] font-semibold text-[#111315]">Studio reminders</h3>
            <p className="text-xs text-[#5C626B]">{openCount} open tasks</p>
          </div>
        </div>
      </div>

      <form onSubmit={addReminder} className="flex items-center gap-1.5 mb-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task or reminder…"
          className="flex-1 min-w-0 h-8 px-2.5 text-xs bg-[#F7F7F5] focus:bg-white border border-[#E5E5E0] rounded-md outline-none focus:border-[#1D4ED8]"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="h-8 px-2 text-xs font-medium bg-[#F7F7F5] border border-[#E5E5E0] rounded-md outline-none"
        >
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
        <button
          type="submit"
          className="h-8 w-8 rounded-md bg-[#111315] hover:bg-black text-white flex items-center justify-center flex-shrink-0"
          aria-label="Add reminder"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="space-y-1.5 flex-1 overflow-y-auto max-h-[210px] pr-0.5">
        {reminders.length === 0 ? (
          <p className="text-xs text-[#8B919A] text-center py-6">No reminders added</p>
        ) : (
          reminders.map((r) => (
            <div
              key={r.id}
              className={`flex items-center justify-between gap-2 p-2 rounded-md border transition-colors ${
                r.done ? "bg-[#F7F7F5] border-[#E5E5E0] opacity-60" : "bg-white border-[#E5E5E0] hover:bg-[#F7F7F5]/60"
              }`}
            >
              <button
                onClick={() => toggle(r.id)}
                className="flex items-center gap-2 min-w-0 flex-1 text-left"
              >
                {r.done ? (
                  <CheckSquare className="w-4 h-4 text-[#0D9488] flex-shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-[#8B919A] flex-shrink-0" />
                )}
                <span className={`text-xs font-medium truncate ${r.done ? "line-through text-[#8B919A]" : "text-[#111315]"}`}>
                  {r.text}
                </span>
              </button>
              <div className="flex items-center gap-1 flex-shrink-0">
                {r.priority === "high" && !r.done && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-red-50 text-[#DC2626] border border-red-200">
                    High
                  </span>
                )}
                <button
                  onClick={() => remove(r.id)}
                  className="p-1 rounded text-[#8B919A] hover:text-[#DC2626]"
                  aria-label="Delete reminder"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export const AdminNotificationsWidget = ({ notifications = [], onBroadcast, onViewAll }) => {
  const recent = (Array.isArray(notifications) ? notifications : []).slice(0, 4);

  return (
    <div className="bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 flex flex-col justify-between min-w-0 h-full">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#1D4ED8]" />
            <div>
              <h3 className="text-[14px] font-semibold text-[#111315]">Notifications</h3>
              <p className="text-xs text-[#5C626B]">{notifications.length} sent broadcasts</p>
            </div>
          </div>
          {onBroadcast && (
            <button
              onClick={onBroadcast}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#111315] hover:bg-black text-white text-xs font-medium"
            >
              <Megaphone className="w-3.5 h-3.5" /> Send notice
            </button>
          )}
        </div>

        {recent.length === 0 ? (
          <p className="text-xs text-[#8B919A] text-center py-6">No notifications broadcast yet.</p>
        ) : (
          <div className="divide-y divide-[#F1F1EC]">
            {recent.map((n, idx) => (
              <div key={n._id || idx} className="py-2.5 first:pt-0 last:pb-0 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#111315] truncate">{n.title || "Announcement"}</p>
                  <span className="text-[11px] text-[#5C626B] flex-shrink-0 tabular-nums">
                    {n.createdAt
                      ? new Date(n.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
                      : ""}
                  </span>
                </div>
                <p className="text-xs text-[#5C626B] line-clamp-1">{n.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {onViewAll && (
        <button
          onClick={onViewAll}
          className="mt-3 pt-2.5 border-t border-[#E5E5E0] text-xs font-medium text-[#1D4ED8] hover:underline text-left"
        >
          Manage all notifications
        </button>
      )}
    </div>
  );
};
