import mongoose from "mongoose";

const systemSettingsSchema = new mongoose.Schema(
  {
    registrationOpen: { type: Boolean, default: false },
    votingOpen: { type: Boolean, default: false },
    maintenanceMode: { type: Boolean, default: false },
    blogSubmissionsOpen: { type: Boolean, default: true },
    wallpapersEnabled: { type: Boolean, default: true },
    portfolioBuilderEnabled: { type: Boolean, default: true },
    aiAssistantEnabled: { type: Boolean, default: true },
    certificatesEnabled: { type: Boolean, default: true },
    newsletterEnabled: { type: Boolean, default: true },
    gamesEnabled: { type: Boolean, default: true },
    announcementBanner: {
      enabled: { type: Boolean, default: false },
      text: { type: String, default: "" },
      link: { type: String, default: "" },
      type: { type: String, enum: ["info", "warning", "success"], default: "info" },
    },
    updatedBy: { type: String, default: "" },
  },
  { timestamps: true }
);

systemSettingsSchema.statics.getSettings = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

export default mongoose.models.SystemSettings ||
  mongoose.model("SystemSettings", systemSettingsSchema);
