// src/components/admin/tables/BlogTable.jsx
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
// --- FIX: Import icons from their correct libraries ---
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Eye, Heart, Share2 } from "lucide-react"; // <-- Corrected imports
// --- END FIX ---
import { format } from "date-fns";

function BlogTable({
  blogsData,
  onEdit,
  onDelete,
  onAdd,
  onApprove,
  onReject,
}) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Blog Posts</h1>
        {onAdd && (
          <Button onClick={onAdd} className="flex items-center space-x-2">
            <PlusIcon className="h-5 w-5" />
            <span>New Post</span>
          </Button>
        )}
      </div>

      {blogsData.length > 0 ? (
        <Table className="min-w-full">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Created At</TableHead>
              {/* --- NEW STATS COLUMNS --- */}
              <TableHead className="text-center">
                <Eye className="h-4 w-4 inline-block" />
              </TableHead>
              <TableHead className="text-center">
                <Heart className="h-4 w-4 inline-block" />
              </TableHead>
              <TableHead className="text-center">
                <Share2 className="h-4 w-4 inline-block" />
              </TableHead>
              {/* --- END NEW STATS --- */}
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {blogsData.map((post) => (
              <TableRow
                key={post._id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <TableCell className="font-medium text-gray-900 max-w-xs truncate">
                  {post.title}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      post.status === "published" ? "default" : "secondary"
                    }
                    className={
                      post.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-700"
                    }
                  >
                    {post.status}
                  </Badge>
                </TableCell>
                <TableCell>{post.author?.name || "N/A"}</TableCell>
                <TableCell>
                  {format(new Date(post.createdAt), "MMM dd, yyyy")}
                </TableCell>
                {/* --- NEW STATS CELLS --- */}
                <TableCell className="text-center font-medium">
                  {post.viewCount || 0}
                </TableCell>
                <TableCell className="text-center font-medium text-red-600">
                  {post.likeCount || 0}
                </TableCell>
                <TableCell className="text-center font-medium text-blue-600">
                  {post.shareCount || 0}
                </TableCell>
                {/* --- END NEW STATS --- */}
                <TableCell>
                  <div className="flex space-x-2">
                    {onEdit && (
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => onEdit(post)}
                      >
                        <PencilIcon className="h-4 w-4" />
                      </Button>
                    )}
                    {onDelete && (
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => onDelete(post._id)}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </Button>
                    )}
                    {onApprove && post.status === "pending" && (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => onApprove(post)}
                      >
                        Approve
                      </Button>
                    )}
                    {onReject && post.status === "pending" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onReject(post)}
                      >
                        Reject
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No blog posts found.</p>
          <p className="text-gray-500 text-sm mt-2">
            Click "New Post" to get started.
          </p>
        </div>
      )}
    </div>
  );
}

export default BlogTable;
