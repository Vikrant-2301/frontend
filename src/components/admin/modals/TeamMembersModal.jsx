// components/modals/TeamMembersModal.jsx
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

function TeamMembersModal({
  isOpen,
  onClose,
  teamMembers,
  loading = false,
  error = null,
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] p-6 bg-white rounded-lg shadow-xl">
        <DialogHeader>
          <DialogTitle>Team Members</DialogTitle>
        </DialogHeader>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="py-4 max-h-[400px] overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2">Loading team members...</span>
            </div>
          ) : teamMembers && teamMembers.length > 0 ? (
            <ul className="space-y-4">
              {teamMembers.map((member, index) => (
                <li
                  key={index}
                  className="border border-gray-200 p-4 rounded-md bg-gray-50"
                >
                  <p>
                    <strong>Name:</strong> {member.fullName}
                  </p>
                  <p>
                    <strong>Email:</strong> {member.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {member.phoneNumber}
                  </p>
                  <p>
                    <strong>DOB:</strong>{" "}
                    {new Date(member.dob).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Course:</strong> {member.course}
                  </p>
                  <p>
                    <strong>Year:</strong> {member.academicYear}
                  </p>
                  <p>
                    <strong>College:</strong> {member.collegeName}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-600">No team members found.</p>
          )}
        </div>

        <DialogFooter className="flex justify-end mt-4">
          <Button type="button" onClick={onClose} disabled={loading}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default TeamMembersModal;
