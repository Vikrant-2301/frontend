import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    audience: { type: String, enum: ["all", "selected"], default: "all" },
    recipients: [{ name: String, email: String }],
    createdBy: { type: String },
  },
  { timestamps: true, collection: "notifications" }
);

export default mongoose.models.Notification || mongoose.model("Notification", NotificationSchema);