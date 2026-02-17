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
import { Trash2, Send, CheckSquare } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { toast } from "sonner";
import { sendNewsletter } from "@/hooks/adminLocalApi";

export default function NewsletterTable({ data = [], onDelete }) {
  const [selected, setSelected] = useState([]);
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const toggle = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };
  const allSelected = selected.length === data.length && data.length > 0;
  const toggleAll = () => {
    setSelected(allSelected ? [] : data.map((d) => d._id));
  };
  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) return toast.error("Subject and message required");
    await toast.promise(sendNewsletter({ ids: selected, subject, message }), {
      loading: "Sending newsletter...",
      success: "Newsletter sent",
      error: "Failed to send",
    });
    setOpen(false);
    setSubject("");
    setMessage("");
    setSelected([]);
  };

  return (
    <Card className="w-full shadow-sm border-gray-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">
            Subscribers ({data.length})
          </CardTitle>
          <CardDescription>
            Manage your newsletter subscribers and send updates.
          </CardDescription>
        </div>
        <Button
          onClick={() => setOpen(true)}
          disabled={selected.length === 0}
          className="gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <Send className="w-4 h-4" /> Send Newsletter
        </Button>
      </CardHeader>
      <CardContent>
      <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <button onClick={toggleAll} title={allSelected ? "Unselect all" : "Select all"} className="p-1 border rounded">
                <CheckSquare className="w-4 h-4" />
              </button>
            </TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Date Subscribed</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((sub) => (
            <TableRow key={sub._id}>
              <TableCell>
                <input type="checkbox" checked={selected.includes(sub._id)} onChange={() => toggle(sub._id)} />
              </TableCell>
              <TableCell className="font-medium">{sub.email}</TableCell>
              <TableCell>
                {sub.source ? (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      sub.source.toLowerCase().includes("architopia") ||
                      sub.source.toLowerCase().includes("priority")
                        ? "bg-blue-100 text-blue-700 border border-blue-200"
                        : "bg-gray-100 text-gray-700 border border-gray-200"
                    }`}
                  >
                    {sub.source}
                  </span>
                ) : (
                  <span className="text-gray-400 text-xs italic">Website Footer</span>
                )}
              </TableCell>
              <TableCell>{format(new Date(sub.createdAt), "PPP")}</TableCell>
              <TableCell>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-red-500"
                  onClick={() => onDelete(sub._id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Send Newsletter</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              <Input
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
              <Textarea
                placeholder="Message"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <p className="text-sm text-gray-500">
                Recipients: {selected.length}
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSend} disabled={selected.length === 0}>
                Send
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
