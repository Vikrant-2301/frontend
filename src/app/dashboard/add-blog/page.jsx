"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createPendingBlog } from "@/hooks/adminLocalApi";
import { uploadBlogImage } from "@/hooks/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Loader2,
  Send,
  ImagePlus,
  X,
  FileText,
  BadgeCheck,
} from "lucide-react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

// Dynamic import for ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-64 border rounded-md bg-gray-50">
      <Loader2 className="animate-spin h-6 w-6 text-gray-400" />
    </div>
  ),
});

const formats = [
  "header",
  "font",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "code-block",
  "list",
  "bullet",
  "indent",
  "link",
  "image",
  "video",
];

export default function MemberAddBlogPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const quillRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    featuredImage: "",
    tags: "",
    status: "pending",
    metaDescription: "",
    slug: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Redirect if not a member
  useEffect(() => {
    if (!authLoading && user && user.role !== "member") {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContentChange = useCallback((value) => {
    setFormData((prev) => ({ ...prev, content: value }));
  }, []);

  // --- IMAGE HANDLER ---
  const insertFigure = useCallback((quill, url, captionText) => {
    const range = quill.getSelection(true);
    const index = range ? range.index : quill.getLength();
    const figureHtml = `
<figure>
  <img src="${url}" alt="${captionText || "Blog image"}" />
  ${captionText ? `<figcaption>${captionText}</figcaption>` : ""}
</figure>
<p><br></p>`;
    quill.clipboard.dangerouslyPasteHTML(index, figureHtml);
    quill.setSelection(index + 2);
  }, []);

  function imageHandler() {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file.");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be under 5MB.");
        return;
      }
      const uploadToast = toast.loading("Uploading image...");
      try {
        const apiFormData = new FormData();
        apiFormData.append("image", file);
        const response = await uploadBlogImage(apiFormData);
        const quill = this?.quill || quillRef.current?.getEditor();
        if (!quill) {
          toast.error("Editor is not ready. Please try again.", {
            id: uploadToast,
          });
          return;
        }
        const caption = prompt("Add a caption (optional):") || "";
        insertFigure(quill, response.url, caption);
        setFormData((prev) => {
          if (!prev.featuredImage) {
            toast.success("Image uploaded and set as featured.", {
              id: uploadToast,
            });
            return { ...prev, featuredImage: response.url };
          }
          toast.success("Image inserted.", { id: uploadToast });
          return prev;
        });
      } catch (error) {
        toast.error("Image upload failed.", { id: uploadToast });
      }
    };
  }

  const handleFeaturedUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file.");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be under 5MB.");
        return;
      }
      const t = toast.loading("Uploading featured image...");
      try {
        const fd = new FormData();
        fd.append("image", file);
        const res = await uploadBlogImage(fd);
        setFormData((prev) => ({ ...prev, featuredImage: res.url }));
        toast.success("Featured image updated.", { id: t });
      } catch (e) {
        toast.error("Upload failed.", { id: t });
      }
    };
    input.click();
  };

  const handleFeaturedRemove = () => {
    setFormData((prev) => ({ ...prev, featuredImage: "" }));
    toast.success("Featured image removed.");
  };

  const editorModules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: "1" }, { header: "2" }, { font: [] }],
          [{ size: [] }],
          ["bold", "italic", "underline", "strike", "blockquote", "code-block"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          ["link", "image", "video"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
      clipboard: {
        matchVisual: false,
      },
    }),
    []
  );

  // Paste & drop image support
  useEffect(() => {
    const quill = quillRef.current?.getEditor();
    if (!quill) return;
    const root = quill.root;
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.kind === "file") {
          const file = item.getAsFile();
          if (file && file.type.startsWith("image/")) {
            e.preventDefault();
            const apiFormData = new FormData();
            apiFormData.append("image", file);
            const uploadToast = toast.loading("Uploading image...");
            uploadBlogImage(apiFormData)
              .then((res) => {
                insertFigure(quill, res.url, "");
                toast.success("Image inserted.", { id: uploadToast });
              })
              .catch(() => {
                toast.error("Image upload failed.", { id: uploadToast });
              });
            break;
          }
        }
      }
    };
    const handleDrop = (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      e.preventDefault();
      const apiFormData = new FormData();
      apiFormData.append("image", file);
      const uploadToast = toast.loading("Uploading image...");
      uploadBlogImage(apiFormData)
        .then((res) => {
          insertFigure(quill, res.url, "");
          toast.success("Image inserted.", { id: uploadToast });
        })
        .catch(() => {
          toast.error("Image upload failed.", { id: uploadToast });
        });
    };
    root.addEventListener("paste", handlePaste);
    root.addEventListener("drop", handleDrop);
    return () => {
      root.removeEventListener("paste", handlePaste);
      root.removeEventListener("drop", handleDrop);
    };
  }, [quillRef, insertFigure]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Please enter a title.");
      return;
    }
    if (!formData.content || formData.content === "<p><br></p>") {
      toast.error("Please write some content.");
      return;
    }
    if (!formData.featuredImage) {
      toast.error("A featured image is required.");
      return;
    }

    const makeSlug = (s) =>
      (s || "")
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

    const textFromHtml = (html) =>
      (html || "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const slug = formData.slug?.trim() || makeSlug(formData.title);
    const meta =
      formData.metaDescription?.trim() ||
      textFromHtml(formData.content).slice(0, 160);

    const payload = {
      title: formData.title,
      content: formData.content,
      featuredImage: formData.featuredImage,
      tags: formData.tags,
      status: "pending",
      metaDescription: meta,
      slug,
      submittedBy: user?.email || user?.name || "Unknown Member",
    };

    setSubmitting(true);
    try {
      await createPendingBlog(payload);
      toast.success("Blog submitted for admin review!");
      setSubmitted(true);
    } catch (err) {
      toast.error(
        err?.response?.data?.error || "Submission failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  // Success state
  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <BadgeCheck className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Blog Submitted!
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Your blog post has been submitted for admin review. You'll be
            notified once it's approved and published.
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  title: "",
                  content: "",
                  featuredImage: "",
                  tags: "",
                  status: "pending",
                  metaDescription: "",
                  slug: "",
                });
              }}
            >
              Write Another
            </Button>
            <Button onClick={() => router.push("/dashboard")}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/80 p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <FileText size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Submit a Blog Post
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Write your article and submit it for admin review. We'll publish
                it once approved.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 space-y-4">
            <h2 className="font-semibold text-gray-800 text-base border-b border-gray-100 pb-3">
              Post Details
            </h2>
            <div>
              <Label htmlFor="title" className="text-gray-700 font-medium">
                Post Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter an engaging title..."
                className="mt-1.5"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="slug" className="text-gray-700 font-medium">
                  URL Slug{" "}
                  <span className="text-gray-400 font-normal text-xs">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="slug"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="auto-generated-if-blank"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="tags" className="text-gray-700 font-medium">
                  Tags{" "}
                  <span className="text-gray-400 font-normal text-xs">
                    (comma separated)
                  </span>
                </Label>
                <Input
                  id="tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="architecture, design, urban"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="metaDescription"
                className="text-gray-700 font-medium"
              >
                Meta Description{" "}
                <span className="text-gray-400 font-normal text-xs">
                  (max 160 chars)
                </span>
              </Label>
              <Input
                id="metaDescription"
                name="metaDescription"
                value={formData.metaDescription}
                onChange={handleChange}
                maxLength={160}
                placeholder="Brief summary for search engines..."
                className="mt-1.5"
              />
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 space-y-4">
            <h2 className="font-semibold text-gray-800 text-base border-b border-gray-100 pb-3">
              Featured Image <span className="text-red-500">*</span>
            </h2>

            {formData.featuredImage ? (
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="relative">
                  <img
                    src={formData.featuredImage}
                    alt="Featured preview"
                    className="w-full h-52 object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleFeaturedRemove}
                    className="absolute top-3 right-3 p-1.5 bg-white/90 hover:bg-white text-red-500 rounded-full shadow-md transition-all"
                    title="Remove image"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="px-4 py-3 flex items-center justify-between bg-gray-50 border-t border-gray-100">
                  <p className="text-xs text-gray-500 truncate max-w-xs">
                    {formData.featuredImage}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleFeaturedUpload}
                  >
                    Replace
                  </Button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleFeaturedUpload}
                className="w-full border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center gap-3 text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer"
              >
                <ImagePlus size={32} />
                <div className="text-center">
                  <p className="font-medium text-sm">Upload Featured Image</p>
                  <p className="text-xs mt-0.5">PNG, JPG, WEBP — Max 5MB</p>
                </div>
              </button>
            )}

            <p className="text-xs text-gray-400">
              Tip: You can also upload images directly in the editor below —
              the first one will auto-fill this field.
            </p>
          </div>

          {/* Content Editor */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 space-y-4">
            <h2 className="font-semibold text-gray-800 text-base border-b border-gray-100 pb-3">
              Blog Content <span className="text-red-500">*</span>
            </h2>
            <div className="quill-wrapper">
              <ReactQuill
                ref={quillRef}
                theme="snow"
                value={formData.content}
                onChange={handleContentChange}
                modules={editorModules}
                formats={formats}
                placeholder="Start writing your article here..."
                className="h-80 mb-12"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Ready to submit?
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Your post will be reviewed by our admin team before
                  publishing.
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/dashboard")}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="gap-2 min-w-[160px]"
                >
                  {submitting ? (
                    <Loader2 className="animate-spin h-4 w-4" />
                  ) : (
                    <>
                      <Send size={16} />
                      Submit for Review
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
