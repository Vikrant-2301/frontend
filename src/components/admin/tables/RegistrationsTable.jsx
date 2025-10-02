// src/components/admin/tables/RegistrationsTable.jsx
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
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users as TeamIcon,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  Building,
} from "lucide-react";

function RegistrationsTable({ registrationsData, onViewTeam, loading }) {
  const formatDate = (dateString) => {
    if (!dateString || isNaN(new Date(dateString))) return "N/A";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p>Loading registrations...</p>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Registrations ({registrationsData.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {registrationsData.length > 0 ? (
          <>
            {/* --- Mobile Card View --- */}
            <div className="lg:hidden space-y-4">
              {registrationsData.map((reg) => (
                <div
                  key={reg._id}
                  className="p-4 border rounded-lg bg-gray-50 space-y-3"
                >
                  <p className="font-bold text-lg">{reg.fullName}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <Mail size={14} /> {reg.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={14} /> {reg.phoneNumber}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building size={14} /> {reg.collegeName}
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap size={14} /> {reg.course} -{" "}
                      {reg.academicYear}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t mt-3">
                    <Badge
                      variant={
                        reg.registrationType === "team"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {reg.registrationType}
                    </Badge>
                    {reg.teamMembers?.length > 0 && (
                      <Button
                        size="sm"
                        onClick={() => onViewTeam(reg.teamMembers)}
                      >
                        <TeamIcon className="h-4 w-4 mr-2" /> View Team
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* --- Desktop Table View --- */}
            <div className="hidden lg:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Participant</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Academics</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrationsData.map((reg) => (
                    <TableRow key={reg._id}>
                      <TableCell>
                        <p className="font-bold">{reg.fullName}</p>
                        <p className="text-xs text-gray-600">
                          {reg.nationality}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p>{reg.email}</p>
                        <p className="text-xs text-gray-600">
                          {reg.phoneNumber}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p>{reg.collegeName}</p>
                        <p className="text-xs text-gray-600">
                          {reg.course} - {reg.academicYear}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-4">
                          <Badge
                            variant={
                              reg.registrationType === "team"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {reg.registrationType}
                          </Badge>
                          {reg.teamMembers?.length > 0 && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onViewTeam(reg.teamMembers)}
                            >
                              <TeamIcon className="h-4 w-4 mr-2" /> View Team
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        ) : (
          <p className="text-center py-12 text-gray-500">
            No registrations found.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

export default RegistrationsTable;
