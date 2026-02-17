import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    <Card className="w-full shadow-sm border-gray-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">Notifications</CardTitle>
          <CardDescription>
            Manage system notifications sent to users.
          </CardDescription>
        </div>
        <Button onClick={onAdd} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" /> New Notification
        </Button>
      </CardHeader>
      <CardContent>
      <div className="rounded-md border">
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
      </CardContent>
    </Card>
  );
}
