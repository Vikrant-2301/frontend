import mongoose from "mongoose";

const PendingBlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    featuredImage: { type: String },
    tags: { type: [String], default: [] },
    metaDescription: { type: String },
    slug: { type: String },
    status: { type: String, enum: ["pending", "draft"], default: "pending" },
    submittedBy: { type: String },
  },
  { timestamps: true, collection: "pending_blogs" }
);

export default mongoose.models.PendingBlog || mongoose.model("PendingBlog", PendingBlogSchema);

