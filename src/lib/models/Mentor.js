import mongoose from 'mongoose';

const MentorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    index: true,
  },
  college: {
    type: String,
    default: 'N/A',
  },
  position: {
    type: String,
    default: 'N/A',
  },
  phone: {
    type: String,
    default: 'N/A',
  },
  competitions: {
    type: [String],
    default: [],
  },
  mentoredEntries: {
    type: [
      {
        competitionName: String,
        paymentId: String,
        archicode: String,
        studentName: String,
        studentEmail: String,
      },
    ],
    default: [],
  },
}, { timestamps: true });

export default mongoose.models.Mentor || mongoose.model('Mentor', MentorSchema);
