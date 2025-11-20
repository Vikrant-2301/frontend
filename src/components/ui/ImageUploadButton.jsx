"use client";
import { useState } from "react";
import { Loader2, UploadCloud } from "lucide-react";
import { uploadBlogImage } from "@/hooks/api"; // Reusing existing hook
import { toast } from "react-hot-toast";

export default function ImageUploadButton({
  onUploadComplete,
  label = "Upload Image",
  className,
}) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Basic validation
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size too large (Max 5MB)");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      // Using the existing API function that calls ImageKit
      const res = await uploadBlogImage(formData);
      if (res && res.url) {
        onUploadComplete(res.url);
        toast.success("Image uploaded successfully!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const id = `file-upload-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={className}>
      <input
        type="file"
        className="hidden"
        id={id}
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading}
      />
      <label htmlFor={id}>
        <div
          className={`flex items-center justify-center gap-2 cursor-pointer px-4 py-2 rounded-md border bg-slate-50 hover:bg-slate-100 transition-colors ${
            uploading ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UploadCloud className="h-4 w-4" />
          )}
          <span className="text-sm font-medium text-slate-700">
            {uploading ? "Uploading..." : label}
          </span>
        </div>
      </label>
    </div>
  );
}
