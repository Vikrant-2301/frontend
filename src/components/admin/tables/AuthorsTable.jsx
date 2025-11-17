// src/components/admin/tables/AuthorsTable.jsx
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  PencilIcon,
  TrashIcon,
  EyeIcon,
  PlusIcon, // <-- FIX: Import PlusIcon
} from "@heroicons/react/24/outline";
import { format } from "date-fns";

function AuthorsTable({ authorsData, onEdit, onDelete, onView, onAdd }) {
  // <-- FIX: Add onAdd prop
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow p-6">
      {/* --- FIX: Added this header --- */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Authors</h1>
        <Button onClick={onAdd} className="flex items-center space-x-2">
          <PlusIcon className="h-5 w-5" />
          <span>New Author</span>
        </Button>
      </div>
      {/* --- END FIX --- */}

      {authorsData.length > 0 ? (
        <Table className="min-w-full">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Author</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Article Count</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {authorsData.map((author) => (
              <TableRow
                key={author._id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={author.image} alt={author.name} />
                      <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-gray-900">
                      {author.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-gray-600 max-w-sm truncate">
                  {author.description || "No description provided."}
                </TableCell>
                <TableCell className="text-center">
                  {/* --- FIX: This will now be populated correctly by the service --- */}
                  {author.articles?.length || 0}
                </TableCell>
                <TableCell>
                  {format(new Date(author.createdAt), "MMM dd, yyyy")}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => onView(author._id)}
                    >
                      <EyeIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => onEdit(author)}
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => onDelete(author._id)}
                    >
                      <TrashIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No authors found.</p>
          <p className="text-gray-500 text-sm mt-2">
            Click "New Author" to add one.
          </p>
        </div>
      )}
    </div>
  );
}

export default AuthorsTable;
