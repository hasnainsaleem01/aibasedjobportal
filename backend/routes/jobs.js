import express from 'express';
import { 
  getAllJobs, 
  getJobById, 
  createJob, 
  updateJob, 
  deleteJob,
  getMyJobs,
  updateJobStatus
} from '../controllers/jobController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Protected routes (must be before /:id route to avoid route collision)
router.get('/my/jobs', authenticate, authorize('employer', 'admin'), getMyJobs);

// Public routes
router.get('/', getAllJobs);
router.get('/:id', getJobById);

// Protected routes (employer/admin only)
router.post('/', authenticate, authorize('employer', 'admin'), createJob);
router.put('/:id', authenticate, authorize('employer', 'admin'), updateJob);
router.patch('/:id/status', authenticate, authorize('employer', 'admin'), updateJobStatus);
router.delete('/:id', authenticate, authorize('employer', 'admin'), deleteJob);

export default router;
