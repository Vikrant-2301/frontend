"use client";

import { useState, useEffect } from "react";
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

export default function EditProfileModal({
  isOpen,
  onClose,
  user,
  onProfileUpdate,
}) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        professionalTitle: user.professionalTitle || "",
        currentLocation: user.currentLocation || "",
        phoneNumber: user.phoneNumber || "",
        yearOfGraduation: user.yearOfGraduation || "",
        nameOfOrganisation: user.nameOfOrganisation || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updatedUser = await updateUser(formData);
      toast.success("Profile updated successfully!");
      onProfileUpdate(updatedUser); // Update parent state
      onClose();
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
          <DialogTitle className="text-2xl">Edit Profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>First Name</Label>
              <Input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Last Name</Label>
              <Input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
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
              />
            </div>
            <div>
              <Label>Year of Graduation</Label>
              <Input
                name="yearOfGraduation"
                type="number"
                value={formData.yearOfGraduation}
                onChange={handleChange}
              />
            </div>
            <div className="sm:col-span-2">
              <Label>College / Organisation</Label>
              <Input
                name="nameOfOrganisation"
                value={formData.nameOfOrganisation}
                onChange={handleChange}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Loader2 className="animate-spin h-5 w-5" />
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
