import mongoose from 'mongoose';

const LegacyUserSchema = new mongoose.Schema({
  fullName: {
    type: String,
    default: '',
    trim: true,
  },
  username: {
    type: String,
    default: 'N/A',
    trim: true,
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    unique: true,
    index: true,
  },
  phoneNumber: {
    type: String,
    default: 'N/A',
  },
  role: {
    type: String,
    default: 'user',
  },
  currentLocation: {
    type: String,
    default: 'N/A',
  },
  professionalTitle: {
    type: String,
    default: 'N/A',
  },
  organization: {
    type: String,
    default: 'N/A',
  },
  registeredAt: {
    type: String,
    default: '',
  },
  requiresNewAccount: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

export default mongoose.models.LegacyUser || mongoose.model('LegacyUser', LegacyUserSchema);
