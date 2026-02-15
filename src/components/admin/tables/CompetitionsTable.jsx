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
import { Pencil, Trash2, Plus, Loader2, FileSpreadsheet } from "lucide-react";
import { format } from "date-fns";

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

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Competitions</h2>
          <p className="text-muted-foreground">
            Manage your competitions and pricing here.
          </p>
        </div>
        <Button onClick={handleOpenAddCompetitionModal}>
          <Plus className="mr-2 h-4 w-4" /> Add Competition
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Price (National)</TableHead>
              <TableHead>Price (International)</TableHead>
              <TableHead>Sheet</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {competitionsData.length > 0 ? (
              competitionsData.map((comp) => (
                <TableRow key={comp._id}>
                  <TableCell className="font-medium">{comp.name}</TableCell>
                  <TableCell>
                    {comp.startDate
                      ? format(new Date(comp.startDate), "PPP")
                      : "N/A"}
                  </TableCell>
                  <TableCell>
                    {comp.endDate
                      ? format(new Date(comp.endDate), "PPP")
                      : "N/A"}
                  </TableCell>
                  <TableCell>₹{comp.priceNational}</TableCell>
                  <TableCell>${comp.priceInternational}</TableCell>
                  <TableCell>
                    {comp.googleSheetLink ? (
                      <a
                        href={comp.googleSheetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-800"
                        title="Open Linked Google Sheet"
                      >
                        <FileSpreadsheet className="h-5 w-5" />
                      </a>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => onEdit(comp)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleDeleteCompetition(comp._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-muted-foreground"
                >
                  No competitions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default CompetitionsTable;
