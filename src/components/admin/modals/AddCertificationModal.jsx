// components/admin/modals/AddCertificationModal.jsx
"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Sparkles, Award, FileText } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const KNOWN_COMPETITIONS = [
  "Architopia 2.0",
  "Student Project Award 2025",
  "The Social Hub",
  "ArchiVeda",
];

const KNOWN_TEMPLATES = [
  { value: "", label: "Auto-detect from Competition & Type" },
  { value: "architopia2-achievement.svg", label: "Architopia 2.0 - Achievement (Winners, HM, Top 50)" },
  { value: "architopia2-participation.svg", label: "Architopia 2.0 - Participation" },
  { value: "spa-template.svg", label: "Student Project Awards - Achievement" },
  { value: "spa-participation.svg", label: "Student Project Awards - Participation" },
  { value: "certificate-template.svg", label: "Social Hub - Achievement" },
  { value: "certificate-participation.svg", label: "Social Hub - Participation" },
];

function AddCertificationModal({
  isOpen,
  onClose,
  onSubmit,
  loading = false,
  error = null,
  initialData = null,
  mode = "add",
}) {
  const defaultFormState = {
    name: "",
    email: "",
    certificateSerialNumber: "",
    type: "participation",
    position: "",
    event: "Architopia 2.0",
    teamId: "",
    svgTemplate: "",
  };

  const [formData, setFormData] = useState(defaultFormState);
  const [file, setFile] = useState(null);
  const [templates, setTemplates] = useState(KNOWN_TEMPLATES);

  // Fetch available templates from server
  useEffect(() => {
    if (isOpen) {
      fetch("/api/admin/certificate-templates")
        .then((res) => res.json())
        .then((data) => {
          if (data.templates && Array.isArray(data.templates)) {
            const dynamicList = [
              { value: "", label: "Auto-detect from Competition & Type" },
              ...data.templates.map((t) => ({ value: t, label: t })),
            ];
            setTemplates(dynamicList);
          }
        })
        .catch((err) => console.warn("Failed to load dynamic templates:", err));

      if (initialData && mode === "edit") {
        setFormData({
          name: initialData.name || "",
          email: initialData.email || "",
          certificateSerialNumber: initialData.certificateSerialNumber || "",
          type: initialData.type || "participation",
          position: initialData.position || "",
          event: initialData.event || "Architopia 2.0",
          teamId: initialData.teamId || "",
          svgTemplate: initialData.svgTemplate || "",
        });
      } else {
        setFormData(defaultFormState);
      }
      setFile(null);
    }
  }, [isOpen, initialData, mode]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleGenerateId = () => {
    let prefix = "DAA26";
    if (formData.event.includes("2025") || formData.event.includes("Student")) {
      prefix = "DAA25";
    } else if (formData.event.includes("Social")) {
      prefix = "DAA23";
    }
    const randNum = Math.floor(100 + Math.random() * 900);
    setFormData((prev) => ({
      ...prev,
      certificateSerialNumber: `${prefix}${randNum}`,
    }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name.trim());
    data.append("email", formData.email.trim());
    data.append("certificateSerialNumber", formData.certificateSerialNumber.trim());
    data.append("type", formData.type);
    data.append("position", formData.position.trim());
    data.append("event", formData.event.trim());
    data.append("teamId", formData.teamId.trim());
    if (formData.svgTemplate) {
      data.append("svgTemplate", formData.svgTemplate);
    }
    if (file) {
      data.append("file", file);
    }
    onSubmit(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] md:max-w-[700px] p-6 bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            {mode === "edit" ? "Edit Certificate Record" : "Issue New Certificate"}
          </DialogTitle>
        </DialogHeader>

        {error && (
          <Alert variant="destructive" className="my-2">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 pt-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Recipient Name */}
            <div className="grid gap-1.5">
              <Label htmlFor="name" className="text-xs font-bold text-gray-700 uppercase">
                Recipient Full Name *
              </Label>
              <Input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Raghav Chavan"
                className="rounded-xl"
                required
              />
            </div>

            {/* Email */}
            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase">
                Registered Email *
              </Label>
              <Input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. user@example.com"
                className="rounded-xl"
                required
              />
            </div>

            {/* Certificate ID */}
            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="certificateSerialNumber" className="text-xs font-bold text-gray-700 uppercase">
                  Certificate Serial ID *
                </Label>
                {mode === "add" && (
                  <button
                    type="button"
                    onClick={handleGenerateId}
                    className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    Auto-Generate
                  </button>
                )}
              </div>
              <Input
                type="text"
                id="certificateSerialNumber"
                value={formData.certificateSerialNumber}
                onChange={handleChange}
                placeholder="e.g. DAA26001"
                className="font-mono rounded-xl"
                required
              />
            </div>

            {/* Competition Event */}
            <div className="grid gap-1.5">
              <Label htmlFor="event" className="text-xs font-bold text-gray-700 uppercase">
                Competition / Event *
              </Label>
              <div className="relative">
                <input
                  list="competitions-datalist"
                  id="event"
                  value={formData.event}
                  onChange={handleChange}
                  placeholder="Select or enter competition"
                  className="w-full h-10 px-3 text-sm rounded-xl border border-input bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
                <datalist id="competitions-datalist">
                  {KNOWN_COMPETITIONS.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Award Type */}
            <div className="grid gap-1.5">
              <Label htmlFor="type" className="text-xs font-bold text-gray-700 uppercase">
                Award Tier *
              </Label>
              <select
                id="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full h-10 px-3 text-sm rounded-xl border border-input bg-transparent focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                required
              >
                <option value="participation">Participation</option>
                <option value="winner">Winner (1st, 2nd, 3rd, Public Choice)</option>
                <option value="honorableMention">Honourable Mention</option>
                <option value="top50">Top 50 Shortlisted</option>
              </select>
            </div>

            {/* Position */}
            <div className="grid gap-1.5">
              <Label htmlFor="position" className="text-xs font-bold text-gray-700 uppercase">
                Position (Optional)
              </Label>
              <Input
                type="text"
                id="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="e.g. 1st, 2nd, 3rd, Public Choice"
                className="rounded-xl"
              />
            </div>

            {/* Team ID */}
            <div className="grid gap-1.5">
              <Label htmlFor="teamId" className="text-xs font-bold text-gray-700 uppercase">
                Team Unique Identification
              </Label>
              <Input
                type="text"
                id="teamId"
                value={formData.teamId}
                onChange={handleChange}
                placeholder="e.g. Archi_SRakuY8iZDrWzN"
                className="rounded-xl font-mono text-xs"
              />
            </div>

            {/* SVG Template */}
            <div className="grid gap-1.5">
              <Label htmlFor="svgTemplate" className="text-xs font-bold text-gray-700 uppercase">
                SVG Certificate Template
              </Label>
              <select
                id="svgTemplate"
                value={formData.svgTemplate}
                onChange={handleChange}
                className="w-full h-10 px-3 text-sm rounded-xl border border-input bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {templates.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Static File Upload Alternative */}
          <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-1.5">
            <Label htmlFor="certificationFile" className="text-xs font-bold text-gray-700">
              Optional: Attach Static PDF / Image Override
            </Label>
            <Input
              type="file"
              id="certificationFile"
              onChange={handleFileChange}
              className="bg-white rounded-lg text-xs"
            />
            <p className="text-[11px] text-gray-400">
              Leave blank to use the dynamic SVG generator with live QR verification.
            </p>
          </div>

          <DialogFooter className="border-t pt-4 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : mode === "edit" ? (
                "Update Certificate"
              ) : (
                "Create Certificate"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddCertificationModal;
