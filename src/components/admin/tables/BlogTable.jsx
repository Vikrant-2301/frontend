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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { Eye, Heart, Share2, Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function BlogTable({
  blogsData,
  onEdit,
  onDelete,
  onAdd,
  onApprove,
  onReject,
}) {
  // Search, Filter, Pagination State
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Normalize helper
  const normalize = (val) => String(val || "").toLowerCase();

  // Filter Data
  const filteredData = blogsData.filter((post) => {
    const term = normalize(searchTerm);
    const matchesSearch =
      normalize(post.title).includes(term) ||
      normalize(post.author?.name).includes(term);

    const matchesStatus =
      filterStatus === "all" ||
      post.status.toLowerCase() === filterStatus.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };
  return (
    <Card className="w-full shadow-sm border-gray-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">Blog Posts</CardTitle>
          <CardDescription>
            Manage your blog content and publications.
          </CardDescription>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 w-full md:w-auto mt-4 md:mt-0">
          <div className="flex flex-col sm:flex-row gap-3">
             <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search title, author..."
                  className="pl-9 w-full sm:w-[200px] lg:w-[250px]"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              <Select
                value={filterStatus}
                onValueChange={(val) => {
                  setFilterStatus(val);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-full sm:w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
          </div>
          {onAdd && (
            <Button onClick={onAdd} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
              <PlusIcon className="h-4 w-4" />
              <span>New Post</span>
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>



      {paginatedData.length > 0 ? (
        <div className="rounded-md border">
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
            {paginatedData.map((post) => (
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

        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No blog posts found matching your criteria.</p>
          <Button variant="link" onClick={() => { setSearchTerm(''); setFilterStatus('all'); }} className="text-blue-500 mt-2">
            Clear Filters
          </Button>
        </div>
      )}

      {/* Pagination Footer */}
      {filteredData.length > 0 && (
        <div className="py-4 border-t flex items-center justify-between">
            <span className="text-sm text-gray-500">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} entries
            </span>
            <div className="flex items-center gap-2">
                <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium px-2">
                    Page {currentPage} of {totalPages}
                </span>
                <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
      )}

      </CardContent>
    </Card>
  );
}

export default BlogTable;
