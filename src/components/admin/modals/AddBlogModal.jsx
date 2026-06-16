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
      <DialogContent className="sm:max-w-4xl max-h-[92vh] flex flex-col p-0 rounded-2xl border-0 shadow-2xl">
        {/* ── Sticky Header ───────────────────────────────────── */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white rounded-t-2xl flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-md">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-gray-900">
                {mode === "add" ? "Create New Blog Post" : "Edit Blog Post"}
              </DialogTitle>
              {mode === "edit" && initialData?._id && (
                <p className="text-[10px] text-gray-400 font-mono mt-0.5">ID: {initialData._id}</p>
              )}
            </div>
          </div>
        </div>

        {/* ── Scrollable Form Body ──────────────────────────── */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto bg-[#f9fafb] p-6 space-y-5"
        >
          {/* ── Title + Featured Image ──────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Post Title <span className="text-red-500">*</span></label>
              <input
                id="title" name="title"
                value={formData.title} onChange={handleChange} required
                placeholder="Your blog post title…"
                className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-gray-300"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Featured Image</label>
              <input
                id="featuredImage" name="featuredImage" type="url"
                placeholder="https://… (or upload in editor)"
                value={formData.featuredImage} onChange={handleChange}
                className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-gray-300"
              />
              <div className="mt-2">
                {formData.featuredImage ? (
                  <div className="rounded-xl border border-gray-200 p-3 flex items-start gap-3 bg-white">
                    <img src={formData.featuredImage} alt="Featured preview"
                      className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex gap-2">
                      <button type="button" onClick={handleFeaturedUpload}
                        className="px-3 py-1.5 text-xs font-semibold border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
                        Replace
                      </button>
                      <button type="button" onClick={handleFeaturedRemove}
                        className="px-3 py-1.5 text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={handleFeaturedUpload}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-600 border border-dashed border-gray-300 hover:border-gray-400 hover:bg-white rounded-xl transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Upload Featured Image
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ── Rich Text Editor ──────────────────────────────── */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Blog Content</label>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <ReactQuill
                ref={quillRef}
                theme="snow"
                value={formData.content}
                onChange={handleContentChange}
                modules={editorModules}
                formats={formats}
                placeholder="Start writing your article here…"
                className="h-72 mb-12"
              />
            </div>
          </div>

          {/* ── Slug + Meta ───────────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-14">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">URL Slug</label>
              <input id="slug" name="slug" value={formData.slug} onChange={handleChange}
                placeholder="auto-generated-if-blank"
                className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-gray-300 font-mono" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Meta Description <span className="text-gray-400 normal-case font-normal">(max 160)</span></label>
              <input id="metaDescription" name="metaDescription" value={formData.metaDescription}
                onChange={handleChange} maxLength={160} placeholder="Brief summary for SEO…"
                className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-gray-300" />
            </div>
          </div>
          {/* ── Author / Tags / Status ────────────────────────── */}
          <div className={`grid gap-4 ${!isMember ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2"}`}>
            {!isMember && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  Author {formData.status === "published" && <span className="text-red-500">*</span>}
                </label>
                <Select name="author" value={formData.author} onValueChange={(val) => handleSelectChange("author", val)}>
                  <SelectTrigger className="rounded-xl h-10 border-gray-200 text-sm">
                    <SelectValue placeholder="Select an author" />
                  </SelectTrigger>
                  <SelectContent>
                    {authors.length > 0 ? (
                      authors.map((auth) => (
                        <SelectItem key={auth._id} value={auth._id}>{auth.name || "Unnamed Author"}</SelectItem>
                      ))
                    ) : (
                      <div className="px-2 py-1.5 text-sm text-gray-400">Loading authors…</div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Tags</label>
              <input id="tags" name="tags" value={formData.tags} onChange={handleChange}
                placeholder="architecture, design, urban"
                className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-gray-300" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</label>
              <Select name="status" value={formData.status} onValueChange={(val) => handleSelectChange("status", val)}>
                <SelectTrigger className="rounded-xl h-10 border-gray-200 text-sm">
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

        {/* ── Footer ──────────────────────────────────────────── */}
        <div className="px-6 py-4 border-t border-gray-100 bg-white rounded-b-2xl flex items-center justify-between flex-shrink-0">
          <button type="button" onClick={onClose} disabled={loading}
            className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors disabled:opacity-50">
            Cancel
          </button>
          <button type="submit" onClick={handleSubmit} disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-colors shadow-sm disabled:opacity-60">
            {loading ? (
              <Loader2 className="animate-spin h-4 w-4" />
            ) : (
              mode === "add" ? "Publish Post" : "Save Changes"
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default AddBlogModal;
