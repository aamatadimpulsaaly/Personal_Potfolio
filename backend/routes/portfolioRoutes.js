import express from 'express';
import { getPortfolioProfile, updatePortfolioProfile } from '../controllers/portfolioController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getPortfolioProfile);
router.put('/', protectAdmin, updatePortfolioProfile);

export default router;
