import express from 'express';
import {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  getApplicationById,
  withdrawApplication,
  getApplicationStats,
} from '../controllers/applicationController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// User routes (must be authenticated)
router.post('/apply/:jobId', authenticate, applyForJob);
router.get('/my', authenticate, getMyApplications);
router.get('/stats', authenticate, getApplicationStats);
router.get('/:id', authenticate, getApplicationById);
router.delete('/:id', authenticate, withdrawApplication);

// Employer/Admin routes
router.get('/job/:jobId', authenticate, authorize('employer', 'admin'), getJobApplications);
router.patch('/:id/status', authenticate, authorize('employer', 'admin'), updateApplicationStatus);

export default router;
