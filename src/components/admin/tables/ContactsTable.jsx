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
import { toast } from "react-hot-toast";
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

// 1. Set default empty array for data
export default function ContactsTable({ data = [], onDelete, refreshData }) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const { user } = useAuth();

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
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4">Support Messages</h2>

      {/* 2. Add check for empty data */}
      {!data || data.length === 0 ? (
        <div className="text-center py-10 text-gray-500 border rounded-md bg-gray-50">
          No messages found.
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* 3. Use safe mapping just in case */}
            {data?.map((item) => (
              <TableRow key={item._id}>
                <TableCell className="font-mono text-xs">
                  {item.ticketId}
                </TableCell>
                <TableCell>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-xs text-gray-500">{item.email}</div>
                </TableCell>
                <TableCell className="max-w-xs truncate" title={item.subject}>
                  {item.subject}
                </TableCell>
                <TableCell className="max-w-xs truncate" title={item.message}>
                  {item.message}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      item.status === "Replied" ? "default" : "secondary"
                    }
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-gray-500">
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
            ))}
          </TableBody>
        </Table>
      )}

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
    </div>
  );
}
