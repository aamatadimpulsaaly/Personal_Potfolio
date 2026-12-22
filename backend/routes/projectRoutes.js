import express from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateObjectId, validateProjectPayload } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/', getProjects);
router.get('/:id', validateObjectId, getProjectById);

router.post('/', protectAdmin, validateProjectPayload, createProject);
router.put('/:id', protectAdmin, validateObjectId, validateProjectPayload, updateProject);
router.delete('/:id', protectAdmin, validateObjectId, deleteProject);

export default router;
