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
import { toast } from "sonner";
import { updateUser } from "@/hooks/api";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function CompleteProfileModal({
  isOpen,
  onClose,
  onProfileComplete,
  user,
}) {
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    professionalTitle: user?.professionalTitle || "",
    currentLocation: user?.currentLocation || "",
    phoneNumber: user?.phoneNumber || "",
    yearOfGraduation: user?.yearOfGraduation || "",
    nameOfOrganisation: user?.nameOfOrganisation || "",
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
            Completing your profile is <strong>mandatory</strong> to Vote,
            Download Resources, and access Tools. Please fill in the required
            details to continue.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>First Name <span className="text-red-500">*</span></Label>
              <Input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
              />
            </div>
            <div>
              <Label>Last Name <span className="text-red-500">*</span></Label>
              <Input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>Professional Title <span className="text-red-500">*</span></Label>
              <Input
                name="professionalTitle"
                value={formData.professionalTitle}
                onChange={handleChange}
                placeholder="e.g., Architect, Student"
                required
              />
            </div>
            <div>
              <Label>Current Location <span className="text-red-500">*</span></Label>
              <Input
                name="currentLocation"
                value={formData.currentLocation}
                onChange={handleChange}
                placeholder="e.g., New York, USA"
                required
              />
            </div>
            <div>
              <Label>Phone Number <span className="text-red-500">*</span></Label>
              <PhoneInput
                international
                defaultCountry="IN"
                value={formData.phoneNumber}
                onChange={(value) => setFormData({ ...formData, phoneNumber: value })}
                placeholder="e.g., +91 1234567890"
                className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-zinc-900 focus-within:ring-offset-2"
                required
              />
            </div>
            <div>
              <Label>Year of Graduation <span className="text-red-500">*</span></Label>
              <Input
                name="yearOfGraduation"
                type="text"
                value={formData.yearOfGraduation}
                onChange={handleChange}
                placeholder="e.g., 2025"
                required
              />
            </div>
          </div>
          <div>
            <Label>Organization / College <span className="text-red-500">*</span></Label>
            <Input
              name="nameOfOrganisation"
              value={formData.nameOfOrganisation}
              onChange={handleChange}
              placeholder="e.g., ABC University or Architecture Firm"
              required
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
