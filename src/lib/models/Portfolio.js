import mongoose from 'mongoose';

// ── Sub-schemas ──────────────────────────────────────────────────────────────
const ServiceSchema = new mongoose.Schema({
  title:       { type: String, default: '' },
  description: { type: String, default: '' },
  icon:        { type: String, default: '🏛️' },
}, { _id: false });

const SoftwareItemSchema = new mongoose.Schema({
  name:  { type: String, default: '' },
  level: { type: String, default: 'proficient', enum: ['learning', 'familiar', 'proficient', 'expert'] },
}, { _id: false });

const CertificationSchema = new mongoose.Schema({
  title:  { type: String, default: '' },
  issuer: { type: String, default: '' },
  year:   { type: String, default: '' },
  url:    { type: String, default: '' },
}, { _id: false });

const ResearchItemSchema = new mongoose.Schema({
  title:       { type: String, default: '' },
  publication: { type: String, default: '' },
  year:        { type: String, default: '' },
  url:         { type: String, default: '' },
  description: { type: String, default: '' },
}, { _id: false });

// ── Main Schema ──────────────────────────────────────────────────────────────
const PortfolioSchema = new mongoose.Schema({
  // Identity
  userId:    { type: String, required: true, unique: true, index: true },
  userEmail: { type: String, default: '', index: true },

  // Public URL slug
  slug: {
    type: String, unique: true, sparse: true, lowercase: true, trim: true,
    match: [/^[a-z0-9-]{3,40}$/, 'Slug: 3-40 lowercase letters, numbers, or hyphens'],
  },

  // Status & theme
  status:  { type: String, enum: ['draft', 'live'], default: 'draft' },
  themeId: { type: String, default: 'minimal' },

  // ── Drag-and-drop section ordering ─────────────────────────────────────────
  // Each string is a section key; controls display order on the public page
  sectionOrder: {
    type: [String],
    default: ['hero','about','services','specializations','skills','software','experience','education','certifications','research','projects','contact'],
  },

  // ── Section visibility ──────────────────────────────────────────────────────
  showBio:             { type: Boolean, default: true  },
  showHeadline:        { type: Boolean, default: true  },
  showServices:        { type: Boolean, default: true  },
  showSpecializations: { type: Boolean, default: true  },
  showSkills:          { type: Boolean, default: true  },
  showSoftware:        { type: Boolean, default: true  },
  showExperience:      { type: Boolean, default: true  },
  showEducation:       { type: Boolean, default: true  },
  showCertifications:  { type: Boolean, default: true  },
  showResearch:        { type: Boolean, default: true  },
  showProjects:        { type: Boolean, default: true  },
  showContact:         { type: Boolean, default: true  },

  // ── Portfolio-specific content (not in the user profile) ───────────────────
  headline:        { type: String, default: '' }, // short tagline shown in hero
  story:           { type: String, default: '' }, // longer about/story paragraph
  services:        { type: [ServiceSchema],       default: [] },
  specializations: { type: [String],              default: [] },
  softwareList:    { type: [SoftwareItemSchema],  default: [] },
  certifications:  { type: [CertificationSchema], default: [] },
  researchList:    { type: [ResearchItemSchema],  default: [] },

  // ── Contact configuration ──────────────────────────────────────────────────
  contactAvailability:  { type: String, default: 'available', enum: ['available','open','busy','prefer-not-to-say'] },
  contactShowEmail:     { type: Boolean, default: true },
  contactShowLinkedin:  { type: Boolean, default: true },
  contactFormEnabled:   { type: Boolean, default: true },
  contactFormTitle:     { type: String,  default: 'Get In Touch' },
  contactFormSubtitle:  { type: String,  default: "Let's work together" },

  // ── SEO overrides ──────────────────────────────────────────────────────────
  seoTitle:       { type: String, default: '' },
  seoDescription: { type: String, default: '' },

}, { timestamps: true, collection: 'portfolios' });

export default mongoose.models.Portfolio || mongoose.model('Portfolio', PortfolioSchema);
