import mongoose from 'mongoose';

const FailedRegistrationSchema = new mongoose.Schema({
  formData: {
    type: Object,
    required: true,
  },
  paymentData: {
    type: Object,
    required: true,
  },
  couponCode: {
    type: String,
    default: 'N/A',
  },
  errorDetails: {
    type: String,
    required: true,
  },
  resolved: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

export default mongoose.models.FailedRegistration || mongoose.model('FailedRegistration', FailedRegistrationSchema);