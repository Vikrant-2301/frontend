// src/components/admin/modals/AddAuthorModal.jsx
import React, { useState, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

function AddAuthorModal({ isOpen, onClose, onSubmit, initialData, mode }) {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    description: "",
    socials: { facebook: "", twitter: "", instagram: "", linkedin: "" }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData({
        name: initialData.name || "",
        image: initialData.image || "",
        description: initialData.description || "",
        socials: {
          facebook: initialData.socials?.facebook || "",
          twitter: initialData.socials?.twitter || "",
          instagram: initialData.socials?.instagram || "",
          linkedin: initialData.socials?.linkedin || "",
        }
      });
    } else {
      setFormData({
        name: "",
        image: "",
        description: "",
        socials: { facebook: "", twitter: "", instagram: "", linkedin: "" }
      });
    }
  }, [initialData, mode, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      socials: {
        ...prev.socials,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Add New Author" : "Edit Author"}
          </DialogTitle>
          <DialogDescription>
            Manage author profiles that can be assigned to blog posts.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div>
            <Label htmlFor="name">Author Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Jane Doe"
              required
            />
          </div>
          <div>
            <Label htmlFor="image">Image URL (Optional)</Label>
            <Input
              id="image"
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://avatar.vercel.sh/jane"
            />
          </div>
          <div>
            <Label htmlFor="description">Description / Bio (Optional)</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g., Senior Architect and contributing writer..."
              rows={3}
            />
          </div>

          <div className="space-y-4 border-t pt-4 mt-4">
            <h4 className="text-sm font-medium leading-none">Social Links (Optional)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="facebook" className="text-xs">Facebook</Label>
                <Input
                  id="facebook"
                  name="facebook"
                  value={formData.socials?.facebook || ""}
                  onChange={handleSocialChange}
                  placeholder="https://facebook.com/..."
                />
              </div>
              <div>
                <Label htmlFor="twitter" className="text-xs">Twitter / X</Label>
                <Input
                  id="twitter"
                  name="twitter"
                  value={formData.socials?.twitter || ""}
                  onChange={handleSocialChange}
                  placeholder="https://twitter.com/..."
                />
              </div>
              <div>
                <Label htmlFor="instagram" className="text-xs">Instagram</Label>
                <Input
                  id="instagram"
                  name="instagram"
                  value={formData.socials?.instagram || ""}
                  onChange={handleSocialChange}
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div>
                <Label htmlFor="linkedin" className="text-xs">LinkedIn</Label>
                <Input
                  id="linkedin"
                  name="linkedin"
                  value={formData.socials?.linkedin || ""}
                  onChange={handleSocialChange}
                  placeholder="https://linkedin.com/in/..."
                />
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
              {loading ? (
                <Loader2 className="animate-spin h-4 w-4" />
              ) : (
                "Save Author"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddAuthorModal;
