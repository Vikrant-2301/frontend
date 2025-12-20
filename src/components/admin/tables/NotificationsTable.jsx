import React from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2 } from "lucide-react";

export default function NotificationsTable({ data = [], onAdd, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Notifications</h2>
        <Button onClick={onAdd}>
          <Plus className="w-4 h-4 mr-2" /> New Notification
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Message</TableHead>
            <TableHead>Audience</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((n) => (
            <TableRow key={n._id}>
              <TableCell className="font-semibold">{n.title}</TableCell>
              <TableCell className="truncate max-w-md" title={n.message}>
                {n.message}
              </TableCell>
              <TableCell>
                <Badge variant={n.audience === "all" ? "default" : "secondary"}>
                  {n.audience === "all"
                    ? "All Users"
                    : `Selected (${(n.recipients || []).length})`}
                </Badge>
              </TableCell>
              <TableCell className="text-xs text-gray-500">
                {new Date(n.createdAt).toLocaleString()}
              </TableCell>
              <TableCell>
                <Button
                  size="icon"
                  variant="destructive"
                  onClick={() => onDelete(n._id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                No notifications
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
