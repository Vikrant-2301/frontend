// components/tables/CertificationsTable.jsx
import React, { useState, useMemo, useRef } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  PlusIcon,
  TrashIcon,
  ArrowTopRightOnSquareIcon,
  DocumentArrowUpIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  ChevronUpIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";
import * as XLSX from "xlsx";
import api from "@/hooks/api";

function CertificationsTable({
  certificationsData,
  fetchCertifications,
  handleDeleteCertification,
  handleOpenAddCertificationModal,
  handleOpenEditCertificationModal,
  loading,
}) {
  const [deletingCertId, setDeletingCertId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isUploadingBulk, setIsUploadingBulk] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState({});
  const fileInputRef = useRef(null);

  const toggleGroup = (groupName) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupName]: !prev[groupName]
    }));
  };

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

  const handleBulkUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        setIsUploadingBulk(true);
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: "binary" });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);
        
        // Map excel data to DB fields based on expected headers
        const mappedData = data.map((row) => {
          const getVal = (keys) => {
            for (const k of keys) {
              if (row[k] !== undefined) return String(row[k]).trim();
              const foundKey = Object.keys(row).find(
                (dk) => dk.toLowerCase() === k.toLowerCase()
              );
              if (foundKey) return String(row[foundKey]).trim();
            }
            return "";
          };

          return {
            name: getVal(["Name", "Full Name", "Participant Name"]),
            email: getVal(["Email", "Email Address"]),
            certificateSerialNumber: getVal(["Certificate Serial Number", "Serial Number", "ID"]),
            type: getVal(["Type", "Certificate Type"]) || "participation",
            position: getVal(["Position", "Rank"]),
            event: getVal(["Event", "Competition"]) || "Unknown Event",
            teamId: getVal(["Team ID", "Team"]),
            svgTemplate: getVal(["SVG Template", "Template"]),
          };
        }).filter(item => item.name && item.email && item.certificateSerialNumber); // Basic validation

        if (mappedData.length === 0) {
          toast.error("No valid records found in the Excel file. Please ensure Name, Email, and Serial Number columns exist.");
          return;
        }

        const response = await api.post("/certifications/upload-bulk", mappedData);
        toast.success(`Successfully uploaded ${response.data.count} certifications!`);
        fetchCertifications();
      } catch (error) {
        toast.error(error.message || "Error processing bulk upload");
      } finally {
        setIsUploadingBulk(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsBinaryString(file);
  };

  const filteredAndGroupedData = useMemo(() => {
    // 1. Filter
    const filtered = certificationsData.filter((cert) => {
      const term = searchTerm.toLowerCase();
      return (
        cert.name?.toLowerCase().includes(term) ||
        cert.email?.toLowerCase().includes(term) ||
        cert.certificateSerialNumber?.toLowerCase().includes(term)
      );
    });

    // 2. Group
    const grouped = filtered.reduce((acc, cert) => {
      const eventName = cert.event || "Unspecified Event";
      if (!acc[eventName]) acc[eventName] = [];
      acc[eventName].push(cert);
      return acc;
    }, {});

    // 3. Sort within groups
    Object.keys(grouped).forEach((event) => {
      grouped[event].sort((a, b) => {
        return (a.certificateSerialNumber || "").localeCompare(
          b.certificateSerialNumber || "",
          undefined,
          { numeric: true, sensitivity: "base" }
        );
      });
    });

    return grouped;
  }, [certificationsData, searchTerm]);

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="bg-white rounded-lg shadow p-6 min-h-full">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">All Certifications</h1>
          <div className="text-sm text-gray-500 mt-1">
            Total Certifications: {certificationsData.length}
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-64">
            <MagnifyingGlassIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              type="text"
              placeholder="Search name, email, serial..."
              className="pl-9 bg-gray-50 border-gray-200 focus-visible:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input 
              type="file" 
              accept=".xlsx, .xls, .csv" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleBulkUpload}
            />
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploadingBulk}
              variant="outline"
              className="flex-1 sm:flex-none flex items-center justify-center space-x-2 border-blue-200 text-blue-700 hover:bg-blue-50"
            >
              {isUploadingBulk ? (
                <div className="animate-spin h-5 w-5 border-2 border-blue-700 rounded-full border-t-transparent"></div>
              ) : (
                <DocumentArrowUpIcon className="h-5 w-5" />
              )}
              <span>Import Excel</span>
            </Button>
            
            <Button
              onClick={handleOpenAddCertificationModal}
              className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Add</span>
            </Button>
          </div>
        </div>
      </div>

      {Object.keys(filteredAndGroupedData).length > 0 ? (
        <div className="space-y-6">
          {Object.keys(filteredAndGroupedData).map((eventGroup) => (
            <div key={eventGroup} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
              <div 
                className="bg-gray-50 px-4 py-4 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex items-center justify-between"
                onClick={() => toggleGroup(eventGroup)}
              >
                <div className="flex items-center gap-3">
                  {expandedGroups[eventGroup] ? (
                    <ChevronUpIcon className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDownIcon className="h-5 w-5 text-gray-500" />
                  )}
                  <h2 className="text-lg font-bold text-gray-800">
                    {eventGroup}
                  </h2>
                </div>
                <span className="text-sm font-medium text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
                  {filteredAndGroupedData[eventGroup].length} records
                </span>
              </div>
              
              {expandedGroups[eventGroup] && (
                <div className="overflow-x-auto">
                  <Table className="w-full min-w-[800px]">
                    <TableHeader className="bg-gray-50/50">
                      <TableRow>
                        <TableHead className="py-3 px-4 text-left font-semibold text-gray-900 w-[5%]">#</TableHead>
                        <TableHead className="py-3 px-4 text-left font-semibold text-gray-900 w-[20%]">Name</TableHead>
                        <TableHead className="py-3 px-4 text-left font-semibold text-gray-900 w-[20%]">Email</TableHead>
                        <TableHead className="py-3 px-4 text-left font-semibold text-gray-900 w-[15%]">Serial Number</TableHead>
                        <TableHead className="py-3 px-4 text-left font-semibold text-gray-900 w-[15%]">Type / Pos.</TableHead>
                        <TableHead className="py-3 px-4 text-left font-semibold text-gray-900 w-[10%]">View</TableHead>
                        <TableHead className="py-3 px-4 text-center font-semibold text-gray-900 w-[15%]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAndGroupedData[eventGroup].map((cert, index) => (
                        <TableRow
                          key={cert._id}
                          className="border-b border-gray-100 hover:bg-gray-50/80 transition-colors"
                        >
                          <TableCell className="py-3 px-4 text-gray-500 text-sm">
                            {index + 1}
                          </TableCell>
                          <TableCell className="py-3 px-4 font-medium text-gray-900 truncate max-w-[150px]">
                            {cert.name || "-"}
                          </TableCell>
                          <TableCell className="py-3 px-4 text-gray-600 truncate max-w-[150px]">
                            {cert.email}
                          </TableCell>
                          <TableCell className="py-3 px-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-200">
                              {cert.certificateSerialNumber}
                            </span>
                          </TableCell>
                          <TableCell className="py-3 px-4 text-gray-600 text-sm">
                            {cert.type} {cert.position && `(${cert.position})`}
                          </TableCell>
                          <TableCell className="py-3 px-4">
                            <a
                              href={cert.fileUrl || `/competitions/get-certificate/${cert.certificateSerialNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-blue-600 hover:text-blue-700 space-x-1 font-medium text-sm"
                            >
                              <span>Link</span>
                              <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                            </a>
                          </TableCell>
                          <TableCell className="py-3 px-4">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleOpenEditCertificationModal(cert)}
                                className="flex items-center justify-center w-8 h-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50 border-gray-200"
                                title="Edit"
                              >
                                <PencilSquareIcon className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(cert._id)}
                                disabled={deletingCertId === cert._id}
                                className="flex items-center justify-center w-8 h-8 p-0"
                                title="Delete"
                              >
                                {deletingCertId === cert._id ? (
                                  <span className="animate-spin h-3.5 w-3.5 border-2 border-white rounded-full border-t-transparent"></span>
                                ) : (
                                  <TrashIcon className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-800 font-medium text-lg">No certifications found.</p>
          <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
            Try adjusting your search criteria, or click "Add" to create a new certification individually, or "Import Excel" to bulk upload.
          </p>
        </div>
      )}
    </div>
  );
}

export default CertificationsTable;
