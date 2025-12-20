import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, default: 'General Inquiry' }, // Added subject
  message: { type: String, required: true },
  status: { type: String, enum: ['Open', 'Replied', 'Escalated', 'Closed'], default: 'Open' },
  escalated: { type: Boolean, default: false },
  assignedTo: { type: String, default: '' },
  closedAt: { type: Date },
  replies: [{
    message: String,
    by: String,
    sentAt: { type: Date, default: Date.now }
  }],
  events: [{
    type: { type: String }, // replied | closed | reopened
    by: { type: String },
    at: { type: Date, default: Date.now }
  }]
}, { timestamps: true, collection: 'contacts' }); // Shared collection name

export default mongoose.models.Contact || mongoose.model('Contact', ContactSchema);