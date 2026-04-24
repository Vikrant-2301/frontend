// src/components/admin/modals/AddBlogModal.jsx
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { fetchAuthors, uploadBlogImage } from "@/hooks/api";
import { toast } from "sonner";

import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
import "katex/dist/katex.min.css";

// Use dynamic import for ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-64 border rounded-md bg-gray-50">
      <Loader2 className="animate-spin h-6 w-6 text-gray-500" />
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
  "formula",
  "table",
];

function AddBlogModal({ isOpen, onClose, onSubmit, initialData, mode }) {
  const { user } = useAuth();
  const isMember = user?.role === "member";

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    featuredImage: "",
    author: "",
    tags: "",
    status: "draft",
    metaDescription: "",
    slug: "",
  });
  const [loading, setLoading] = useState(false);
  const [authors, setAuthors] = useState([]);
  const quillRef = useRef(null);

  // Fetch authors when modal opens (Only if user is NOT a member)
  useEffect(() => {
    const loadAuthors = async () => {
      try {
        const fetchedAuthors = await fetchAuthors();
        setAuthors(fetchedAuthors);
      } catch (err) {
        toast.error("Failed to load authors.");
      }
    };

    if (isOpen && !isMember) {
      loadAuthors();
    }
  }, [isOpen, isMember]);

  // Set form data
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        content: initialData.content || "",
        featuredImage: initialData.featuredImage || "",
        author: initialData.author?._id || initialData.author || "",
        tags: Array.isArray(initialData.tags)
          ? initialData.tags.join(", ")
          : initialData.tags || "",
        status: initialData.status || (isMember ? "pending" : "draft"),
        metaDescription: initialData.metaDescription || "",
        slug: initialData.slug || "",
      });
    } else {
      setFormData({
        title: "",
        content: "",
        featuredImage: "",
        author: "",
        tags: "",
        status: isMember ? "pending" : "draft",
        metaDescription: "",
        slug: "",
      });
    }
  }, [initialData, mode, isOpen, isMember]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContentChange = useCallback((value) => {
    setFormData((prev) => ({ ...prev, content: value }));
  }, []);

  // --- IMAGE HANDLER (Stable) ---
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
          [{ header: "1" }, { header: "2" }, { header: "3" }, { font: [] }],
          [{ size: [] }],
          ["bold", "italic", "underline", "strike", "blockquote", "code-block"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          ["link", "image", "video", "formula"],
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

    if (!formData.featuredImage) {
      toast.error("Featured Image URL is required.");
      return;
    }

    // --- ENFORCE AUTHOR FOR ADMINS WHEN PUBLISHING ---
    // Members are allowed to submit without an author (it goes to 'pending')
    // Admins must select an author if they are setting status to 'published'
    if (!isMember && formData.status === "published" && !formData.author) {
      toast.error("You must select an Author before publishing.");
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

    setLoading(true);
    await onSubmit({
      ...formData,
      slug,
      metaDescription: meta,
      // If member, send null for author (backend will handle it as optional)
      author: isMember ? null : formData.author,
    });
    setLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Create New Blog Post" : "Edit Blog Post"}
          </DialogTitle>
          <DialogDescription>
            {mode === "edit" && (
              <p className="text-xs font-mono">ID: {initialData?._id}</p>
            )}
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 py-4 flex-grow overflow-y-auto pr-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Post Title</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="featuredImage">Featured Image URL</Label>
              <Input
                id="featuredImage"
                name="featuredImage"
                type="url"
                placeholder="https://..."
                value={formData.featuredImage}
                onChange={handleChange}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Upload an image in the editor to auto-fill this if empty.
              </p>
              <div className="mt-2">
                {formData.featuredImage ? (
                  <div className="border rounded-md p-3 flex items-start gap-4">
                    <img
                      src={formData.featuredImage}
                      alt="Featured preview"
                      className="w-24 h-24 object-cover rounded"
                    />
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        type="button"
                        onClick={handleFeaturedUpload}
                      >
                        Replace
                      </Button>
                      <Button
                        variant="outline"
                        type="button"
                        className="text-red-600 border-red-200 hover:bg-red-50"
                        onClick={handleFeaturedRemove}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    type="button"
                    className="mt-2"
                    onClick={handleFeaturedUpload}
                  >
                    Upload Featured Image
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="content">Blog Content</Label>
            <ReactQuill
              ref={quillRef}
              theme="snow"
              value={formData.content}
              onChange={handleContentChange}
              modules={editorModules}
              formats={formats}
              placeholder="Start writing your article here..."
              className="h-72 mb-12"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-12">
            <div>
              <Label htmlFor="slug">URL Slug</Label>
              <Input
                id="slug"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="auto-generated-if-blank"
              />
            </div>
            <div>
              <Label htmlFor="metaDescription">
                Meta Description (max 160 chars)
              </Label>
              <Input
                id="metaDescription"
                name="metaDescription"
                value={formData.metaDescription}
                onChange={handleChange}
                maxLength={160}
                placeholder="Brief summary..."
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* --- AUTHOR SELECTION: Hidden for Members --- */}
            {!isMember && (
              <div>
                <Label htmlFor="author">
                  Author{" "}
                  {formData.status === "published" && (
                    <span className="text-red-500">*</span>
                  )}
                </Label>
                <Select
                  name="author"
                  value={formData.author}
                  onValueChange={(val) => handleSelectChange("author", val)}
                  // Author is only strictly required via HTML validation if we are not a member
                  // and we might enforce it via JS validation on submit if status is published.
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an author" />
                  </SelectTrigger>
                  <SelectContent>
                    {authors.length > 0 ? (
                      authors.map((auth) => (
                        <SelectItem key={auth._id} value={auth._id}>
                          {auth.name || "Unnamed Author"}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-2 py-1.5 text-sm text-muted-foreground">
                        Loading authors...
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div>
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="architecture, design"
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                name="status"
                value={formData.status}
                onValueChange={(val) => handleSelectChange("status", val)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {isMember ? (
                    <>
                      <SelectItem value="pending">Pending Review</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button type="submit" onClick={handleSubmit} disabled={loading}>
            {loading ? (
              <Loader2 className="animate-spin h-4 w-4" />
            ) : (
              "Save Post"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddBlogModal;
