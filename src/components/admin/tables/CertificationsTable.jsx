// components/tables/CertificationsTable.jsx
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
import { toast } from "react-toastify";
import {
  PlusIcon,
  TrashIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

function CertificationsTable({
  certificationsData,
  fetchCertifications,
  handleDeleteCertification,
  handleOpenAddCertificationModal,
  loading,
}) {
  const [deletingCertId, setDeletingCertId] = useState(null);

  const handleDelete = async (certificationId) => {
    if (window.confirm("Are you sure you want to delete this certification?")) {
      try {
        setDeletingCertId(certificationId);
        await handleDeleteCertification(certificationId);
        toast.success("Certification deleted successfully");
        fetchCertifications();
      } catch (error) {
        toast.error(error.message || "Error deleting certification");
      } finally {
        setDeletingCertId(null);
      }
    }
  };

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">All Certifications</h1>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Total Certifications: {certificationsData.length}
          </div>
          <Button
            onClick={handleOpenAddCertificationModal}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Add Certification</span>
          </Button>
        </div>
      </div>

      {certificationsData.length > 0 ? (
        <Table className="min-w-full">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Email
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Serial Number
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                User ID
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                File Name
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                File URL
              </TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {certificationsData.map((cert) => (
              <TableRow
                key={cert._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <TableCell className="py-3 px-4 font-medium text-gray-900">
                  {cert.email}
                </TableCell>
                <TableCell className="py-3 px-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    {cert.certificateSerialNumber}
                  </span>
                </TableCell>
                <TableCell className="py-3 px-4 text-gray-900 font-mono text-sm">
                  {cert.userId}
                </TableCell>
                <TableCell className="py-3 px-4 text-gray-600">
                  {cert.fileName}
                </TableCell>
                <TableCell className="py-3 px-4">
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 space-x-1"
                  >
                    <span>View File</span>
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                  </a>
                </TableCell>
                <TableCell className="py-3 px-4">
                  <Button
                    variant="destructive"
                    onClick={() => handleDelete(cert._id)}
                    disabled={deletingCertId === cert._id}
                    className="flex items-center space-x-1"
                  >
                    {deletingCertId === cert._id ? (
                      <>
                        <span className="animate-spin h-4 w-4 border-2 border-white rounded-full border-t-transparent"></span>
                        <span>Deleting...</span>
                      </>
                    ) : (
                      <TrashIcon className="h-4 w-4" />
                    )}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No certifications found.</p>
          <p className="text-gray-500 text-sm mt-2">
            Click the "Add Certification" button to create your first
            certification.
          </p>
        </div>
      )}
    </div>
  );
}

export default CertificationsTable;
