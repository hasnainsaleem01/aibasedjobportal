import express from 'express';
import { 
  analyzeJobMatch, 
  getGapAnalysis, 
  getRecommendations, 
  getAnalysisHistory,
  getAnalysisById 
} from '../controllers/aiController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Analyze specific job match
router.post('/analyze/:jobId', analyzeJobMatch);

// Get gap analysis for a job
router.get('/gap-analysis/:jobId', getGapAnalysis);

// Get job recommendations based on CV
router.get('/recommendations', getRecommendations);

// Get analysis history
router.get('/history', getAnalysisHistory);

// Get specific analysis details
router.get('/analysis/:analysisId', getAnalysisById);

export default router;
