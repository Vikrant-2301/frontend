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
import { toast } from "react-toastify";

function UsersTable({ usersData, fetchUsers, handleDeleteUser, loading }) {
  const [deletingUserId, setDeletingUserId] = useState(null);

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        setDeletingUserId(userId);
        await handleDeleteUser(userId);
        toast.success("User deleted successfully");
        fetchUsers();
      } catch (error) {
        toast.error(error.message || "Error deleting user");
      } finally {
        setDeletingUserId(null);
      }
    }
  };

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">All Users</h1>
        <div className="text-sm text-gray-500">
          Total Users: {usersData.length}
        </div>
      </div>

      {usersData.length > 0 ? (
        <Table className="min-w-full">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>First Name</TableHead>
              <TableHead>Last Name</TableHead>
              <TableHead>Professional Title</TableHead>
              <TableHead>Current Location</TableHead>
              <TableHead>Phone Number</TableHead>
              <TableHead>Year Of Graduation</TableHead>
              <TableHead>Organisation</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {usersData.map((user) => (
              <TableRow
                key={user._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <TableCell>{user.name || "—"}</TableCell>
                <TableCell>{user.email || "—"}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.role === "admin"
                        ? "bg-purple-100 text-purple-800"
                        : user.role === "instructor"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {user.role}
                  </span>
                </TableCell>
                <TableCell>{user.firstName || "—"}</TableCell>
                <TableCell>{user.lastName || "—"}</TableCell>
                <TableCell>{user.professionalTitle || "—"}</TableCell>
                <TableCell>{user.currentLocation || "—"}</TableCell>
                <TableCell>{user.phoneNumber || "—"}</TableCell>
                <TableCell>{user.yearOfGraduation || "—"}</TableCell>
                <TableCell>{user.nameOfOrganisation || "—"}</TableCell>
                <TableCell>
                  {new Date(user.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Button
                    variant="destructive"
                    onClick={() => handleDelete(user._id)}
                    disabled={deletingUserId === user._id}
                    className="flex items-center space-x-1"
                  >
                    {deletingUserId === user._id ? (
                      <>
                        <span className="animate-spin h-4 w-4 border-2 border-white rounded-full border-t-transparent"></span>
                        <span>Deleting...</span>
                      </>
                    ) : (
                      "Delete"
                    )}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No users found.</p>
          <p className="text-gray-500 text-sm mt-2">
            Users will appear here once they are added to the system.
          </p>
        </div>
      )}
    </div>
  );
}

export default UsersTable;
