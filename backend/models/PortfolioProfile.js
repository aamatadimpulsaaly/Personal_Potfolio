import mongoose from 'mongoose';

const portfolioProfileSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'main' },
    personalInfo: {
      name: { type: String, required: true, trim: true },
      firstName: { type: String, required: true, trim: true },
      lastName: { type: String, required: true, trim: true },
      initials: { type: String, default: 'DS', trim: true },
      title: { type: String, required: true, trim: true },
      roleParts: [{ type: String, trim: true }],
      typingInterests: [{ type: String, trim: true }],
      location: { type: String, required: true, trim: true },
      phone: { type: String, trim: true, default: '' },
      email: { type: String, required: true, trim: true },
      linkedin: { type: String, trim: true, default: '' },
      github: { type: String, trim: true, default: '' },
      resumeUrl: { type: String, trim: true, default: '' },
      heroIntro: { type: String, required: true, trim: true },
      professionalSummary: { type: String, required: true, trim: true },
      careerGoal: { type: String, trim: true, default: '' },
    },
    aboutHighlights: [{ value: String, label: String }],
    technicalInterests: [String],
    education: [
      {
        degree: String,
        institution: String,
        period: String,
        score: String,
        note: { type: String, default: '' },
      },
    ],
    skillCategories: [{ id: String, title: String, skills: [String] }],
    professionalSkills: [String],
    languages: [String],
    services: [{ id: String, title: String, description: String }],
    internships: [
      {
        company: String,
        role: String,
        period: String,
        status: String,
        summary: String,
      },
    ],
    certifications: [{ issuer: String, items: [String] }],
    hackathons: [String],
  },
  { timestamps: true, collection: 'PortfolioProfile' }
);

export default mongoose.model('PortfolioProfile', portfolioProfileSchema);
