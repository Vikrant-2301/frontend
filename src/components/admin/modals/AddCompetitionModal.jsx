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
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {mode === "add" ? "Add New Competition" : "Edit Competition"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Basic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">
                Basic Information
              </h3>
              <div className="space-y-2">
                <Label htmlFor="name">Competition Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Architopia 2024"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Enter a brief description..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="submissionLink">
                  Submission Link (Google Form)
                </Label>
                <Input
                  id="submissionLink"
                  type="url"
                  name="submissionLink"
                  value={formData.submissionLink}
                  onChange={handleChange}
                  required
                  placeholder="https://forms.gle/..."
                />
              </div>
            </div>

            {/* Right Column: Details & Pricing */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">
                Timeline & Pricing
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priceNational">Price (National)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-500">
                      ₹
                    </span>
                    <Input
                      id="priceNational"
                      type="number"
                      name="priceNational"
                      value={formData.priceNational}
                      onChange={handleChange}
                      required
                      min="0"
                      className="pl-7"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priceInternational">
                    Price (International)
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-500">
                      $
                    </span>
                    <Input
                      id="priceInternational"
                      type="number"
                      name="priceInternational"
                      value={formData.priceInternational}
                      onChange={handleChange}
                      required
                      min="0"
                      className="pl-7"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="googleSheetLink">
                  Google Sheet Link (Registrations)
                </Label>
                <Input
                  id="googleSheetLink"
                  type="url"
                  name="googleSheetLink"
                  value={formData.googleSheetLink}
                  onChange={handleChange}
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                />
                <p className="text-xs text-muted-foreground">
                  Ensure the sheet is shared with the system service account.
                </p>
              </div>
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
