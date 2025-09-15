// components/tables/PostsTable.jsx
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
import {
  PlusIcon,
  TrashIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

function PostsTable({ postsData, fetchPosts, handleDeletePost, loading }) {
  const [deletingPostId, setDeletingPostId] = useState(null);

  const handleDelete = async (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        setDeletingPostId(postId);
        await handleDeletePost(postId);
        toast.success("Post deleted successfully");
        fetchPosts();
      } catch (error) {
        toast.error(error.message || "Error deleting post");
      } finally {
        setDeletingPostId(null);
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
        <h1 className="text-2xl font-bold text-gray-800">All Posts</h1>
        <div className="text-sm text-gray-500">
          Total Posts: {postsData.length}
        </div>
      </div>

      {postsData.length > 0 ? (
        <Table className="min-w-full">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Post ID
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Description
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Name
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Date
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                File
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Total Likes
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {postsData.map((post) => (
              <TableRow
                key={post._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <TableCell className="py-3 px-4 text-gray-900 font-mono text-sm">
                  {post._id}
                </TableCell>
                <TableCell className="py-3 px-4 text-gray-600 max-w-md truncate">
                  {post.description}
                </TableCell>
                <TableCell className="py-3 px-4 font-medium text-gray-900">
                  {post.name}
                </TableCell>
                <TableCell className="py-3 px-4 text-gray-600">
                  {new Date(post.date).toLocaleDateString()}
                </TableCell>
                <TableCell className="py-3 px-4">
                  <a
                    href={post.filename}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 space-x-1"
                  >
                    <span>View File</span>
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                  </a>
                </TableCell>
                <TableCell className="py-3 px-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {post.voteCount} likes
                  </span>
                </TableCell>
                <TableCell className="py-3 px-4">
                  <Button
                    variant="destructive"
                    onClick={() => handleDelete(post._id)}
                    disabled={deletingPostId === post._id}
                    className="flex items-center space-x-1"
                  >
                    {deletingPostId === post._id ? (
                      <>
                        <span className="animate-spin h-4 w-4 border-2 border-white rounded-full border-t-transparent"></span>
                        <span>Deleting...</span>
                      </>
                    ) : (
                      <TrashIcon className="h-4 w-4" />
                    )}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No posts found.</p>
          <p className="text-gray-500 text-sm mt-2">
            Posts will appear here when users create them.
          </p>
        </div>
      )}
    </div>
  );
}

export default PostsTable;
