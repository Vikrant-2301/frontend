import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

function NotificationsTable({ notificationsData }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Message</TableHead>
          <TableHead>Target</TableHead>
          <TableHead>Date Sent</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {notificationsData.map((notif) => (
          <TableRow key={notif._id}>
            <TableCell className="font-medium">{notif.title}</TableCell>
            <TableCell>{notif.message}</TableCell>
            <TableCell>
              {notif.user ? (
                <Badge variant="secondary">{notif.user.email}</Badge>
              ) : (
                <Badge>Global</Badge>
              )}
            </TableCell>
            <TableCell>{format(new Date(notif.createdAt), "PPP p")}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default NotificationsTable;
