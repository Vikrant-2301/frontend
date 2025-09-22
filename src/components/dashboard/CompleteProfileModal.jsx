"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { updateUser } from "@/hooks/api";

export default function CompleteProfileModal({
  isOpen,
  onClose,
  onProfileComplete,
}) {
  const [formData, setFormData] = useState({
    professionalTitle: "",
    currentLocation: "",
    phoneNumber: "",
    yearOfGraduation: "",
    nameOfOrganisation: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updatedUser = await updateUser(formData);
      toast.success("Profile updated successfully!");
      onProfileComplete(updatedUser); // Notify parent component of the update
      onClose(); // Close the modal
    } catch (err) {
      toast.error(err.response?.data?.error || "Profile update failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Complete Your Profile</DialogTitle>
          <DialogDescription>
            Tell us a bit more about yourself to get the most out of
            DiscoverArch.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>Professional Title</Label>
              <Input
                name="professionalTitle"
                value={formData.professionalTitle}
                onChange={handleChange}
                placeholder="e.g., Architect, Student"
              />
            </div>
            <div>
              <Label>Current Location</Label>
              <Input
                name="currentLocation"
                value={formData.currentLocation}
                onChange={handleChange}
                placeholder="e.g., New York, USA"
              />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="e.g., 1234567890"
              />
            </div>
            <div>
              <Label>Year of Graduation</Label>
              <Input
                name="yearOfGraduation"
                type="number"
                value={formData.yearOfGraduation}
                onChange={handleChange}
                placeholder="e.g., 2025"
              />
            </div>
          </div>
          <div>
            <Label>College / Organisation</Label>
            <Input
              name="nameOfOrganisation"
              value={formData.nameOfOrganisation}
              onChange={handleChange}
              placeholder="e.g., ABC University"
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Loader2 className="animate-spin h-5 w-5" />
              ) : (
                "Save and Continue"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
