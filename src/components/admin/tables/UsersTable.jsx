// src/components/admin/tables/UsersTable.jsx
"use client";
import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Mail, Briefcase, Trash2, Building, GraduationCap, Phone, MapPin,
  MoreVertical, Eye, Loader2, User, ChevronLeft, ChevronRight,
  Download, Search, Filter, Shield, Users,
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { useAuth } from "@/hooks/useAuth";
import { useDebounce } from "@/hooks/useDebounce";
import Link from "next/link";
import { motion } from "framer-motion";

const formatPhone = (phone) => {
  if (!phone) return "—";
  return String(phone).trim() || "—";
};

const roleConfig = {
  admin:  { label: "Admin",  bg: "bg-blue-50",   text: "text-blue-700",  border: "border-blue-200" },
  member: { label: "Member", bg: "bg-purple-50",  text: "text-purple-700",border: "border-purple-200" },
  user:   { label: "User",   bg: "bg-gray-100",   text: "text-gray-600",  border: "border-gray-200" },
};

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-gray-500" />
    </div>
    <div>
      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">{label}</p>
      <p className="text-sm font-semibold text-gray-900 mt-0.5 break-all">{value || "—"}</p>
    </div>
  </div>
);

// ── Tab pill ─────────────────────────────────────────────────────────────────
const TabPill = ({ label, count, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
      active
        ? "bg-gray-900 text-white shadow-sm"
        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
    }`}
  >
    {label}
    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
      active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
    }`}>{count}</span>
  </button>
);

