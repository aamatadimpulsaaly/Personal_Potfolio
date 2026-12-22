import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  submitContactMessage,
  getContactMessages,
  updateMessageStatus,
  deleteContactMessage,
} from '../controllers/contactController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateObjectId, validateContactPayload } from '../middleware/validateMiddleware.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages sent recently. Please try again in a few minutes.',
  },
});

router.post('/', contactLimiter, validateContactPayload, submitContactMessage);

router.get('/', protectAdmin, getContactMessages);
router.patch('/:id/status', protectAdmin, validateObjectId, updateMessageStatus);
router.delete('/:id', protectAdmin, validateObjectId, deleteContactMessage);

export default router;
