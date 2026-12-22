import mongoose from 'mongoose';

const emailRegex = /^\S+@\S+\.\S+$/;

const normalizeStringArray = (value) => {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const isValidOptionalUrl = (value) => {
  if (!value) return true;
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
};

export const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid resource ID format.',
    });
  }
  next();
};

export const validateContactPayload = (req, res, next) => {
  const { fullName, email, subject, message } = req.body || {};
  const errors = {};

  if (typeof fullName !== 'string' || fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.trim().length > 100) {
    errors.fullName = 'Full name cannot exceed 100 characters.';
  }

  if (typeof email !== 'string' || !emailRegex.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (typeof subject !== 'string' || subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (subject.trim().length > 160) {
    errors.subject = 'Subject cannot exceed 160 characters.';
  }

  if (typeof message !== 'string' || message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.trim().length > 3000) {
    errors.message = 'Message cannot exceed 3000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields.',
      errors,
    });
  }

  req.validatedBody = {
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
  };

  next();
};

export const validateProjectPayload = (req, res, next) => {
  const body = req.body || {};
  const errors = {};

  if (typeof body.title !== 'string' || body.title.trim().length < 2) {
    errors.title = 'Project title must be at least 2 characters.';
  }

  if (typeof body.description !== 'string' || body.description.trim().length < 10) {
    errors.description = 'Project description must be at least 10 characters.';
  }

  const techStack = normalizeStringArray(body.techStack);
  if (techStack.length === 0) {
    errors.techStack = 'Provide at least one technology.';
  }

  if (!isValidOptionalUrl(body.imageUrl)) {
    errors.imageUrl = 'Image URL must start with http://, https://, or /.';
  }
  if (!isValidOptionalUrl(body.githubUrl)) {
    errors.githubUrl = 'GitHub URL must be a valid http(s) URL.';
  }
  if (!isValidOptionalUrl(body.liveUrl)) {
    errors.liveUrl = 'Live demo URL must be a valid http(s) URL.';
  }

  const allowedStatuses = ['Completed', 'In Progress', 'Academic Project'];
  const status = body.status || 'Academic Project';
  if (!allowedStatuses.includes(status)) {
    errors.status = 'Invalid project status.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid project details.',
      errors,
    });
  }

  req.validatedBody = {
    title: body.title.trim(),
    subtitle: typeof body.subtitle === 'string' ? body.subtitle.trim() : '',
    category: typeof body.category === 'string' && body.category.trim() ? body.category.trim() : 'Web Application',
    description: body.description.trim(),
    detailedDescription: typeof body.detailedDescription === 'string' ? body.detailedDescription.trim() : '',
    highlights: normalizeStringArray(body.highlights),
    techStack,
    imageUrl: typeof body.imageUrl === 'string' ? body.imageUrl.trim() : '',
    githubUrl: typeof body.githubUrl === 'string' ? body.githubUrl.trim() : '',
    liveUrl: typeof body.liveUrl === 'string' ? body.liveUrl.trim() : '',
    featured: Boolean(body.featured),
    order: Number.isFinite(Number(body.order)) ? Number(body.order) : 0,
    status,
  };

  next();
};
