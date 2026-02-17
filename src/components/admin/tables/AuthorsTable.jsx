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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PencilIcon,
  TrashIcon,
  EyeIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { format } from "date-fns";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";

function AuthorsTable({ authorsData, onEdit, onDelete, onView, onAdd }) {
  // Search, Pagination State
  const [searchTerm, setSearchTerm] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 8;

  // Normalize helper
  const normalize = (val) => String(val || "").toLowerCase();

  // Filter Data
  const filteredData = authorsData.filter((author) => {
    const term = normalize(searchTerm);
    return normalize(author.name).includes(term) || normalize(author.email).includes(term);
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
      <CardHeader className="flex flex-col md:flex-row md:items-center justify-between space-y-0 pb-4 gap-4">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">Authors</CardTitle>
          <CardDescription>
            Manage content creators and their profiles.
          </CardDescription>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-[250px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search authors..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          {onAdd && (
            <Button onClick={onAdd} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
              <PlusIcon className="h-4 w-4" />
              <span>New Author</span>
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
              <TableHead>Author</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Article Count</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((author) => (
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
                    {onView && (
                      <Button variant="outline" size="icon" onClick={() => onView(author._id)}>
                        <EyeIcon className="h-4 w-4" />
                      </Button>
                    )}
                    {onEdit && (
                      <Button variant="outline" size="icon" onClick={() => onEdit(author)}>
                        <PencilIcon className="h-4 w-4" />
                      </Button>
                    )}
                    {onDelete && (
                      <Button variant="destructive" size="icon" onClick={() => onDelete(author._id)}>
                        <TrashIcon className="h-4 w-4" />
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
          <p className="text-gray-600 text-lg">No authors found matching your search.</p>
          <Button variant="link" onClick={() => setSearchTerm('')} className="text-blue-500 mt-2">
            Clear Search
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

export default AuthorsTable;
