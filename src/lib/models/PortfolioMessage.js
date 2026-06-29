import mongoose from 'mongoose';

const PortfolioMessageSchema = new mongoose.Schema({
  // Reference to Portfolio document
  portfolioId: { type: String, required: true, index: true },

  senderName:  { type: String, required: true, trim: true },
  senderEmail: { type: String, required: true, trim: true, lowercase: true },
  subject:     { type: String, default: '' },
  message:     { type: String, required: true },

  isRead:      { type: Boolean, default: false },

}, { timestamps: true, collection: 'portfolio_messages' });

export default mongoose.models.PortfolioMessage || mongoose.model('PortfolioMessage', PortfolioMessageSchema);
