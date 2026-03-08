// src/components/admin/tables/UsersTable.jsx
import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Mail,
  Briefcase,
  Trash2,
  Building,
  GraduationCap,
  Phone,
  MapPin,
  MoreVertical,
  Eye,
  Loader2,
  User,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { useAuth } from "@/hooks/useAuth";
import { useDebounce } from "@/hooks/useDebounce";
import { Label } from "@/components/ui/label";
import Link from "next/link";

// A reusable component for displaying a piece of information
const InfoLine = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 text-sm">
    <div className="flex-shrink-0 text-gray-500">{icon}</div>
    <div>
      <p className="font-medium text-gray-800 break-all">{value || "Not provided"}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  </div>
);

// Formats phone numbers retroactively for users who didn't enter a country code
const formatPhoneNumber = (phone) => {
  if (!phone) return "N/A";
  const strPhone = String(phone).trim();
  return strPhone || "N/A";
};

function UsersTable({
  usersData,
  handleDeleteUser,
  loading,
  isAdmin,
  fetchData,
}) {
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

  // Pagination & Sorting State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortOrder, setSortOrder] = useState("newest"); // "newest" | "oldest"

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure?")) {
      setDeletingUserId(userId);
      try {
        await handleDeleteUser(userId);
        toast.success("User deleted successfully");
      } catch (error) {
        toast.error(error.message || "Error deleting user");
      } finally {
        setDeletingUserId(null);
      }
    }
  };

  const openRoleDialog = (user) => {
    setRoleTargetUser(user);
    setNewRole(user.role);
    setAdminPassword("");
    setRoleDialogOpen(true);
  };

  const handleExportToExcel = () => {
    if (!filteredUsers || filteredUsers.length === 0) {
      toast.error("No users to export");
      return;
    }

    try {
      const exportData = filteredUsers.map((user, index) => ({
        "S.No.": index + 1,
        "Full Name": user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        "Auth Method": user.authProvider === 'google' ? 'Google' : 'Email/Password',
        "Username": user.username ? `@${user.username}` : "N/A",
        "Email": user.email || "N/A",
        "Phone Number": formatPhoneNumber(user.phoneNumber),
        "Role": user.role || "N/A",
        "Current Location": user.currentLocation || "N/A",
        "Professional Title": user.professionalTitle || "N/A",
        "Organization": user.nameOfOrganisation || "N/A",
        "Registered At": new Date(user.createdAt).toLocaleDateString() + " " + new Date(user.createdAt).toLocaleTimeString(),
      }));

      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
      XLSX.writeFile(workbook, `DiscoverArch_Users_${new Date().toISOString().split('T')[0]}.xlsx`);
      toast.success("Excel file downloaded successfully");
    } catch (error) {
      toast.error("Failed to export to Excel");
      console.error(error);
    }
  };

  // --- START: Optimized Filtering & Sorting ---
  const adminUsers = useMemo(
    () => (usersData || []).filter((u) => u.role === "admin"),
    [usersData]
  );
  const regularUsers = useMemo(
    () => (usersData || []).filter((u) => u.role === "user"),
    [usersData]
  );
  // UPDATED: Member logic
  const memberUsers = useMemo(
    () => (usersData || []).filter((u) => u.role === "member"),
    [usersData]
  );

  const currentList = useMemo(() => {
    if (activeTab === "admin") return adminUsers;
    if (activeTab === "user") return regularUsers;
    if (activeTab === "member") return memberUsers; // Handle member tab if you add one
    return usersData || [];
  }, [activeTab, adminUsers, regularUsers, memberUsers, usersData]);

  const sortedList = useMemo(() => {
    let list = [...currentList];
    
    // Sort by Date
    list.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    return list;
  }, [currentList, sortOrder]);

  const filteredUsers = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    let result = sortedList;
    
    if (q) {
      result = sortedList.filter((u) => {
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
    }
    return result;
  }, [debouncedQuery, sortedList]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  // Reset page when filter/sort changes
  useMemo(() => {
    setCurrentPage(1);
  }, [activeTab, debouncedQuery, sortOrder]);
  // --- END: Optimized Filtering & Sorting ---

  const openViewDialog = (user) => {
    setViewUser(user);
    setViewDialogOpen(true);
  };

  const submitRoleChange = async () => {
    if (!roleTargetUser) return;
    const selectedRole = newRole;
    if (selectedRole === roleTargetUser.role) {
      toast("No role change");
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
          newRole: selectedRole,
          adminPassword,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to change role");
      }
      toast.success("Role updated");
      setRoleDialogOpen(false);
      setViewDialogOpen(false);
      if (fetchData) {
        fetchData();
      }
    } catch (e) {
      toast.error(e.message);
    } finally {
      setUpdatingRole(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <CardTitle>All Users ({filteredUsers.length})</CardTitle>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto items-stretch sm:items-center">
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="gap-2 flex-1 sm:flex-none"
                onClick={handleExportToExcel}
              >
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Select value={sortOrder} onValueChange={setSortOrder}>
                <SelectTrigger className="w-[140px] flex-none">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users..."
              className="w-full sm:w-64"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto mb-4">
            {" "}
            {/* Responsive grid cols */}
            <TabsTrigger value="all" className="whitespace-nowrap">All ({usersData.length})</TabsTrigger>
            <TabsTrigger value="user">
              Users ({regularUsers.length})
            </TabsTrigger>
            <TabsTrigger value="member">
              Members ({memberUsers.length})
            </TabsTrigger>{" "}
            {/* Added Member Tab */}
            <TabsTrigger value="admin">
              Admins ({adminUsers.length})
            </TabsTrigger>
          </TabsList>

          <div className="min-h-[400px]">
            {filteredUsers.length > 0 ? (
              <>
                {/* --- Mobile Card View --- */}
                <div className="lg:hidden space-y-4">
                  {paginatedUsers.map((user, index) => (
                    <div
                      key={user._id}
                      className="p-4 border rounded-lg bg-gray-50 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-lg flex items-center gap-2">
                          {`#${(currentPage - 1) * itemsPerPage + index + 1} `}
                          {user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim()}
                          {user.authProvider === 'google' && (
                            <Badge variant="outline" className="text-xs py-0 h-5">Google</Badge>
                          )}
                        </p>
                        <Badge
                          variant={
                            user.role === "admin"
                              ? "destructive"
                              : user.role === "member"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {user.role}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* UPDATED: Added Username */}
                        <InfoLine
                          icon={<User size={16} />}
                          label="Username"
                          value={
                            user.username ? (
                              <Link
                                href={`/profile/${user.username}`}
                                target="_blank"
                                className="text-blue-600 hover:underline"
                              >
                                @{user.username}
                              </Link>
                            ) : (
                              "N/A"
                            )
                          }
                        />
                        <InfoLine
                          icon={<Mail size={16} />}
                          label="Email"
                          value={user.email}
                        />
                         <InfoLine
                          icon={<Building size={16} />}
                          label="Registered At"
                          value={new Date(user.createdAt).toLocaleDateString() + " " + new Date(user.createdAt).toLocaleTimeString()}
                        />
                        {/* ... other info lines ... */}
                      </div>
                      {/* ... dropdown menu ... */}
                      <div className="flex items-center justify-between pt-3 border-t mt-3">
                        <p className="text-xs text-gray-500">
                          Joined:{" "}
                          {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Actions"
                            >
                              <MoreVertical className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => openViewDialog(user)}
                            >
                              <Eye className="mr-2 h-4 w-4" /> View details
                            </DropdownMenuItem>
                            {isAdmin && (
                              <DropdownMenuItem
                                onClick={() => openRoleDialog(user)}
                              >
                                Change role
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              onClick={() => handleDelete(user._id)}
                              disabled={deletingUserId === user._id}
                              className="text-red-600"
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </div>

                {/* --- Desktop Table View --- */}
                <div className="hidden lg:block overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[50px]">S.No.</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Username</TableHead>
                        <TableHead>Registered At</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedUsers.map((user, index) => (
                        <TableRow key={user._id}>
                          <TableCell>
                            {(currentPage - 1) * itemsPerPage + index + 1}
                          </TableCell>
                          <TableCell>
                            <p className="font-bold flex items-center gap-2">
                              {user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim()}
                              {user.authProvider === 'google' && (
                                <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 bg-gray-100 text-gray-600 border-gray-300">Google</Badge>
                              )}
                            </p>
                            <p className="text-xs text-gray-600">{user.email}</p>
                          </TableCell>
                          <TableCell>
                            {user.username ? (
                              <Link
                                href={`/profile/${user.username}`}
                                target="_blank"
                                className="text-sm text-blue-600 font-medium hover:underline"
                              >
                                @{user.username}
                              </Link>
                            ) : (
                              <p className="text-sm text-blue-600 font-medium">-</p>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">{new Date(user.createdAt).toLocaleDateString()}</span>
                                <span className="text-xs text-gray-500">{new Date(user.createdAt).toLocaleTimeString()}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                user.role === "admin"
                                  ? "destructive"
                                  : user.role === "member"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <p className="text-xs">{formatPhoneNumber(user.phoneNumber)}</p>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  aria-label="Actions"
                                >
                                  <MoreVertical className="h-5 w-5" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => openViewDialog(user)}
                                >
                                  <Eye className="mr-2 h-4 w-4" /> View details
                                </DropdownMenuItem>
                                {isAdmin && (
                                  <DropdownMenuItem
                                    onClick={() => openRoleDialog(user)}
                                  >
                                    Change role
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem
                                  onClick={() => handleDelete(user._id)}
                                  disabled={deletingUserId === user._id}
                                  className="text-red-600"
                                >
                                  <Trash2 className="mr-2 h-4 w-4" /> Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                
                {/* Pagination Controls */}
                <div className="flex justify-between items-center mt-4">
                  <div className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-center py-12 text-gray-500">
                No users found matching your search.
              </p>
            )}
          </div>
        </Tabs>
      </CardContent>

      {/* --- DIALOGS --- */}
      <Dialog open={roleDialogOpen} onOpenChange={setRoleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change User Role</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-4">
            <p>
              Change role for{" "}
              <span className="font-semibold">{roleTargetUser?.email}</span>?
            </p>
            <Select value={newRole} onValueChange={setNewRole}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">user</SelectItem>
                <SelectItem value="member">member</SelectItem>{" "}
                {/* UPDATED: Added member option */}
                <SelectItem value="admin">admin</SelectItem>
              </SelectContent>
            </Select>
            <Label htmlFor="adminPassword">Admin Verification</Label>
            <Input
              id="adminPassword"
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Enter your admin password"
            />
          </div>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setRoleDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={submitRoleChange}
              disabled={updatingRole || !adminPassword}
            >
              {updatingRole ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Confirm Change"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Dialog remains similar, ensure it shows username */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {viewUser && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 py-4">
              <InfoLine
                icon={<User size={16} />}
                label="Username"
                value={
                  viewUser.username ? (
                    <Link
                      href={`/profile/${viewUser.username}`}
                      target="_blank"
                      className="text-blue-600 hover:underline"
                    >
                      @{viewUser.username}
                    </Link>
                  ) : (
                    "N/A"
                  )
                }
              />
              <InfoLine
                icon={<Mail size={16} />}
                label="Email"
                value={viewUser.email}
              />
              <InfoLine
                icon={<User size={16} />}
                label="Full Name"
                value={viewUser.name || `${viewUser.firstName || ''} ${viewUser.lastName || ''}`.trim()}
              />
              <InfoLine
                icon={<Phone size={16} />}
                label="Phone"
                value={formatPhoneNumber(viewUser.phoneNumber)}
              />
              <InfoLine
                icon={<GraduationCap size={16} />} // Using GraduationCap for Role/Title as generic placeholder if needed, or stick to User
                label="Role"
                value={viewUser.role}
              />
              <InfoLine
                icon={<MapPin size={16} />}
                label="Location"
                value={viewUser.currentLocation}
              />
              <InfoLine
                icon={<Briefcase size={16} />}
                label="Professional Title"
                value={viewUser.professionalTitle}
              />
              <InfoLine
                icon={<Building size={16} />}
                label="Organization"
                value={viewUser.nameOfOrganisation}
              />
              <InfoLine
                icon={<User size={16} />}
                label="Joined Date"
                value={new Date(viewUser.createdAt).toLocaleDateString()}
              />
            </div>
          )}
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setViewDialogOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

export default UsersTable;
