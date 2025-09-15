// components/tables/RegistrationsTable.jsx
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
import { UsersIcon, CalendarIcon, AcademicCapIcon } from "@heroicons/react/24/outline";

function RegistrationsTable({
  registrationsData,
  fetchRegistrations,
  handleOpenTeamMembersModal,
  loading
}) {
  const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (loading) return <LoadingSpinner />;

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">All Registrations</h1>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Total Registrations: {registrationsData.length}
          </div>
        </div>
      </div>

      {registrationsData.length > 0 ? (
        <div className="max-h-[600px] overflow-y-auto overflow-x-auto whitespace-nowrap rounded-lg border border-gray-200">
          <Table className="min-w-full">
            <TableHeader className="bg-gray-50 sticky top-0 z-10">
              <TableRow>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Full Name</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Email</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Phone Number</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Date of Birth</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Course</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Academic Year</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">College Name</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Registration Type</TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Team Members</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {registrationsData.map((reg) => (
                <TableRow
                  key={reg._id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="py-3 px-4 font-medium text-gray-900">{reg.fullName}</TableCell>
                  <TableCell className="py-3 px-4 text-gray-600">{reg.email}</TableCell>
                  <TableCell className="py-3 px-4 font-mono text-sm">{reg.phoneNumber}</TableCell>
                  <TableCell className="py-3 px-4">
                    <div className="flex items-center space-x-1 text-gray-600">
                      <CalendarIcon className="h-4 w-4" />
                      <span>{formatDate(reg.dob)}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-3 px-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {reg.course}
                    </span>
                  </TableCell>
                  <TableCell className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <AcademicCapIcon className="h-4 w-4 text-gray-500" />
                      <span>{reg.academicYear}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-3 px-4 text-gray-600">{reg.collegeName}</TableCell>
                  <TableCell className="py-3 px-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {reg.registrationType}
                    </span>
                  </TableCell>
                  <TableCell className="py-3 px-4">
                    {reg.teamMembers && reg.teamMembers.length > 0 ? (
                      <Button
                        onClick={() => handleOpenTeamMembersModal(reg.teamMembers)}
                        className="flex items-center space-x-1 bg-purple-600 hover:bg-purple-700"
                      >
                        <UsersIcon className="h-4 w-4" />
                        <span>View Team</span>
                      </Button>
                    ) : (
                      <span className="text-gray-500 italic">Individual</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No registrations found.</p>
          <p className="text-gray-500 text-sm mt-2">Registration data will appear here once students start registering for courses.</p>
        </div>
      )}
    </div>
  );
}

export default RegistrationsTable;
