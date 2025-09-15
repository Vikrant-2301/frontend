// components/tables/CoursesTable.jsx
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
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";

function CoursesTable({
  coursesData,
  fetchCourses,
  handleDeleteCourse,
  handleOpenEditCourseModal,
  handleOpenAddCourseModal,
  loading
}) {
  const [deletingCourseId, setDeletingCourseId] = useState(null);

  const handleDelete = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        setDeletingCourseId(courseId);
        await handleDeleteCourse(courseId);
        toast.success("Course deleted successfully");
        fetchCourses();
      } catch (error) {
        toast.error(error.message || "Error deleting course");
      } finally {
        setDeletingCourseId(null);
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
        <h1 className="text-2xl font-bold text-gray-800">All Courses</h1>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Total Courses: {coursesData.length}
          </div>
          <Button
            onClick={handleOpenAddCourseModal}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Add Course</span>
          </Button>
        </div>
      </div>

      {coursesData.length > 0 ? (
        <Table className="min-w-full">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Course ID</TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Course Name</TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Price</TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Description</TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Created At</TableHead>
              <TableHead className="py-3 px-4 text-left font-semibold text-gray-900">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coursesData.map((course) => (
              <TableRow
                key={course.courseId}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <TableCell className="py-3 px-4 text-gray-900">{course.courseId}</TableCell>
                <TableCell className="py-3 px-4 font-medium text-gray-900">{course.courseName}</TableCell>
                <TableCell className="py-3 px-4 text-gray-600">
                  ${parseFloat(course.price).toFixed(2)}
                </TableCell>
                <TableCell className="py-3 px-4 text-gray-600 max-w-md truncate">
                  {course.description}
                </TableCell>
                <TableCell className="py-3 px-4 text-gray-600">
                  {new Date(course.dateAdded).toLocaleDateString()}
                </TableCell>
                <TableCell className="py-3 px-4">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => handleOpenEditCourseModal(course)}
                      className="text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(course.courseId)}
                      disabled={deletingCourseId === course.courseId}
                      className="flex items-center space-x-1"
                    >
                      {deletingCourseId === course.courseId ? (
                        <>
                          <span className="animate-spin h-4 w-4 border-2 border-white rounded-full border-t-transparent"></span>
                          <span>Deleting...</span>
                        </>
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
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No courses found.</p>
          <p className="text-gray-500 text-sm mt-2">Click the "Add Course" button to create your first course.</p>
        </div>
      )}
    </div>
  );
}

export default CoursesTable;
