import mongoose from 'mongoose';

const RegistrationSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true,
        index: true,
    },
    competitionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Competition',
        required: true,
    },
    registrationData: {
        type: Object, // Stores all the fields from the Excel/Form
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'approved', // Default to approved for bulk uploads
    },
    paymentStatus: {
        type: String,
        default: 'paid' // Assuming bulk upload are paid
    }
}, { timestamps: true });

export default mongoose.models.Registration || mongoose.model('Registration', RegistrationSchema);
