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
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

function AddCompetitionModal({ isOpen, onClose, onSubmit, initialData, mode }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    submissionLink: "",
    googleSheetLink: "",
    priceNational: 0,
    priceInternational: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData({
        name: initialData.name || "",
        description: initialData.description || "",
        startDate: initialData.startDate
          ? new Date(initialData.startDate).toISOString().split("T")[0]
          : "",
        endDate: initialData.endDate
          ? new Date(initialData.endDate).toISOString().split("T")[0]
          : "",
        submissionLink: initialData.submissionLink || "",
        googleSheetLink: initialData.googleSheetLink || "",
        priceNational: initialData.priceNational || 0,
        priceInternational: initialData.priceInternational || 0,
      });
    } else {
      setFormData({
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        submissionLink: "",
        googleSheetLink: "",
        priceNational: 0,
        priceInternational: 0,
      });
    }
  }, [initialData, mode, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Add New Competition" : "Edit Competition"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div>
            <Label>Name</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Date</Label>
              <Input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label>End Date</Label>
              <Input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div>
            <Label>Submission Link (Google Form)</Label>
            <Input
              type="url"
              name="submissionLink"
              value={formData.submissionLink}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label>Google Sheet Link (For Registrations)</Label>
            <Input
              type="url"
              name="googleSheetLink"
              value={formData.googleSheetLink}
              onChange={handleChange}
              placeholder="https://docs.google.com/spreadsheets/d/..."
            />
            <p className="text-xs text-muted-foreground mt-1">
              Ensure the sheet is shared with the system service account email.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Price (National)</Label>
              <Input
                type="number"
                name="priceNational"
                value={formData.priceNational}
                onChange={handleChange}
                required
                min="0"
              />
            </div>
            <div>
              <Label>Price (International)</Label>
              <Input
                type="number"
                name="priceInternational"
                value={formData.priceInternational}
                onChange={handleChange}
                required
                min="0"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="animate-spin h-4 w-4" /> : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddCompetitionModal;
