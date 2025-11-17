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
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
import { useDebounce } from "@/hooks/useDebounce"; // Import the debounce hook
import { Label } from "@/components/ui/label"; // <-- Make sure Label is imported

// A reusable component for displaying a piece of information
const InfoLine = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 text-sm">
    <div className="flex-shrink-0 text-gray-500">{icon}</div>
    <div>
      <p className="font-medium text-gray-800">{value || "Not provided"}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  </div>
);

function UsersTable({
  usersData,
  handleDeleteUser,
  loading,
  isAdmin,
  fetchData, // <-- Accept the fetchData prop
}) {
  const [deletingUserId, setDeletingUserId] = useState(null);
  const { user: authUser } = useAuth();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300); // Debounce search query
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [roleTargetUser, setRoleTargetUser] = useState(null);
  const [adminPassword, setAdminPassword] = useState("");
  const [updatingRole, setUpdatingRole] = useState(false);
  const [newRole, setNewRole] = useState("");
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure?")) {
      setDeletingUserId(userId);
      try {
        await handleDeleteUser(userId);
        toast.success("User deleted successfully");
        // No need to call fetchData here, as handleDeleteUser (from parent) already does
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

  // --- START: Optimized Filtering & Sorting ---
  // Memoize lists for tabs
  const adminUsers = useMemo(
    () => (usersData || []).filter((u) => u.role === "admin"),
    [usersData]
  );
  const regularUsers = useMemo(
    () => (usersData || []).filter((u) => u.role === "user"),
    [usersData]
  );

  // Memoize the list to be searched based on the active tab
  const currentList = useMemo(() => {
    if (activeTab === "admin") return adminUsers;
    if (activeTab === "user") return regularUsers;
    return usersData || [];
  }, [activeTab, adminUsers, regularUsers, usersData]);

  // Memoize the sorted list (for 'All' tab)
  const sortedList = useMemo(() => {
    if (activeTab !== "all") return currentList; // Already filtered by tab
    return [...currentList].sort((a, b) => {
      if (a.role === "admin" && b.role !== "admin") return -1;
      if (a.role !== "admin" && b.role === "admin") return 1;
      return 0;
    });
  }, [currentList, activeTab]);

  // Memoize the final filtered list based on the debounced query
  const filteredUsers = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return sortedList;

    return sortedList.filter((u) => {
      const s = [
        u.name,
        `${u.firstName || ""} ${u.lastName || ""}`.trim(),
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
      // --- FIX: Replace page reload with data re-fetch ---
      if (fetchData) {
        fetchData();
      }
      // --- END FIX ---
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
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search in current tab..."
            className="w-full sm:w-auto sm:max-w-xs"
          />
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="all">All ({usersData.length})</TabsTrigger>
            <TabsTrigger value="user">
              Users ({regularUsers.length})
            </TabsTrigger>
            <TabsTrigger value="admin">
              Admins ({adminUsers.length})
            </TabsTrigger>
          </TabsList>

          {/* Wrapper for all tab content to provide a consistent height */}
          <div className="min-h-[400px]">
            {filteredUsers.length > 0 ? (
              <>
                {/* --- Mobile Card View --- */}
                <div className="lg:hidden space-y-4">
                  {filteredUsers.map((user, index) => (
                    <div
                      key={user._id}
                      className="p-4 border rounded-lg bg-gray-50 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-lg">
                          {`#${index + 1} `}
                          {user.name || `${user.firstName} ${user.lastName}`}
                        </p>
                        <Badge
                          variant={
                            user.role === "admin" ? "destructive" : "secondary"
                          }
                        >
                          {user.role}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <InfoLine
                          icon={<Mail size={16} />}
                          label="Email"
                          value={user.email}
                        />
                        <InfoLine
                          icon={<Phone size={16} />}
                          label="Phone"
                          value={user.phoneNumber}
                        />
                        <InfoLine
                          icon={<Briefcase size={16} />}
                          label="Title"
                          value={user.professionalTitle}
                        />
                        <InfoLine
                          icon={<MapPin size={16} />}
                          label="Location"
                          value={user.currentLocation}
                        />
                        <InfoLine
                          icon={<Building size={16} />}
                          label="Organisation"
                          value={user.nameOfOrganisation}
                        />
                        <InfoLine
                          icon={<GraduationCap size={16} />}
                          label="Graduation Year"
                          value={user.yearOfGraduation}
                        />
                      </div>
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
                        <TableHead>Role</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Organisation</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((user, index) => (
                        <TableRow key={user._id}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>
                            <p className="font-bold">
                              {user.name ||
                                `${user.firstName} ${user.lastName}`}
                            </p>
                            <p className="text-xs text-gray-600">
                              {user.email}
                            </p>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                user.role === "admin"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <p className="text-xs">{user.phoneNumber}</p>
                          </TableCell>
                          <TableCell>
                            <p className="text-xs">{user.nameOfOrganisation}</p>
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
              </>
            ) : (
              <p className="text-center py-12 text-gray-500">
                No users found
                {query ? " matching your search." : " in this category."}
              </p>
            )}
          </div>
        </Tabs>
      </CardContent>

      {/* --- DIALOGS (No changes needed) --- */}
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
                <SelectItem value="admin">admin</SelectItem>
              </SelectContent>
            </Select>
            {/* --- FIX: Removed extra '>' --- */}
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
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {viewUser && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 py-4">
              <InfoLine
                icon={<Mail size={16} />}
                label="Email"
                value={viewUser.email}
              />
              <InfoLine
                icon={<Phone size={16} />}
                label="Phone"
                value={viewUser.phoneNumber}
              />
              <InfoLine
                icon={<MapPin size={16} />}
                label="Location"
                value={viewUser.currentLocation}
              />
              <InfoLine
                icon={<Briefcase size={16} />}
                label="Title"
                value={viewUser.professionalTitle}
              />
              <InfoLine
                icon={<Building size={16} />}
                label="Organisation"
                value={viewUser.nameOfOrganisation}
              />
              <InfoLine
                icon={<GraduationCap size={16} />}
                label="Graduation Year"
                value={viewUser.yearOfGraduation}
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
