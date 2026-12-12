"use client";

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const PALETTE = ["#1D4ED8", "#0D9488", "#D97706", "#4F46E5", "#DC2626", "#0284C7"];

const DarkTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#121417] text-white px-3 py-2 rounded-lg shadow-lg border border-[#23272E] text-xs space-y-1">
      {label && <p className="font-semibold text-[#9CA3AF]">{label}</p>}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-[#D1D5DB]">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color || entry.payload?.fill || "#1D4ED8" }}
            />
            {entry.name}
          </span>
          <span className="font-semibold text-white tabular-nums">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

// ── 1. Inline KPI Sparkline ──────────────────────────────────────────────────
export const SparklineMini = ({ data = [], color = "#2563eb", id = "spark" }) => {
  const safeData = data.length > 0 ? data : [{ v: 0 }, { v: 2 }, { v: 1 }, { v: 4 }, { v: 3 }, { v: 5 }];
  return (
    <div className="h-10 w-24 flex-shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={safeData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
          <defs>
            <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.35} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            fill={`url(#grad-${id})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// ── 2. User Growth Area Chart (6 Months) ───────────────────────────────────────
export const UserGrowthAreaChart = ({ users = [] }) => {
  const chartData = useMemo(() => {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const months = [];
    for (let i = 0; i < 6; i++) {
      const d = new Date(sixMonthsAgo);
      d.setMonth(d.getMonth() + i);
      months.push(d.toLocaleString("default", { month: "short", year: "2-digit" }));
    }

    const buckets = months.reduce((acc, m) => {
      acc[m] = { name: m, active: 0, legacy: 0 };
      return acc;
    }, {});

    (Array.isArray(users) ? users : []).forEach((u) => {
      if (!u?.createdAt) return;
      const d = new Date(u.createdAt);
      if (Number.isNaN(d.getTime()) || d < sixMonthsAgo) return;
      const key = d.toLocaleString("default", { month: "short", year: "2-digit" });
      if (buckets[key]) {
        if (u.isLegacyUser) buckets[key].legacy += 1;
        else buckets[key].active += 1;
      }
    });

    return Object.values(buckets);
  }, [users]);

  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="areaActive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="areaLegacy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} dy={6} />
          <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
          <Tooltip content={<DarkTooltip />} />
          <Area type="monotone" dataKey="active" name="Active Signups" stroke="#2563eb" strokeWidth={2.5} fill="url(#areaActive)" />
          <Area type="monotone" dataKey="legacy" name="Legacy Accounts" stroke="#7c3aed" strokeWidth={2} fill="url(#areaLegacy)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// ── 3. User Role Distribution Donut Pie Chart ──────────────────────────────────
export const UserRolePieChart = ({ users = [] }) => {
  const { slices, total } = useMemo(() => {
    const safe = Array.isArray(users) ? users : [];
    const admins = safe.filter((u) => u.role === "admin").length;
    const members = safe.filter((u) => u.role === "member").length;
    const regular = safe.filter((u) => !u.role || u.role === "user").length;
    const list = [
      { name: "Users", value: regular, fill: "#2563eb" },
      { name: "Members", value: members, fill: "#7c3aed" },
      { name: "Admins", value: admins, fill: "#059669" },
    ].filter((d) => d.value > 0);
    return {
      slices: list.length > 0 ? list : [{ name: "No Users", value: 1, fill: "#e2e8f0" }],
      total: safe.length,
    };
  }, [users]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[160px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={slices}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={44}
              outerRadius={66}
              paddingAngle={2}
              strokeWidth={0}
            >
              {slices.map((entry, idx) => (
                <Cell key={idx} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<DarkTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-bold text-[#111315] tabular-nums">{total}</span>
          <span className="text-[11px] font-medium text-[#5C626B]">Accounts</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
        {slices.map((s) => (
          <div key={s.name} className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-600">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.fill }} />
            <span>{s.name}</span>
            <span className="text-gray-400 tabular-nums">({s.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── 4. Blog & Content Status Donut Pie Chart ───────────────────────────────────
export const ContentStatusPieChart = ({ blogs = [] }) => {
  const { slices, total } = useMemo(() => {
    const safe = Array.isArray(blogs) ? blogs : [];
    const published = safe.filter((b) => b.status?.toLowerCase() === "published").length;
    const pending = safe.filter((b) => b.status?.toLowerCase() === "pending").length;
    const draft = safe.filter((b) => !b.status || b.status?.toLowerCase() === "draft").length;
    const list = [
      { name: "Published", value: published, fill: "#10b981" },
      { name: "Pending", value: pending, fill: "#f59e0b" },
      { name: "Draft", value: draft, fill: "#64748b" },
    ].filter((d) => d.value > 0);
    return {
      slices: list.length > 0 ? list : [{ name: "No Posts", value: 1, fill: "#e2e8f0" }],
      total: safe.length,
    };
  }, [blogs]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[160px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={slices}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={44}
              outerRadius={66}
              paddingAngle={2}
              strokeWidth={0}
            >
              {slices.map((entry, idx) => (
                <Cell key={idx} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<DarkTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-bold text-[#111315] tabular-nums">{total}</span>
          <span className="text-[11px] font-medium text-[#5C626B]">Articles</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
        {slices.map((s) => (
          <div key={s.name} className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-600">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.fill }} />
            <span>{s.name}</span>
            <span className="text-gray-400 tabular-nums">({s.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── 5. Registrations by Competition Bar Chart ──────────────────────────────────
export const CompetitionRegistrationsBarChart = ({ dbRegistrations = [] }) => {
  const data = useMemo(() => {
    const counts = {};
    (Array.isArray(dbRegistrations) ? dbRegistrations : []).forEach((r) => {
      const name = r.competitionName || "Other";
      counts[name] = (counts[name] || 0) + 1;
    });
    const list = Object.entries(counts)
      .map(([name, count]) => ({
        name: name.length > 14 ? name.slice(0, 12) + "…" : name,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
    return list.length > 0 ? list : [{ name: "No Entries", count: 0 }];
  }, [dbRegistrations]);

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} dy={6} />
          <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
          <Tooltip content={<DarkTooltip />} />
          <Bar dataKey="count" name="Registrations" radius={[8, 8, 0, 0]} maxBarSize={40}>
            {data.map((_, i) => (
              <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ── 6. Platform Ecosystem Bar Chart ────────────────────────────────────────────
export const PlatformEcosystemBarChart = ({
  competitions = [],
  certifications = [],
  courses = [],
  authors = [],
  subscribers = [],
  contacts = [],
}) => {
  const data = useMemo(
    () => [
      { name: "Comps", count: competitions.length },
      { name: "Certs", count: certifications.length },
      { name: "Courses", count: courses.length },
      { name: "Authors", count: authors.length },
      { name: "Subs", count: subscribers.length },
      { name: "Tickets", count: contacts.length },
    ],
    [competitions.length, certifications.length, courses.length, authors.length, subscribers.length, contacts.length]
  );

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} dy={6} />
          <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
          <Tooltip content={<DarkTooltip />} />
          <Bar dataKey="count" name="Records" radius={[8, 8, 0, 0]} maxBarSize={36}>
            {data.map((_, i) => (
              <Cell key={i} fill={PALETTE[(i + 1) % PALETTE.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ── 7. Registration Type Donut Pie Chart (Team vs Individual) ──────────────────
export const RegistrationTypePieChart = ({ dbRegistrations = [] }) => {
  const { slices, total } = useMemo(() => {
    const safe = Array.isArray(dbRegistrations) ? dbRegistrations : [];
    const team = safe.filter((r) => r.registrationType === "team").length;
    const solo = safe.filter((r) => r.registrationType !== "team").length;
    const list = [
      { name: "Individual", value: solo, fill: "#2563eb" },
      { name: "Team", value: team, fill: "#ec4899" },
    ].filter((d) => d.value > 0);
    return {
      slices: list.length > 0 ? list : [{ name: "No Entries", value: 1, fill: "#e2e8f0" }],
      total: safe.length,
    };
  }, [dbRegistrations]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[155px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={slices} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={42} outerRadius={64} paddingAngle={3} strokeWidth={0}>
              {slices.map((entry, idx) => <Cell key={idx} fill={entry.fill} />)}
            </Pie>
            <Tooltip content={<DarkTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-black text-gray-900 tabular-nums">{total}</span>
          <span className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider">Entries</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
        {slices.map((s) => (
          <div key={s.name} className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-600">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.fill }} />
            <span>{s.name}</span>
            <span className="text-gray-400 tabular-nums">({s.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── 8. Support Tickets Donut Pie Chart ─────────────────────────────────────────
export const SupportTicketsPieChart = ({ contacts = [] }) => {
  const { slices, total } = useMemo(() => {
    const safe = Array.isArray(contacts) ? contacts : [];
    const open = safe.filter((c) => !c.status || c.status?.toLowerCase() === "open").length;
    const replied = safe.filter((c) => c.status?.toLowerCase() === "replied").length;
    const closed = safe.filter((c) => c.status?.toLowerCase() === "closed").length;
    const list = [
      { name: "Open", value: open, fill: "#f59e0b" },
      { name: "Replied", value: replied, fill: "#3b82f6" },
      { name: "Closed", value: closed, fill: "#10b981" },
    ].filter((d) => d.value > 0);
    return {
      slices: list.length > 0 ? list : [{ name: "No Tickets", value: 1, fill: "#e2e8f0" }],
      total: safe.length,
    };
  }, [contacts]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[155px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={slices} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={42} outerRadius={64} paddingAngle={3} strokeWidth={0}>
              {slices.map((entry, idx) => <Cell key={idx} fill={entry.fill} />)}
            </Pie>
            <Tooltip content={<DarkTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-black text-gray-900 tabular-nums">{total}</span>
          <span className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider">Tickets</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
        {slices.map((s) => (
          <div key={s.name} className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-600">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.fill }} />
            <span>{s.name}</span>
            <span className="text-gray-400 tabular-nums">({s.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Backward-compatible wrapper
export const SampleCharts = ({ users = [] }) => <UserGrowthAreaChart users={users} />;
