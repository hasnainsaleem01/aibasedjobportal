import express from 'express';
import { uploadCV, getCurrentCV, updateCVData, deleteCV, downloadCV } from '../controllers/cvController.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/upload', upload.single('cv'), uploadCV);
router.get('/current', getCurrentCV);
router.get('/download/:cvId', downloadCV);
router.put('/:cvId', updateCVData);
router.delete('/:cvId', deleteCV);

export default router;
