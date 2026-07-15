// components/modals/AddCertificationModal.jsx
import React, { useState } from "react";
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
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

function AddCertificationModal({ isOpen, onClose, onSubmit, loading = false, error = null, initialData = null, mode = "add" }) {
  const defaultFormState = {
    name: "",
    email: "",
    certificateSerialNumber: "",
    type: "participation",
    position: "",
    event: "The Social Hub",
    teamId: "",
    svgTemplate: "",
  };

  const [formData, setFormData] = useState(defaultFormState);
  const [file, setFile] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [loadingTemplates, setLoadingTemplates] = useState(false);

  // Fetch templates when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setLoadingTemplates(true);
      fetch("/api/admin/certificate-templates")
        .then(res => res.json())
        .then(data => {
          if (data.templates) {
            setTemplates(data.templates);
          }
        })
        .catch(err => console.error("Failed to load templates:", err))
        .finally(() => setLoadingTemplates(false));

      if (initialData && mode === "edit") {
        setFormData({
          name: initialData.name || "",
          email: initialData.email || "",
          certificateSerialNumber: initialData.certificateSerialNumber || "",
          type: initialData.type || "participation",
          position: initialData.position || "",
          event: initialData.event || "The Social Hub",
          teamId: initialData.teamId || "",
          svgTemplate: initialData.svgTemplate || "",
        });
      } else {
        setFormData(defaultFormState);
      }
    }
  }, [isOpen, initialData, mode]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("certificateSerialNumber", formData.certificateSerialNumber);
    data.append("type", formData.type);
    data.append("position", formData.position);
    data.append("event", formData.event);
    data.append("teamId", formData.teamId);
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
      <DialogContent className="max-w-[90vw] md:max-w-[800px] p-6 bg-white rounded-lg shadow-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{mode === "edit" ? "Edit Certification" : "Add Certification"}</DialogTitle>
        </DialogHeader>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input type="text" id="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input type="email" id="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="certificateSerialNumber">Certificate ID (Serial Number)</Label>
              <Input type="text" id="certificateSerialNumber" value={formData.certificateSerialNumber} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="type">Type</Label>
              <Input type="text" id="type" placeholder="e.g., winner, participation, top50" value={formData.type} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="position">Position (Optional)</Label>
              <Input type="text" id="position" placeholder="e.g., 1st, 2nd" value={formData.position} onChange={handleChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="event">Event / Competition</Label>
              <Input type="text" id="event" placeholder="e.g., The Social Hub" value={formData.event} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="teamId">Team ID (Optional)</Label>
              <Input type="text" id="teamId" value={formData.teamId} onChange={handleChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="svgTemplate">Select SVG Template</Label>
              <select
                id="svgTemplate"
                value={formData.svgTemplate}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!!file || loadingTemplates}
              >
                <option value="">Default (Based on Event)</option>
                {templates.map(template => (
                  <option key={template} value={template}>{template}</option>
                ))}
              </select>
              <p className="text-[10px] text-gray-500">
                Select an SVG template from public/certificates. Ignored if file uploaded.
              </p>
            </div>
          </div>

          <div className="grid gap-2 pt-4 border-t border-gray-100">
            <Label htmlFor="certificationFile">OR Upload Static Certificate File</Label>
            <Input type="file" id="certificationFile" onChange={handleFileChange} disabled={!!formData.svgTemplate} />
            <p className="text-xs text-gray-500">If a file is provided, dynamic SVG generation will be disabled.</p>
          </div>
          <DialogFooter className="flex justify-end mt-4 space-x-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddCertificationModal;