function UsersTable({ usersData, handleDeleteUser, loading, isAdmin, fetchData }) {
  const [deletingUserId, setDeletingUserId] = useState(null);
  const { user: authUser } = useAuth();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [roleTargetUser, setRoleTargetUser] = useState(null);
  const [adminPassword, setAdminPassword] = useState("");
  const [updatingRole, setUpdatingRole] = useState(false);
  const [newRole, setNewRole] = useState("");
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortOrder, setSortOrder] = useState("newest");

  const adminUsers  = useMemo(() => (usersData || []).filter(u => u.role === "admin"),  [usersData]);
  const regularUsers= useMemo(() => (usersData || []).filter(u => u.role === "user"),   [usersData]);
  const memberUsers = useMemo(() => (usersData || []).filter(u => u.role === "member"), [usersData]);

  const currentList = useMemo(() => {
    if (activeTab === "admin")  return adminUsers;
    if (activeTab === "user")   return regularUsers;
    if (activeTab === "member") return memberUsers;
    return usersData || [];
  }, [activeTab, adminUsers, regularUsers, memberUsers, usersData]);

  const sortedList = useMemo(() => [...currentList].sort((a, b) => {
    const dA = new Date(a.createdAt || 0), dB = new Date(b.createdAt || 0);
    return sortOrder === "newest" ? dB - dA : dA - dB;
  }), [currentList, sortOrder]);

  const filteredUsers = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return sortedList;
    return sortedList.filter(u => {
      const s = [u.name, `${u.firstName || ""} ${u.lastName || ""}`.trim(), u.username, u.email, u.phoneNumber, u.currentLocation, u.professionalTitle, u.nameOfOrganisation, u.role]
        .filter(Boolean).join(" ").toLowerCase();
      return s.includes(q);
    });
  }, [debouncedQuery, sortedList]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  useMemo(() => setCurrentPage(1), [activeTab, debouncedQuery, sortOrder]);

  const handleDelete = async (userId) => {
    if (!window.confirm("Delete this user? This cannot be undone.")) return;
    setDeletingUserId(userId);
    try {
      await handleDeleteUser(userId);
      toast.success("User deleted");
    } catch (e) {
      toast.error(e.message || "Error deleting user");
    } finally {
      setDeletingUserId(null);
    }
  };

  const openRoleDialog = (user) => {
    setRoleTargetUser(user); setNewRole(user.role); setAdminPassword(""); setRoleDialogOpen(true);
  };

  const submitRoleChange = async () => {
    if (!roleTargetUser || newRole === roleTargetUser.role) { toast("No change"); setRoleDialogOpen(false); return; }
    setUpdatingRole(true);
    try {
      const res = await fetch("/api/admin/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${authUser?.token || ""}` },
        body: JSON.stringify({ userId: roleTargetUser._id, email: roleTargetUser.email, newRole, adminPassword }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Failed");
      toast.success("Role updated"); setRoleDialogOpen(false); setViewDialogOpen(false);
      if (fetchData) fetchData();
    } catch (e) { toast.error(e.message); }
    finally { setUpdatingRole(false); }
  };

  const handleExport = () => {
    if (!filteredUsers.length) { toast.error("No users to export"); return; }
    try {
      const data = filteredUsers.map((u, i) => ({
        "S.No.": i + 1,
        "Full Name": u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim(),
        "Email": u.email || "N/A",
        "Username": u.username ? `@${u.username}` : "N/A",
        "Role": u.role || "N/A",
        "Phone": formatPhone(u.phoneNumber),
        "Location": u.currentLocation || "N/A",
        "Organization": u.nameOfOrganisation || "N/A",
        "Professional Title": u.professionalTitle || "N/A",
        "Joined": new Date(u.createdAt).toLocaleDateString(),
      }));
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Users");
      XLSX.writeFile(wb, `DiscoverArch_Users_${new Date().toISOString().split("T")[0]}.xlsx`);
      toast.success("Exported successfully");
    } catch { toast.error("Export failed"); }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-16 bg-white rounded-xl animate-pulse border border-gray-100" />
        ))}
      </div>
    );
  }

  const getInitials = (u) => {
    const name = u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim();
    if (!name) return u.email?.charAt(0)?.toUpperCase() || "U";
    const parts = name.split(" ");
    return parts.length > 1 ? `${parts[0][0]}${parts[parts.length-1][0]}`.toUpperCase() : name.slice(0,2).toUpperCase();
  };

  const rc = (role) => roleConfig[role] || roleConfig.user;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Users</h2>
          <p className="text-sm text-gray-500 mt-0.5">{(usersData || []).length} total registered members</p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl transition-colors shadow-sm"
        >
          <Download className="w-4 h-4" /> Export Excel
        </button>
      </div>

      {/* Filters row */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-wrap items-center gap-3"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>

        {/* Tabs */}
        <div className="flex items-center gap-1 flex-wrap">
          <TabPill label="All"     count={(usersData||[]).length}  active={activeTab==="all"}    onClick={() => setActiveTab("all")} />
          <TabPill label="Users"   count={regularUsers.length}     active={activeTab==="user"}   onClick={() => setActiveTab("user")} />
          <TabPill label="Members" count={memberUsers.length}      active={activeTab==="member"} onClick={() => setActiveTab("member")} />
          <TabPill label="Admins"  count={adminUsers.length}       active={activeTab==="admin"}  onClick={() => setActiveTab("admin")} />
        </div>

        <div className="flex items-center gap-2 ml-auto flex-wrap">
          {/* Sort */}
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-36 h-9 text-xs rounded-xl border-gray-200">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search users…"
              className="pl-8 pr-4 h-9 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>

        {filteredUsers.length > 0 ? (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider w-10">#</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">User</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Username</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Joined</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Role</th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Contact</th>
                    <th className="text-right px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginatedUsers.map((user, index) => {
                    const num = (currentPage - 1) * itemsPerPage + index + 1;
                    const cfg = rc(user.role);
                    return (
                      <motion.tr
                        key={user._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.03 }}
                        className="hover:bg-blue-50/20 transition-colors"
                      >
                        <td className="px-5 py-3.5 text-xs text-gray-400 font-medium">{num}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9 border border-gray-100 flex-shrink-0">
                              <AvatarImage src={user.avatarUrl || `https://avatar.vercel.sh/${user.email}`} />
                              <AvatarFallback className="text-xs font-bold bg-gradient-to-br from-blue-100 to-indigo-200 text-blue-700">
                                {getInitials(user)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                                {user.name || `${user.firstName||""} ${user.lastName||""}`.trim() || "—"}
                                {user.authProvider === "google" && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 bg-blue-50 text-blue-500 border border-blue-200 rounded-full">G</span>
                                )}
                              </p>
                              <p className="text-xs text-gray-400 truncate max-w-[180px]">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          {user.username ? (
                            <Link href={`/profile/${user.username}`} target="_blank"
                              className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline">
                              @{user.username}
                            </Link>
                          ) : <span className="text-xs text-gray-400">—</span>}
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="text-xs font-semibold text-gray-700">{new Date(user.createdAt).toLocaleDateString()}</p>
                          <p className="text-[10px] text-gray-400">{new Date(user.createdAt).toLocaleTimeString()}</p>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                            {cfg.label}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="text-xs text-gray-600">{formatPhone(user.phoneNumber)}</p>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                                <MoreVertical className="w-4 h-4" />
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-xl shadow-lg border-gray-100 w-44">
                              <DropdownMenuItem onClick={() => { setViewUser(user); setViewDialogOpen(true); }}>
                                <Eye className="mr-2 h-4 w-4" /> View Details
                              </DropdownMenuItem>
                              {isAdmin && (
                                <DropdownMenuItem onClick={() => openRoleDialog(user)}>
                                  <Shield className="mr-2 h-4 w-4" /> Change Role
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem
                                onClick={() => handleDelete(user._id)}
                                disabled={deletingUserId === user._id}
                                className="text-red-600 focus:text-red-600 focus:bg-red-50"
                              >
                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-gray-50">
              {paginatedUsers.map((user, index) => {
                const cfg = rc(user.role);
                return (
                  <div key={user._id} className="p-4 hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-gray-100">
                          <AvatarImage src={`https://avatar.vercel.sh/${user.email}`} />
                          <AvatarFallback className="text-sm font-bold bg-gradient-to-br from-blue-100 to-indigo-200 text-blue-700">
                            {getInitials(user)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{user.name || `${user.firstName||""} ${user.lastName||""}`.trim() || "—"}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>{cfg.label}</span>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><MoreVertical className="w-4 h-4" /></button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl shadow-lg border-gray-100">
                            <DropdownMenuItem onClick={() => { setViewUser(user); setViewDialogOpen(true); }}><Eye className="mr-2 h-4 w-4" /> View</DropdownMenuItem>
                            {isAdmin && <DropdownMenuItem onClick={() => openRoleDialog(user)}><Shield className="mr-2 h-4 w-4" /> Change Role</DropdownMenuItem>}
                            <DropdownMenuItem onClick={() => handleDelete(user._id)} className="text-red-600"><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
              <p className="text-xs text-gray-500 font-medium">
                Showing {((currentPage-1)*itemsPerPage)+1}–{Math.min(currentPage*itemsPerPage, filteredUsers.length)} of {filteredUsers.length}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p-1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-gray-700 px-2">{currentPage} / {totalPages || 1}</span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <Users className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-sm font-semibold text-gray-500">No users found</p>
            <p className="text-xs text-gray-400 mt-1">Try adjusting your search or filter.</p>
          </div>
        )}
      </div>

      {/* ── Role Dialog ─────────────────────────────────────────────── */}
      <Dialog open={roleDialogOpen} onOpenChange={setRoleDialogOpen}>
        <DialogContent className="rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Change User Role</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <p className="text-sm text-gray-600">
              Changing role for <span className="font-bold text-gray-900">{roleTargetUser?.email}</span>
            </p>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">New Role</Label>
              <Select value={newRole} onValueChange={setNewRole}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Admin Verification</Label>
              <Input type="password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)}
                placeholder="Enter your admin password" className="rounded-xl" />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setRoleDialogOpen(false)} className="rounded-xl">Cancel</Button>
            <Button onClick={submitRoleChange} disabled={updatingRole || !adminPassword} className="rounded-xl bg-gray-900 hover:bg-black">
              {updatingRole ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm Change"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── View Dialog ─────────────────────────────────────────────── */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="rounded-2xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">User Details</DialogTitle>
          </DialogHeader>
          {viewUser && (
            <div className="space-y-5 py-2">
              {/* User header */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <Avatar className="h-14 w-14 border-2 border-white shadow">
                  <AvatarImage src={viewUser.avatarUrl || `https://avatar.vercel.sh/${viewUser.email}`} />
                  <AvatarFallback className="text-lg font-black bg-gradient-to-br from-blue-100 to-indigo-200 text-blue-700">
                    {getInitials(viewUser)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-gray-900">{viewUser.name || `${viewUser.firstName||""} ${viewUser.lastName||""}`.trim() || "—"}</p>
                  {viewUser.username && (
                    <Link href={`/profile/${viewUser.username}`} target="_blank" className="text-sm text-blue-600 hover:underline">
                      @{viewUser.username}
                    </Link>
                  )}
                  <span className={`inline-flex mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${rc(viewUser.role).bg} ${rc(viewUser.role).text} ${rc(viewUser.role).border}`}>
                    {rc(viewUser.role).label}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoRow icon={Mail}          label="Email"         value={viewUser.email} />
                <InfoRow icon={Phone}         label="Phone"         value={formatPhone(viewUser.phoneNumber)} />
                <InfoRow icon={MapPin}        label="Location"      value={viewUser.currentLocation} />
                <InfoRow icon={Briefcase}     label="Title"         value={viewUser.professionalTitle} />
                <InfoRow icon={Building}      label="Organization"  value={viewUser.nameOfOrganisation} />
                <InfoRow icon={GraduationCap} label="Graduated"     value={viewUser.yearOfGraduation} />
              </div>
              <p className="text-[10px] text-gray-400 text-center">
                Joined {new Date(viewUser.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)} className="rounded-xl">Close</Button>
            {isAdmin && viewUser && (
              <Button onClick={() => { setViewDialogOpen(false); openRoleDialog(viewUser); }} className="rounded-xl bg-gray-900 hover:bg-black">
                Change Role
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default UsersTable;
