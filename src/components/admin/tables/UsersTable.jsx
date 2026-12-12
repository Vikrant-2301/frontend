// src/components/admin/tables/UsersTable.jsx
"use client";
import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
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
  MoreVertical, Eye, Loader2, Shield, Users, Copy, ExternalLink, Calendar,
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { useAuth } from "@/hooks/useAuth";
import { useDebounce } from "@/hooks/useDebounce";
import Link from "next/link";
import DataTableShell from "./DataTableShell";

const formatPhone = (phone) => {
  if (!phone) return "—";
  return String(phone).trim() || "—";
};

const roleConfig = {
  admin:  { label: "Admin",  bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-200" },
  member: { label: "Member", bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  user:   { label: "User",   bg: "bg-gray-100",  text: "text-gray-600",   border: "border-gray-200" },
};

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="p-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] flex items-start gap-2.5 min-w-0">
    <Icon className="w-4 h-4 text-[#5C626B] flex-shrink-0 mt-0.5" />
    <div className="min-w-0">
      <p className="text-[11px] text-[#5C626B]">{label}</p>
      <p className="text-xs font-semibold text-[#111315] mt-0.5 break-all">{value || "—"}</p>
    </div>
  </div>
);

function UsersTable({ usersData = [], handleDeleteUser, loading, isAdmin, fetchData }) {
  const [deletingUserId, setDeletingUserId] = useState(null);
  const { user: authUser } = useAuth();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 250);
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [roleTargetUser, setRoleTargetUser] = useState(null);
  const [adminPassword, setAdminPassword] = useState("");
  const [updatingRole, setUpdatingRole] = useState(false);
  const [newRole, setNewRole] = useState("");
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortOrder, setSortOrder] = useState("newest");

  const adminUsers   = useMemo(() => usersData.filter(u => u.role === "admin"),  [usersData]);
  const regularUsers = useMemo(() => usersData.filter(u => u.role === "user"),   [usersData]);
  const memberUsers  = useMemo(() => usersData.filter(u => u.role === "member"), [usersData]);
  const legacyCount  = useMemo(() => usersData.filter(u => u.isLegacyUser).length, [usersData]);

  const currentList = useMemo(() => {
    if (activeTab === "admin")  return adminUsers;
    if (activeTab === "user")   return regularUsers;
    if (activeTab === "member") return memberUsers;
    if (activeTab === "legacy") return usersData.filter(u => u.isLegacyUser);
    return usersData;
  }, [activeTab, adminUsers, regularUsers, memberUsers, usersData]);

  const sortedList = useMemo(() => {
    return [...currentList].sort((a, b) => {
      const dA = new Date(a.createdAt || 0);
      const dB = new Date(b.createdAt || 0);
      return sortOrder === "newest" ? dB - dA : dA - dB;
    });
  }, [currentList, sortOrder]);

  const filteredUsers = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return sortedList;
    return sortedList.filter((u) => {
      const s = [
        u.name,
        `${u.firstName || ""} ${u.lastName || ""}`.trim(),
        u.username,
        u.email,
        u.phoneNumber,
        u.currentLocation,
        u.professionalTitle,
        u.nameOfOrganisation,
        u.role,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return s.includes(q);
    });
  }, [debouncedQuery, sortedList]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedUsers = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, safePage, pageSize]);

  const handleDelete = async (userId) => {
    setDeletingUserId(userId);
    try {
      await handleDeleteUser(userId);
    } finally {
      setDeletingUserId(null);
    }
  };

  const openRoleDialog = (user) => {
    setRoleTargetUser(user);
    setNewRole(user.role);
    setAdminPassword("");
    setRoleDialogOpen(true);
  };

  const submitRoleChange = async () => {
    if (!roleTargetUser || newRole === roleTargetUser.role) {
      toast("No change");
      setRoleDialogOpen(false);
      return;
    }
    setUpdatingRole(true);
    try {
      const res = await fetch("/api/admin/roles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authUser?.token || ""}`,
        },
        body: JSON.stringify({
          userId: roleTargetUser._id,
          email: roleTargetUser.email,
          newRole,
          adminPassword,
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Failed");
      toast.success("Role updated");
      setRoleDialogOpen(false);
      setViewDialogOpen(false);
      if (fetchData) fetchData();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setUpdatingRole(false);
    }
  };

  const handleExport = () => {
    if (!filteredUsers.length) {
      toast.error("No users to export");
      return;
    }
    try {
      const exportRows = filteredUsers.map((u, i) => ({
        "S.No.": i + 1,
        "Full Name": u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim(),
        "Email": u.email || "N/A",
        "Username": u.username ? `@${u.username}` : "N/A",
        "Role": u.role || "N/A",
        "Account Type": u.isLegacyUser ? "Legacy" : "Active",
        "Phone": formatPhone(u.phoneNumber),
        "Location": u.currentLocation || "N/A",
        "Organization": u.nameOfOrganisation || "N/A",
        "Professional Title": u.professionalTitle || "N/A",
        "Joined": new Date(u.createdAt).toLocaleDateString(),
      }));
      const ws = XLSX.utils.json_to_sheet(exportRows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Users");
      XLSX.writeFile(wb, `DiscoverArch_Users_${new Date().toISOString().split("T")[0]}.xlsx`);
      toast.success("Exported successfully");
    } catch {
      toast.error("Export failed");
    }
  };

  const getInitials = (u) => {
    const name = u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim();
    if (!name) return u.email?.charAt(0)?.toUpperCase() || "U";
    const parts = name.split(" ");
    return parts.length > 1
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();
  };

  const rc = (role) => roleConfig[role] || roleConfig.user;

  return (
    <>
      <DataTableShell
        title="Users & Roles"
        subtitle={`${usersData.length} total accounts (${adminUsers.length} admins, ${memberUsers.length} members)`}
        icon={Users}
        onExport={handleExport}
        filterTabs={[
          { key: "all", label: "All", count: usersData.length },
          { key: "user", label: "Users", count: regularUsers.length },
          { key: "member", label: "Members", count: memberUsers.length },
          { key: "admin", label: "Admins", count: adminUsers.length },
          ...(legacyCount > 0 ? [{ key: "legacy", label: "Legacy", count: legacyCount }] : []),
        ]}
        activeTab={activeTab}
        onTabChange={(k) => {
          setActiveTab(k);
          setCurrentPage(1);
        }}
        searchValue={query}
        onSearchChange={(v) => {
          setQuery(v);
          setCurrentPage(1);
        }}
        searchPlaceholder="Search name, email, location, org…"
        extraFilters={
          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
            className="h-9 px-3 text-xs font-semibold bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        }
        page={safePage}
        totalPages={totalPages}
        totalItems={filteredUsers.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setCurrentPage(1);
        }}
        loading={loading}
        emptyIcon={Users}
        emptyTitle="No users found"
        emptyDescription="Try adjusting your search or role filter."
      >
        <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E5E0] bg-[#F7F7F5]">
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">User</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Role</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Organization / title</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Phone</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B]">Joined</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-[#5C626B] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F1EC]">
                {paginatedUsers.map((user) => {
                  const cfg = rc(user.role);
                  const fullName = user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "—";
                  return (
                    <tr key={user._id || user.email} className="hover:bg-gray-50/70 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <Avatar className="h-9 w-9 border border-gray-100 flex-shrink-0">
                            <AvatarImage src={user.avatarUrl || `https://avatar.vercel.sh/${user.email}`} />
                            <AvatarFallback className="text-xs font-bold bg-gradient-to-br from-blue-100 to-indigo-200 text-blue-700">
                              {getInitials(user)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-sm font-bold text-gray-900 truncate">{fullName}</p>
                              {user.isLegacyUser && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                                  Legacy
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex text-[10px] font-bold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs font-semibold text-gray-800 truncate max-w-[200px]">
                          {user.nameOfOrganisation || "—"}
                        </p>
                        <p className="text-[11px] text-gray-400 truncate max-w-[200px]">
                          {user.professionalTitle || user.currentLocation || "—"}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-gray-600 whitespace-nowrap">
                        {formatPhone(user.phoneNumber)}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" }) : "—"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl shadow-lg border-gray-100">
                            <DropdownMenuItem onClick={() => { setViewUser(user); setViewDialogOpen(true); }}>
                              <Eye className="mr-2 h-4 w-4" /> View Details
                            </DropdownMenuItem>
                            {isAdmin && !user.isLegacyUser && (
                              <DropdownMenuItem onClick={() => openRoleDialog(user)}>
                                <Shield className="mr-2 h-4 w-4" /> Change Role
                              </DropdownMenuItem>
                            )}
                            {isAdmin && !user.isLegacyUser && (
                              <DropdownMenuItem
                                onClick={() => handleDelete(user._id)}
                                disabled={deletingUserId === user._id}
                                className="text-red-600"
                              >
                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-gray-100">
            {paginatedUsers.map((user) => {
              const cfg = rc(user.role);
              const fullName = user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "—";
              return (
                <div key={user._id || user.email} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar className="h-10 w-10 border border-gray-100 flex-shrink-0">
                        <AvatarImage src={user.avatarUrl || `https://avatar.vercel.sh/${user.email}`} />
                        <AvatarFallback className="text-xs font-bold bg-gradient-to-br from-blue-100 to-indigo-200 text-blue-700">
                          {getInitials(user)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{fullName}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                        {cfg.label}
                      </span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl shadow-lg border-gray-100">
                          <DropdownMenuItem onClick={() => { setViewUser(user); setViewDialogOpen(true); }}>
                            <Eye className="mr-2 h-4 w-4" /> View
                          </DropdownMenuItem>
                          {isAdmin && !user.isLegacyUser && (
                            <DropdownMenuItem onClick={() => openRoleDialog(user)}>
                              <Shield className="mr-2 h-4 w-4" /> Change Role
                            </DropdownMenuItem>
                          )}
                          {isAdmin && !user.isLegacyUser && (
                            <DropdownMenuItem onClick={() => handleDelete(user._id)} className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500 pl-13">
                    {user.nameOfOrganisation && <span>{user.nameOfOrganisation}</span>}
                    {user.phoneNumber && <span>{formatPhone(user.phoneNumber)}</span>}
                    {user.isLegacyUser && <span className="text-amber-600 font-semibold">Legacy</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </DataTableShell>

      {/* Role Dialog */}
      <Dialog open={roleDialogOpen} onOpenChange={setRoleDialogOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-md rounded-lg border border-[#E5E5E0] p-0 overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-[#E5E5E0] bg-[#F7F7F5]/60">
            <DialogHeader>
              <DialogTitle className="text-sm font-semibold text-[#111315]">Change user role</DialogTitle>
            </DialogHeader>
          </div>
          <div className="p-5 space-y-4">
            <p className="text-xs text-[#5C626B]">
              Updating permissions for <span className="font-semibold text-[#111315]">{roleTargetUser?.email}</span>
            </p>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-[#111315]">New role</Label>
              <Select value={newRole} onValueChange={setNewRole}>
                <SelectTrigger className="rounded-md border-[#E5E5E0] bg-[#F7F7F5] h-9 text-xs"><SelectValue placeholder="Select role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-[#111315]">Admin password confirmation</Label>
              <Input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter your admin password"
                className="rounded-md border-[#E5E5E0] bg-[#F7F7F5] h-9 text-xs"
              />
            </div>
          </div>
          <div className="px-5 py-3 border-t border-[#E5E5E0] bg-[#F7F7F5]/60 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRoleDialogOpen(false)} className="rounded-md h-8 text-xs border-[#E5E5E0]">Cancel</Button>
            <Button onClick={submitRoleChange} disabled={updatingRole || !adminPassword} className="rounded-md h-8 text-xs bg-[#111315] hover:bg-black text-white">
              {updatingRole ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Save role"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-xl max-h-[88vh] rounded-lg border border-[#E5E5E0] p-0 overflow-hidden flex flex-col bg-white">
          <DialogHeader className="sr-only">
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {viewUser && (
            <>
              {/* Clean Studio Header */}
              <div className="px-5 py-4 border-b border-[#E5E5E0] bg-[#F7F7F5]/60 flex items-center gap-3.5 pr-10">
                <Avatar className="h-12 w-12 border border-[#E5E5E0] flex-shrink-0">
                  <AvatarImage src={viewUser.avatarUrl || `https://avatar.vercel.sh/${viewUser.email}`} />
                  <AvatarFallback className="text-sm font-bold bg-[#111315] text-white">
                    {getInitials(viewUser)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-base text-[#111315] truncate">
                      {viewUser.name || `${viewUser.firstName || ""} ${viewUser.lastName || ""}`.trim() || "—"}
                    </p>
                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded border ${rc(viewUser.role).bg} ${rc(viewUser.role).text} ${rc(viewUser.role).border}`}>
                      {rc(viewUser.role).label}
                    </span>
                    {viewUser.isLegacyUser && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-[#D97706] border border-amber-200">
                        Legacy
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-xs text-[#5C626B] truncate">{viewUser.email}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(viewUser.email || "");
                        toast.success("Email copied");
                      }}
                      className="p-1 rounded hover:bg-[#E5E5E0]/60 text-[#5C626B] cursor-pointer"
                      title="Copy email"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    {viewUser.username && (
                      <Link
                        href={`/u/${viewUser.username}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] hover:underline"
                      >
                        @{viewUser.username} <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="p-5 overflow-y-auto flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InfoRow icon={Mail} label="Email address" value={viewUser.email} />
                  <InfoRow icon={Phone} label="Phone number" value={formatPhone(viewUser.phoneNumber)} />
                  <InfoRow icon={MapPin} label="Location" value={viewUser.currentLocation} />
                  <InfoRow icon={Briefcase} label="Professional title" value={viewUser.professionalTitle} />
                  <InfoRow icon={Building} label="Organization" value={viewUser.nameOfOrganisation} />
                  <InfoRow icon={GraduationCap} label="Graduation year" value={viewUser.yearOfGraduation} />
                </div>
              </div>

              {/* Clean Footer */}
              <div className="px-5 py-3 border-t border-[#E5E5E0] bg-[#F7F7F5]/60 flex items-center justify-between gap-2 text-xs text-[#5C626B]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#8B919A]" />
                  Joined{" "}
                  {viewUser.createdAt
                    ? new Date(viewUser.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "—"}
                </span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setViewDialogOpen(false)} className="rounded-md h-8 text-xs border-[#E5E5E0]">
                    Close
                  </Button>
                  {isAdmin && !viewUser.isLegacyUser && (
                    <Button
                      onClick={() => {
                        setViewDialogOpen(false);
                        openRoleDialog(viewUser);
                      }}
                      className="rounded-md h-8 text-xs bg-[#111315] hover:bg-black text-white"
                    >
                      Change role
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default UsersTable;
