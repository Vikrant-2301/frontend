// src/components/admin/tables/UsersTable.jsx
import React, { useState } from "react";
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
  Mail,
  Briefcase,
  Calendar,
  Trash2,
  User,
  Building,
  GraduationCap,
  Phone,
  MapPin,
} from "lucide-react";
import { toast } from "react-hot-toast";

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

function UsersTable({ usersData, handleDeleteUser, loading }) {
  const [deletingUserId, setDeletingUserId] = useState(null);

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

  if (loading) {
    return (
      <div className="text-center py-12">
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Users ({usersData.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {usersData.length > 0 ? (
          <>
            {/* --- Mobile Card View --- */}
            <div className="lg:hidden space-y-4">
              {usersData.map((user) => (
                <div
                  key={user._id}
                  className="p-4 border rounded-lg bg-gray-50 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-lg">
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
                      Joined: {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(user._id)}
                      disabled={deletingUserId === user._id}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      {deletingUserId === user._id ? "..." : "Delete"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* --- Desktop Table View --- */}
            <div className="hidden lg:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Professional</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {usersData.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell>
                        <p className="font-bold">
                          {user.name || `${user.firstName} ${user.lastName}`}
                        </p>
                        <p className="text-xs text-gray-600">{user.email}</p>
                      </TableCell>
                      <TableCell>
                        <p>{user.phoneNumber || "N/A"}</p>
                        <p className="text-xs text-gray-600">
                          {user.currentLocation}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p>{user.professionalTitle || "N/A"}</p>
                        <p className="text-xs text-gray-600">
                          {user.nameOfOrganisation}
                        </p>
                      </TableCell>
                      <TableCell>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDelete(user._id)}
                          disabled={deletingUserId === user._id}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        ) : (
          <p className="text-center py-12 text-gray-500">No users found.</p>
        )}
      </CardContent>
    </Card>
  );
}

export default UsersTable;
