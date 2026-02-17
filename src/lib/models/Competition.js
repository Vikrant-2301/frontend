import mongoose from 'mongoose';

const CompetitionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },
    resultDate: {
        type: Date,
    },
    status: {
        type: String,
        enum: ['active', 'previous', 'upcoming'],
        default: 'active',
    },
    description: {
        type: String,
    },
    // Add other fields as necessary
}, { timestamps: true });

export default mongoose.models.Competition || mongoose.model('Competition', CompetitionSchema);
