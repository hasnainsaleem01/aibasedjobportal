import CV from '../models/CV.js';
import User from '../models/User.js';
import cvParser from '../services/cvParser.js';
import path from 'path';
import fs from 'fs';

/**
 * Upload and parse CV
 */
export const uploadCV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      });
    }

    // Create CV record
    const cv = await CV.create({
      user: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileSize: req.file.size,
      isParsed: false,
    });

    // Parse CV asynchronously
    const fileExtension = path.extname(req.file.originalname).toLowerCase();
    
    try {
      const parsedData = await cvParser.parseCV(req.file.path, fileExtension);
      
      // Update CV with parsed data
      cv.parsedData = parsedData;
      cv.isParsed = true;
      await cv.save();

      // Update user's current CV
      await User.findByIdAndUpdate(req.user._id, {
        currentCV: cv._id,
      });

      res.status(201).json({
        success: true,
        message: 'CV uploaded and parsed successfully',
        data: cv,
      });
    } catch (parseError) {
      console.error('Parse error:', parseError);
      
      // Still return success but indicate parsing failed
      res.status(201).json({
        success: true,
        message: 'CV uploaded but parsing failed. Please update your profile manually.',
        data: cv,
        warning: 'Parsing failed',
      });
    }
  } catch (error) {
    console.error('Upload CV error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload CV',
      error: error.message,
    });
  }
};

/**
 * Get current user's CV
 */
export const getCurrentCV = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('currentCV');

    if (!user.currentCV) {
      return res.status(404).json({
        success: false,
        message: 'No CV found. Please upload your CV.',
      });
    }

    res.json({
      success: true,
      data: user.currentCV,
    });
  } catch (error) {
    console.error('Get CV error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get CV',
      error: error.message,
    });
  }
};

/**
 * Update CV parsed data manually
 */
export const updateCVData = async (req, res) => {
  try {
    const { cvId } = req.params;
    const updates = req.body;

    const cv = await CV.findOne({ _id: cvId, user: req.user._id });

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: 'CV not found',
      });
    }

    // Update parsed data
    cv.parsedData = { ...cv.parsedData, ...updates };
    cv.isParsed = true;
    await cv.save();

    res.json({
      success: true,
      message: 'CV data updated successfully',
      data: cv,
    });
  } catch (error) {
    console.error('Update CV error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update CV',
      error: error.message,
    });
  }
};

/**
 * Delete CV
 */
export const deleteCV = async (req, res) => {
  try {
    const { cvId } = req.params;

    const cv = await CV.findOne({ _id: cvId, user: req.user._id });

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: 'CV not found',
      });
    }

    await cv.deleteOne();

    // Update user
    await User.findByIdAndUpdate(req.user._id, {
      currentCV: null,
    });

    res.json({
      success: true,
      message: 'CV deleted successfully',
    });
  } catch (error) {
    console.error('Delete CV error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete CV',
      error: error.message,
    });
  }
};

/**
 * Download CV file
 */
export const downloadCV = async (req, res) => {
  try {
    const { cvId } = req.params;

    // Find CV - allow user to download their own CV, or admin/employer to download any CV
    let cv;
    if (req.user.role === 'admin' || req.user.role === 'employer') {
      cv = await CV.findById(cvId);
    } else {
      cv = await CV.findOne({ _id: cvId, user: req.user._id });
    }

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: 'CV not found',
      });
    }

    // Check if file exists
    if (!fs.existsSync(cv.filePath)) {
      return res.status(404).json({
        success: false,
        message: 'CV file not found on server',
      });
    }

    // Set headers for download
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${cv.fileName}"`);

    // Stream the file
    const fileStream = fs.createReadStream(cv.filePath);
    fileStream.pipe(res);

    fileStream.on('error', (error) => {
      console.error('File stream error:', error);
      if (!res.headersSent) {
        res.status(500).json({
          success: false,
          message: 'Failed to download CV',
        });
      }
    });
  } catch (error) {
    console.error('Download CV error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to download CV',
      error: error.message,
    });
  }
};
