// src/components/admin/tables/RegistrationsTable.jsx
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
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Users as TeamIcon,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  Building,
  CreditCard,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import * as XLSX from 'xlsx';

function RegistrationsTable({ registrationsData, onViewTeam, loading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Safe normalize function for search
  const normalize = (val) => String(val || "").toLowerCase();

  const filteredData = registrationsData.filter((reg) => {
    const term = normalize(searchTerm);
    const matchesSearch =
      normalize(reg.fullName).includes(term) ||
      normalize(reg.email).includes(term) ||
      normalize(reg.paymentId).includes(term) ||
      normalize(reg.phoneNumber).includes(term) ||
      normalize(reg.collegeName).includes(term);
    
    const matchesType =
      filterType === "all" ||
      (filterType === "team" && reg.registrationType === "team") ||
      (filterType === "individual" && reg.registrationType === "individual");

    return matchesSearch && matchesType;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
        setCurrentPage(newPage);
    }
  };

  const exportToExcel = () => {
    const dataToExport = filteredData.map((reg, index) => {
      const base = {
        "S.No": index + 1,
        "Payment ID": reg.paymentId || 'N/A',
        "Type": reg.registrationType,
        "College": reg.collegeName,
        "Course": `${reg.course} (${reg.academicYear})`,
        "Participant Name": reg.fullName,
        "Email": reg.email,
        "Phone": reg.phoneNumber,
        "Registration Date": new Date(reg.createdAt).toLocaleDateString()
      };

      if (reg.registrationType === 'team' && reg.teamMembers) {
         const teamDetails = reg.teamMembers.map(m => `${m.name} (${m.email})`).join('; \n');
         base["Team Members"] = teamDetails;
      }
      return base;
    });

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Registrations");
    XLSX.writeFile(wb, "registrations_export.xlsx");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <Card className="w-full shadow-sm border-gray-100">
      <CardHeader className="pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            Registrations <Badge variant="secondary" className="text-sm">{filteredData.length}</Badge>
          </CardTitle>
          
          <div className="flex flex-col sm:flex-row gap-3">
             <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search name, phone, college..."
                  className="pl-9 w-full sm:w-[250px] lg:w-[300px]"
                  value={searchTerm}
                  onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1); // Reset page on search
                  }}
                />
              </div>
              
              <Select value={filterType} onValueChange={(val) => {
                  setFilterType(val);
                  setCurrentPage(1);
              }}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="individual">Individual</SelectItem>
                  <SelectItem value="team">Team</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" onClick={exportToExcel} title="Export to Excel">
                <Download className="h-4 w-4" />
              </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {/* Added overflow-x-auto but with max-width restrictions to encourage wrapping */}
        <div className="w-full overflow-x-auto">
          <Table className="w-full table-fixed md:table-auto"> 
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="w-[50px] font-semibold text-gray-600">#</TableHead>
                <TableHead className="w-[140px] font-semibold text-gray-600">Payment ID</TableHead>
                <TableHead className="w-[30%] font-semibold text-gray-600">Participants & Details</TableHead>
                <TableHead className="w-[25%] font-semibold text-gray-600">Institute Info</TableHead>
                <TableHead className="w-[100px] font-semibold text-gray-600">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length > 0 ? (
                paginatedData.map((reg, index) => (
                  <TableRow key={reg._id} className="hover:bg-gray-50/50 align-top">
                    {/* Serial Number */}
                    <TableCell className="font-medium text-gray-500 py-4">
                      {startIndex + index + 1}
                    </TableCell>

                    {/* Payment ID */}
                    <TableCell className="py-4">
                      <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5 font-mono text-xs bg-slate-100 w-fit px-2 py-1 rounded text-slate-600 break-all">
                            <CreditCard className="w-3 h-3 shrink-0" />
                            {reg.paymentId || "N/A"}
                          </div>
                          <span className="text-xs text-slate-400">
                            {new Date(reg.createdAt).toLocaleDateString()}
                          </span>
                      </div>
                    </TableCell>

                    {/* Participants */}
                    <TableCell className="py-4">
                      <div className="flex flex-col gap-3">
                        {reg.registrationType === 'team' && reg.teamMembers?.length > 0 ? (
                           <div className="space-y-3 border-l-2 border-blue-100 pl-3">
                              {reg.teamMembers.map((member, idx) => (
                                <div key={idx} className="relative group">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-xs font-mono text-blue-400">0{idx + 1}</span>
                                        <p className="font-semibold text-gray-900 leading-tight">{member.name || "Unknown"}</p>
                                    </div>
                                    <div className="ml-5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 mt-1">
                                        <span className="flex items-center gap-1">
                                            <Mail className="w-3 h-3" /> {member.email || "N/A"}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Phone className="w-3 h-3" /> {member.phone || "N/A"}
                                        </span>
                                    </div>
                                </div>
                              ))}
                           </div>
                        ) : (
                            <div>
                                <p className="font-semibold text-gray-900 text-base leading-tight">{reg.fullName}</p>
                                <div className="flex flex-col gap-1 text-sm text-gray-500 mt-1">
                                    <span className="flex items-center gap-2 break-all">
                                        <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" /> {reg.email}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" /> {reg.phoneNumber}
                                    </span>
                                </div>
                            </div>
                        )}
                      </div>
                    </TableCell>

                    {/* Institute Info */}
                    <TableCell className="py-4">
                       <div className="space-y-1.5">
                          <div className="flex items-start gap-2">
                            <Building className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                            <span className="text-sm font-medium text-gray-700 leading-tight break-words">
                                {reg.collegeName || "N/A"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 ml-6 text-xs text-gray-500">
                             <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                             <span className="break-words">{reg.course} • {reg.academicYear}</span>
                          </div>
                       </div>
                    </TableCell>

                    {/* Status/Type */}
                    <TableCell className="py-4">
                      <Badge 
                        variant="outline" 
                        className={`
                            ${reg.registrationType === 'team' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}
                            capitalize whitespace-nowrap
                        `}
                      >
                         {reg.registrationType}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-48 text-center text-gray-500">
                     <div className="flex flex-col items-center gap-2">
                        <Search className="w-8 h-8 text-gray-300" />
                        <p>No results found for "{searchTerm}"</p>
                        <Button variant="link" onClick={() => { setSearchTerm(''); setFilterType('all'); }} className="text-blue-500">
                            Clear Filters
                        </Button>
                     </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        
        {/* Pagination Footer */}
         {filteredData.length > 0 && (
            <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                    Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} entries
                </span>
                <div className="flex items-center gap-2">
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-medium px-2">
                        Page {currentPage} of {totalPages}
                    </span>
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
         )}
      </CardContent>
    </Card>
  );
}

export default RegistrationsTable;
