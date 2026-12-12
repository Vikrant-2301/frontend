"use client";
import React, { useState, useMemo } from "react";
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { BookOpen } from "lucide-react";
import DataTableShell from "./DataTableShell";

function CoursesTable({
  coursesData = [],
  handleDeleteCourse,
  handleEditCourse,
  handleAddCourse,
  handleOpenEditCourseModal,
  handleOpenAddCourseModal,
  loading = false,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const onEdit = handleEditCourse || handleOpenEditCourseModal;
  const onAdd = handleAddCourse || handleOpenAddCourseModal;

  const filteredData = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return coursesData.filter(
      (c) =>
        !q ||
        c.title?.toLowerCase().includes(q) ||
        c.category?.toLowerCase().includes(q) ||
        c.instructor?.toLowerCase().includes(q)
    );
  }, [coursesData, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  return (
    <DataTableShell
      title="Courses"
      subtitle={`${coursesData.length} architecture & design courses`}
      icon={BookOpen}
      primaryAction={
        onAdd ? (
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            <PlusIcon className="w-4 h-4" /> Add Course
          </button>
        ) : null
      }
      searchValue={searchTerm}
      onSearchChange={(v) => {
        setSearchTerm(v);
        setCurrentPage(1);
      }}
      searchPlaceholder="Search course title, category…"
      page={safePage}
      totalPages={totalPages}
      totalItems={filteredData.length}
      pageSize={pageSize}
      onPageChange={setCurrentPage}
      onPageSizeChange={(sz) => {
        setPageSize(sz);
        setCurrentPage(1);
      }}
      loading={loading}
      emptyIcon={BookOpen}
      emptyTitle="No courses found"
      emptyDescription="Add a new course to display it on the platform."
    >
      <div className="bg-white rounded-lg border border-[#E5E5E0] overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100">
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Course</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedData.map((course) => (
                <tr key={course._id || course.courseId} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-4 py-3 text-sm font-bold text-gray-900">{course.title}</td>
                  <td className="px-4 py-3">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      {course.category || "General"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs font-bold text-gray-700">
                    {course.price ? `₹${course.price}` : "Free"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {onEdit && (
                        <button onClick={() => onEdit(course)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
                          <PencilIcon className="w-4 h-4" />
                        </button>
                      )}
                      {handleDeleteCourse && (
                        <button
                          onClick={() => handleDeleteCourse(course.courseId || course._id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100">
          {paginatedData.map((course) => (
            <div key={course._id || course.courseId} className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{course.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {course.category || "General"} • {course.price ? `₹${course.price}` : "Free"}
                </p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                {onEdit && <button onClick={() => onEdit(course)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><PencilIcon className="w-4 h-4" /></button>}
                {handleDeleteCourse && <button onClick={() => handleDeleteCourse(course.courseId || course._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><TrashIcon className="w-4 h-4" /></button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DataTableShell>
  );
}

export default CoursesTable;
