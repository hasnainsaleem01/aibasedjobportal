import express from 'express';
import {
  getAdminStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getAdminJobs,
  updateJobStatus,
  deleteJob,
  getSystemActivity,
  getAllApplications,
  updateApplicationStatus,
  deleteApplication,
} from '../controllers/adminController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Dashboard stats
router.get('/stats', getAdminStats);

// User management
router.get('/users', getAllUsers);
router.put('/users/:userId/role', updateUserRole);
router.delete('/users/:userId', deleteUser);

// Job management
router.get('/jobs', getAdminJobs);
router.put('/jobs/:jobId/status', updateJobStatus);
router.delete('/jobs/:jobId', deleteJob);

// Application management
router.get('/applications', getAllApplications);
router.put('/applications/:applicationId/status', updateApplicationStatus);
router.delete('/applications/:applicationId', deleteApplication);

// System activity
router.get('/activity', getSystemActivity);

export default router;
