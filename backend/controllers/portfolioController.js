import PortfolioProfile from '../models/PortfolioProfile.js';

export const getPortfolioProfile = async (req, res, next) => {
  try {
    const profile = await PortfolioProfile.findOne({ key: 'main' }).lean();
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio profile not found. Run npm run seed to initialize.',
      });
    }
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
};

export const updatePortfolioProfile = async (req, res, next) => {
  try {
    const allowed = [
      'personalInfo',
      'aboutHighlights',
      'technicalInterests',
      'education',
      'skillCategories',
      'professionalSkills',
      'languages',
      'services',
      'internships',
      'certifications',
      'hackathons',
    ];

    const updates = Object.fromEntries(
      Object.entries(req.body || {}).filter(([k]) => allowed.includes(k))
    );

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid portfolio fields provided.',
      });
    }

    const profile = await PortfolioProfile.findOneAndUpdate(
      { key: 'main' },
      { $set: updates },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Portfolio profile updated.',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};
