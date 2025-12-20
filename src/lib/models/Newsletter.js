import mongoose from 'mongoose';

const NewsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  source: { type: String, default: 'Website Footer' }
}, { timestamps: true, collection: 'newsletters' });

export default mongoose.models.Newsletter || mongoose.model('Newsletter', NewsletterSchema);