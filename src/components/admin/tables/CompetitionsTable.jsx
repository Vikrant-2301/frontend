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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Pencil,
  Trash2,
  Plus,
  Loader2,
  FileSpreadsheet,
  Calendar,
  Globe,
  IndianRupee,
  MoreHorizontal,
} from "lucide-react";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function CompetitionsTable({
  competitionsData,
  onEdit,
  handleDeleteCompetition,
  handleOpenAddCompetitionModal,
  loading,
}) {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-8 w-8 text-blue-500" />
      </div>
    );
  }

  const getCompetitionStatus = (startDate, endDate) => {
    const now = new Date();
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;

    if (!start || !end) return "Unknown";
    if (now < start) return "Upcoming";
    if (now >= start && now <= end) return "Active";
    return "Ended";
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Active":
        return (
          <Badge className="bg-green-500 hover:bg-green-600">Active</Badge>
        );
      case "Upcoming":
        return (
          <Badge variant="outline" className="text-blue-500 border-blue-500">
            Upcoming
          </Badge>
        );
      case "Ended":
        return <Badge variant="secondary">Ended</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <Card className="w-full shadow-sm border-gray-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">Competitions</CardTitle>
          <CardDescription>
            Manage your competitions, timelines, and pricing strategies.
          </CardDescription>
        </div>
        <Button onClick={handleOpenAddCompetitionModal} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" /> Add Competition
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/50 hover:bg-gray-50/50">
                <TableHead className="w-[250px]">Competition Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Timeline</TableHead>
                <TableHead className="text-right">Price (National)</TableHead>
                <TableHead className="text-right">Price (Intl)</TableHead>
                <TableHead className="text-center">Sheet</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {competitionsData.length > 0 ? (
                competitionsData.map((comp) => {
                  const status = getCompetitionStatus(
                    comp.startDate,
                    comp.endDate
                  );
                  return (
                    <TableRow key={comp._id} className="hover:bg-gray-50/50">
                      <TableCell className="font-semibold text-gray-900">
                        {comp.name}
                      </TableCell>
                      <TableCell>{getStatusBadge(status)}</TableCell>
                      <TableCell>
                        <div className="flex flex-col text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Start:{" "}
                            {comp.startDate
                              ? format(new Date(comp.startDate), "MMM d, yyyy")
                              : "N/A"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            End:{" "}
                            {comp.endDate
                              ? format(new Date(comp.endDate), "MMM d, yyyy")
                              : "N/A"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                         <div className="flex items-center justify-end gap-1">
                            <IndianRupee className="h-3 w-3 text-gray-400" />
                            {comp.priceNational}
                         </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        <div className="flex items-center justify-end gap-1">
                            <Globe className="h-3 w-3 text-gray-400" />
                            ${comp.priceInternational}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {comp.googleSheetLink ? (
                          <a
                            href={comp.googleSheetLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center text-green-600 hover:text-green-800 bg-green-50 p-2 rounded-md transition-colors"
                            title="Open Linked Google Sheet"
                          >
                            <FileSpreadsheet className="h-5 w-5" />
                          </a>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                         <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                             <DropdownMenuItem onClick={() => onEdit(comp)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit Details
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                                className="text-red-600 focus:text-red-600"
                                onClick={() => handleDeleteCompetition(comp._id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No competitions found. Start by adding one!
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

export default CompetitionsTable;
