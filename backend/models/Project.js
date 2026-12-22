import mongoose from 'mongoose';

const urlValidator = {
  validator: (value) => {
    if (!value) return true;
    if (value.startsWith('/')) return true;
    try {
      const parsed = new URL(value);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  },
  message: 'URL must be a valid http(s) URL or relative path starting with /',
};

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    subtitle: {
      type: String,
      trim: true,
      default: '',
      maxlength: [180, 'Subtitle cannot exceed 180 characters'],
    },
    category: {
      type: String,
      trim: true,
      default: 'Web Application',
      maxlength: [60, 'Category cannot exceed 60 characters'],
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [500, 'Short description cannot exceed 500 characters'],
    },
    detailedDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: [2500, 'Detailed description cannot exceed 2500 characters'],
    },
    highlights: {
      type: [String],
      default: [],
    },
    techStack: {
      type: [String],
      required: [true, 'At least one technology is required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0 && arr.length <= 20,
        message: 'Tech stack must contain between 1 and 20 items',
      },
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
      validate: urlValidator,
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
      validate: urlValidator,
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
      validate: urlValidator,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Academic Project'],
      default: 'Academic Project',
    },
  },
  {
    timestamps: true,
    collection: 'Projects',
  }
);

projectSchema.index({ order: 1, createdAt: -1 });

const Project = mongoose.model('Project', projectSchema);

export default Project;
