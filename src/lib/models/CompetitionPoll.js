import mongoose from "mongoose";

const competitionPollSchema = new mongoose.Schema(
  {
    selectedTheme: {
      type: String,
      required: true,
      trim: true,
    },
    customIdea: {
      type: String,
      default: "",
      trim: true,
      maxlength: 400,
    },
    roleType: {
      type: String,
      default: "Student",
      trim: true,
    },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },
    source: {
      type: String,
      default: "socialhub-2-winner-popup",
    },
  },
  { timestamps: true }
);

export default mongoose.models.CompetitionPoll ||
  mongoose.model("CompetitionPoll", competitionPollSchema);
