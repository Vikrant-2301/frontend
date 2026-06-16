// components/modals/TeamMembersModal.jsx
"use client";
import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Users, Mail, Phone, GraduationCap, Building, Calendar, X } from "lucide-react";
import { motion } from "framer-motion";

const InfoChip = ({ icon: Icon, value }) => {
  if (!value) return null;
  return (
    <div className="flex items-center gap-1.5 text-xs text-gray-500">
      <Icon className="w-3 h-3 text-gray-400 flex-shrink-0" />
      <span className="truncate">{value}</span>
    </div>
  );
};

function TeamMembersModal({ isOpen, onClose, teamMembers, loading = false, error = null }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[560px] max-h-[90vh] p-0 rounded-2xl border-0 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
              <Users className="w-4.5 h-4.5 text-white" size={18} />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-gray-900">Team Members</DialogTitle>
              {teamMembers && (
                <p className="text-[10px] text-gray-400 mt-0.5">{teamMembers.length} member{teamMembers.length !== 1 ? "s" : ""} in this team</p>
              )}
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto max-h-[calc(90vh-120px)] bg-[#f9fafb]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              <p className="text-sm text-gray-500 font-medium">Loading team members…</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 bg-red-50 rounded-2xl border border-red-100">
              <p className="text-sm font-semibold text-red-600">{error}</p>
            </div>
          ) : teamMembers && teamMembers.length > 0 ? (
            <div className="space-y-3">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07, duration: 0.25 }}
                  className="bg-white rounded-2xl border border-gray-100 p-4"
                  style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {/* Member number avatar */}
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">
                        {member.fullName || member.name || "Unknown"}
                      </p>
                      <p className="text-xs text-gray-400 font-medium">Team Member #{index + 1}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pl-1">
                    <InfoChip icon={Mail}          value={member.email} />
                    <InfoChip icon={Phone}         value={member.phoneNumber || member.phone} />
                    <InfoChip icon={Building}      value={member.collegeName} />
                    <InfoChip icon={GraduationCap} value={member.course} />
                    <InfoChip icon={Calendar}      value={
                      member.dob
                        ? new Date(member.dob).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
                        : member.academicYear
                    } />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
                <Users className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-500">No team members found</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-white rounded-b-2xl">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="w-full py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors"
          >
            Close
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default TeamMembersModal;
