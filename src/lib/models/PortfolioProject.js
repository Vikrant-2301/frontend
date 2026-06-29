import mongoose from 'mongoose';

// Research paper attached to a project
const ProjectResearchSchema = new mongoose.Schema({
  title:       { type: String, default: '' },
  authors:     { type: String, default: '' },
  year:        { type: String, default: '' },
  publication: { type: String, default: '' },
  url:         { type: String, default: '' },
  abstract:    { type: String, default: '' },
}, { _id: false });

const PortfolioProjectSchema = new mongoose.Schema({
  // Reference to Portfolio document by its _id string
  portfolioId: { type: String, required: true, index: true },

  title:       { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category:    { type: String, default: '' },
  year:        { type: String, default: '' },
  location:    { type: String, default: '' },
  client:      { type: String, default: '' },
  area:        { type: String, default: '' },

  // Images — array of R2 public URLs, first is cover
  images:     { type: [String], default: [] },
  coverImage: { type: String,   default: '' },

  // Tags
  tags: { type: [String], default: [] },

  // External project link
  link: { type: String, default: '' },

  // Attached research papers / documents
  researchPapers: { type: [ProjectResearchSchema], default: [] },

  order: { type: Number, default: 0 },

}, { timestamps: true, collection: 'portfolio_projects' });

export default mongoose.models.PortfolioProject || mongoose.model('PortfolioProject', PortfolioProjectSchema);
