import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, Trophy, Calendar, IndianRupee, Globe, Link2, FileSpreadsheet, X, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

// ── Styled field wrapper ─────────────────────────────────────────────────────
const Field = ({ label, required, children, hint }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {hint && <p className="text-[10px] text-gray-400 leading-relaxed">{hint}</p>}
  </div>
);

const SectionHeader = ({ icon: Icon, label, color = "bg-gray-900" }) => (
  <div className="flex items-center gap-2.5 mb-4">
    <div className={`w-7 h-7 rounded-lg ${color} flex items-center justify-center flex-shrink-0`}>
      <Icon className="w-3.5 h-3.5 text-white" />
    </div>
    <h3 className="text-sm font-bold text-gray-900">{label}</h3>
    <div className="flex-1 h-px bg-gray-100" />
  </div>
);

const styledInput = "h-10 px-3 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all w-full font-medium placeholder:text-gray-300";
const styledTextarea = "px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all w-full font-medium placeholder:text-gray-300 resize-none";

function AddCompetitionModal({ isOpen, onClose, onSubmit, initialData, mode }) {
  const [formData, setFormData] = useState({
    name: "", description: "", startDate: "", endDate: "",
    submissionLink: "", googleSheetLink: "", priceNational: 0, priceInternational: 0,
  });
  const [loading, setLoading] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [loadingTemplates, setLoadingTemplates] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoadingTemplates(true);
      fetch("/api/admin/certificate-templates")
        .then(res => res.json())
        .then(data => {
          if (data.templates) setTemplates(data.templates);
        })
        .catch(err => console.error("Failed to load templates:", err))
        .finally(() => setLoadingTemplates(false));
    }
  }, [isOpen]);

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData({
        name: initialData.name || "",
        description: initialData.description || "",
        startDate: initialData.startDate ? new Date(initialData.startDate).toISOString().split("T")[0] : "",
        endDate: initialData.endDate ? new Date(initialData.endDate).toISOString().split("T")[0] : "",
        submissionLink: initialData.submissionLink || "",
        googleSheetLink: initialData.googleSheetLink || "",
        priceNational: initialData.priceNational || 0,
        priceInternational: initialData.priceInternational || 0,
        participationTemplate: initialData.participationTemplate || "",
        achievementTemplate: initialData.achievementTemplate || "",
      });
    } else {
      setFormData({ name: "", description: "", startDate: "", endDate: "", submissionLink: "", googleSheetLink: "", priceNational: 0, priceInternational: 0, participationTemplate: "", achievementTemplate: "" });
    }
  }, [initialData, mode, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
  };

  const slugPreview = formData.name
    ? "/" + formData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    : "";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[900px] max-h-[92vh] overflow-y-auto p-0 rounded-2xl border-0 shadow-2xl">
        {/* Header */}
        <div className="px-7 py-5 border-b border-gray-100 flex items-center justify-between bg-white rounded-t-2xl sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
              <Trophy className="w-4.5 h-4.5 text-white" size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900">
                {mode === "add" ? "Create Competition" : "Edit Competition"}
              </h2>
              {slugPreview && (
                <p className="text-[10px] font-mono text-gray-400 mt-0.5">{slugPreview}</p>
              )}
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#f9fafb]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-px bg-gray-100">

            {/* ── Left Column ────────────────────────────────────── */}
            <div className="bg-white p-6 space-y-5">
              <SectionHeader icon={Trophy} label="Basic Information" color="bg-gradient-to-br from-amber-500 to-orange-600" />

              <Field label="Competition Name" required>
                <input
                  name="name" value={formData.name} onChange={handleChange} required
                  placeholder="e.g., Architopia 2025"
                  className={styledInput}
                />
              </Field>

              <Field label="Description" required>
                <textarea
                  name="description" value={formData.description} onChange={handleChange} required
                  rows={4} placeholder="Describe the competition goals, eligibility, and prizes…"
                  className={styledTextarea}
                />
              </Field>

              <Field label="Submission Link (Google Form)">
                <div className="relative">
                  <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <input
                    name="submissionLink" value={formData.submissionLink} onChange={handleChange}
                    type="url" placeholder="https://forms.gle/…"
                    className={`${styledInput} pl-9`}
                  />
                </div>
              </Field>
            </div>

            {/* ── Right Column ───────────────────────────────────── */}
            <div className="bg-white p-6 space-y-5">
              <SectionHeader icon={Calendar} label="Timeline" color="bg-gradient-to-br from-blue-500 to-indigo-600" />

              <div className="grid grid-cols-2 gap-3">
                <Field label="Start Date" required>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      name="startDate" type="date" value={formData.startDate} onChange={handleChange} required
                      className={`${styledInput} pl-9`}
                    />
                  </div>
                </Field>
                <Field label="End Date" required>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      name="endDate" type="date" value={formData.endDate} onChange={handleChange} required
                      className={`${styledInput} pl-9`}
                    />
                  </div>
                </Field>
              </div>

              <div className="h-px bg-gray-100" />
              <SectionHeader icon={IndianRupee} label="Pricing" color="bg-gradient-to-br from-emerald-500 to-teal-600" />

              <div className="grid grid-cols-2 gap-3">
                <Field label="Price (National)">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-sm">₹</span>
                    <input
                      name="priceNational" type="number" value={formData.priceNational} onChange={handleChange}
                      min="0" className={`${styledInput} pl-7`}
                    />
                  </div>
                </Field>
                <Field label="Price (International)">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-sm">$</span>
                    <input
                      name="priceInternational" type="number" value={formData.priceInternational} onChange={handleChange}
                      min="0" className={`${styledInput} pl-7`}
                    />
                  </div>
                </Field>
              </div>

              <div className="h-px bg-gray-100" />
              <SectionHeader icon={FileSpreadsheet} label="Registrations Sheet" color="bg-gradient-to-br from-green-600 to-emerald-700" />

              <Field
                label="Google Sheet Link"
                hint="Ensure the sheet is shared with the service account email. This is used to sync registrations."
              >
                <div className="relative">
                  <FileSpreadsheet className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <input
                    name="googleSheetLink" type="url" value={formData.googleSheetLink} onChange={handleChange}
                    placeholder="https://docs.google.com/spreadsheets/d/…"
                    className={`${styledInput} pl-9`}
                  />
                </div>
              </Field>

              <div className="h-px bg-gray-100" />
              <SectionHeader icon={Trophy} label="Certificates (Dynamic)" color="bg-gradient-to-br from-purple-500 to-pink-600" />
              
              <Field label="Participation Certificate Template" hint="Select an SVG from public/certificates">
                <select
                  name="participationTemplate" value={formData.participationTemplate} onChange={handleChange}
                  className={styledInput} disabled={loadingTemplates}
                >
                  <option value="">Default</option>
                  {templates.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>

              <Field label="Achievement Certificate Template" hint="Used for winners, top 50, honorable mentions">
                <select
                  name="achievementTemplate" value={formData.achievementTemplate} onChange={handleChange}
                  className={styledInput} disabled={loadingTemplates}
                >
                  <option value="">Default</option>
                  {templates.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 bg-white rounded-b-2xl flex items-center justify-between">
            <button
              type="button" onClick={onClose} disabled={loading}
              className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit" disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors shadow-sm disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  {mode === "add" ? "Create Competition" : "Save Changes"}
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddCompetitionModal;
