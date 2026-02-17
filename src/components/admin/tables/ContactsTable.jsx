// src/components/admin/tables/ContactsTable.jsx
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Reply,
  Trash2,
  Loader2,
  Eye,
  RotateCcw,
  CheckCircle,
  MoreHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import {
  replyToContact,
  closeContact,
  reopenContact,
} from "@/hooks/adminLocalApi";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import * as XLSX from 'xlsx';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ContactsTable({ data = [], onDelete, refreshData }) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const { user } = useAuth();

  // Search, Filter, Pagination State
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Normalize helper
  const normalize = (val) => String(val || "").toLowerCase();

  // Filter Data
  const filteredData = data.filter((item) => {
    const term = normalize(searchTerm);
    const matchesSearch =
      normalize(item.name).includes(term) ||
      normalize(item.email).includes(term) ||
      normalize(item.ticketId).includes(term) ||
      normalize(item.subject).includes(term);

    const matchesStatus =
      filterStatus === "all" ||
      item.status.toLowerCase() === filterStatus.toLowerCase();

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

  const exportToExcel = () => {
    const dataToExport = filteredData.map((item) => ({
      "Ticket ID": item.ticketId,
      "Name": item.name,
      "Email": item.email,
      "Subject": item.subject,
      "Message": item.message,
      "Status": item.status,
      "Date": new Date(item.createdAt).toLocaleDateString(),
    }));

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "SupportMessages");
    XLSX.writeFile(wb, "support_messages.xlsx");
  };

  const handleReply = async () => {
    if (!message.trim()) return toast.error("Message cannot be empty");

    setLoading(true);
    try {
      await replyToContact(selectedContact._id, {
        message,
        subject: `Re: Ticket #${selectedContact.ticketId}`,
        by: user?.email || user?.name || "Admin",
      });
      toast.success("Reply sent!");
      setReplyOpen(false);
      setMessage(""); // Clear message
      if (refreshData) refreshData();
    } catch (e) {
      toast.error("Failed to send reply");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = async (id) => {
    await toast.promise(closeContact(id), {
      loading: "Closing request...",
      success: "Request closed",
      error: "Failed to close",
    });
    refreshData?.();
  };

  const handleReopen = async (id) => {
    await toast.promise(reopenContact(id, user?.email || "Admin"), {
      loading: "Reopening...",
      success: "Request reopened",
      error: "Failed to reopen",
    });
    refreshData?.();
  };

  return (
    <>
    <Card className="w-full shadow-sm border-gray-100">
      <CardHeader className="pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            Support Messages <Badge variant="secondary" className="text-sm">{filteredData.length}</Badge>
          </CardTitle>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search ticket, name, subject..."
                className="pl-9 w-full sm:w-[250px] lg:w-[300px]"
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
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="replied">Replied</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={exportToExcel} title="Export to Excel">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="w-full overflow-x-auto">
        <Table className="w-full table-fixed md:table-auto">
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="w-[100px] font-semibold text-gray-600">Ticket ID</TableHead>
              <TableHead className="w-[200px] font-semibold text-gray-600">User</TableHead>
              <TableHead className="w-[200px] font-semibold text-gray-600">Subject</TableHead>
              <TableHead className="font-semibold text-gray-600">Message</TableHead>
              <TableHead className="w-[100px] font-semibold text-gray-600">Status</TableHead>
              <TableHead className="w-[120px] font-semibold text-gray-600">Date</TableHead>
              <TableHead className="w-[100px] font-semibold text-gray-600">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <TableRow key={item._id}>
                  <TableCell className="font-mono text-xs font-medium text-gray-600 py-4">
                    {item.ticketId}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="font-semibold text-gray-900">{item.name}</div>
                    <div className="text-xs text-blue-500">{item.email}</div>
                  </TableCell>
                  <TableCell className="max-w-xs truncate font-medium text-gray-800 py-4" title={item.subject}>
                    {item.subject}
                  </TableCell>
                  <TableCell className="max-w-xs truncate text-gray-500 py-4" title={item.message}>
                    {item.message}
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge
                      variant={
                        item.status === "Replied" ? "default" :  item.status === "Closed" ? "outline" : "secondary"
                      }
                      className="capitalize"
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-gray-500 py-4">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2">
                          <MoreHorizontal className="w-4 h-4" /> Actions
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>
                          Ticket #{item.ticketId}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedContact(item);
                            setViewOpen(true);
                          }}
                        >
                          <Eye className="w-4 h-4 mr-2" /> View Conversation
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedContact(item);
                            setReplyOpen(true);
                          }}
                        >
                          <Reply className="w-4 h-4 mr-2" /> Reply
                        </DropdownMenuItem>
                        {item.status !== "Closed" ? (
                          <DropdownMenuItem onClick={() => handleClose(item._id)}>
                            <CheckCircle className="w-4 h-4 mr-2" /> Close Request
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem
                            onClick={() => handleReopen(item._id)}
                          >
                            <RotateCcw className="w-4 h-4 mr-2" /> Reopen Request
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => onDelete(item._id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> Delete Ticket
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-48 text-center text-gray-500">
                     <div className="flex flex-col items-center gap-2">
                        <Search className="w-8 h-8 text-gray-300" />
                        <p>No results found for "{searchTerm}"</p>
                        <Button variant="link" onClick={() => { setSearchTerm(''); setFilterStatus('all'); }} className="text-blue-500">
                            Clear Filters
                        </Button>
                     </div>
                  </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
        </div>

        {/* Pagination Footer */}
         {filteredData.length > 0 && (
            <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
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

      <Dialog open={replyOpen} onOpenChange={setReplyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reply to {selectedContact?.name}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-gray-500 mb-2 bg-gray-50 p-2 rounded max-h-32 overflow-y-auto">
              {selectedContact?.message}
            </p>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your reply..."
              rows={5}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReplyOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleReply} disabled={loading}>
              {loading ? (
                <Loader2 className="animate-spin h-4 w-4 mr-2" />
              ) : (
                "Send Reply"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Conversation: #{selectedContact?.ticketId}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <div className="bg-gray-50 p-2 rounded">
              <div className="font-semibold">
                Subject: {selectedContact?.subject}
              </div>
              <div className="text-sm">Message: {selectedContact?.message}</div>
            </div>
            <div>
              <div className="font-semibold mb-2">Reply History</div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {(selectedContact?.replies || []).map((r, idx) => (
                  <div key={idx} className="border rounded p-2 text-sm">
                    <div className="text-gray-700">{r.message}</div>
                    <div className="text-xs text-gray-500">
                      By: {r.by || "Admin"} •{" "}
                      {new Date(r.sentAt).toLocaleString()}
                    </div>
                  </div>
                ))}
                {(!selectedContact?.replies ||
                  selectedContact.replies.length === 0) && (
                  <div className="text-sm text-gray-500">No replies yet.</div>
                )}
                <div className="pt-2">
                  <div className="font-semibold mb-1">Action History</div>
                  {(selectedContact?.events || []).map((ev, idx) => (
                    <div key={idx} className="text-xs text-gray-600">
                      {ev.type} • {ev.by || "System"} •{" "}
                      {new Date(ev.at).toLocaleString()}
                    </div>
                  ))}
                  {(!selectedContact?.events ||
                    selectedContact.events.length === 0) && (
                    <div className="text-xs text-gray-500">
                      No actions recorded.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
