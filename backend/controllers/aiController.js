import Analysis from '../models/Analysis.js';
import Job from '../models/Job.js';
import CV from '../models/CV.js';
import User from '../models/User.js';
import aiCareerAdvisor from '../services/aiCareerAdvisor.js';

/**
 * Analyze job match for a specific job
 */
export const analyzeJobMatch = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Get user's current CV
    const user = await User.findById(req.user._id).populate('currentCV');

    if (!user.currentCV) {
      return res.status(400).json({
        success: false,
        message: 'Please upload your CV first before analyzing job matches',
      });
    }

    if (!user.currentCV.isParsed) {
      return res.status(400).json({
        success: false,
        message: 'Your CV is still being processed. Please try again in a moment.',
      });
    }

    // Get job details
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    // Check if analysis already exists (within last 7 days)
    const recentAnalysis = await Analysis.findOne({
      user: req.user._id,
      job: jobId,
      analysisDate: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    });

    if (recentAnalysis) {
      return res.json({
        success: true,
        message: 'Analysis retrieved from cache',
        data: recentAnalysis,
        cached: true,
      });
    }

    // Perform AI analysis
    const analysisResult = await aiCareerAdvisor.analyzeJobMatch(
      user.currentCV,
      job
    );

    // Save analysis
    const analysis = await Analysis.create({
      user: req.user._id,
      job: jobId,
      cv: user.currentCV._id,
      ...analysisResult,
    });

    res.json({
      success: true,
      message: 'Job match analysis completed',
      data: analysis,
      cached: false,
    });
  } catch (error) {
    console.error('Analyze job match error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to analyze job match',
      error: error.message,
    });
  }
};

/**
 * Get gap analysis for a specific job
 */
export const getGapAnalysis = async (req, res) => {
  try {
    const { jobId } = req.params;

    const analysis = await Analysis.findOne({
      user: req.user._id,
      job: jobId,
    })
      .sort({ analysisDate: -1 })
      .populate('job', 'title company')
      .populate('cv');

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: 'No analysis found. Please run analysis first.',
      });
    }

    // Return simplified gap analysis
    const gapAnalysis = {
      eligibilityStatus: analysis.eligibilityStatus,
      matchScore: analysis.overallMatchScore,
      matchedSkills: analysis.matchedSkills,
      missingSkills: analysis.missingSkills,
      missingQualifications: analysis.missingQualifications,
      experienceGap: analysis.experienceGap,
      finalAdvice: analysis.finalAdvice,
      suggestions: analysis.aiSuggestions,
      learningPath: analysis.learningPath,
    };

    res.json({
      success: true,
      data: gapAnalysis,
    });
  } catch (error) {
    console.error('Get gap analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get gap analysis',
      error: error.message,
    });
  }
};

/**
 * Get recommended jobs based on user's CV
 */
export const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('currentCV');

    if (!user.currentCV || !user.currentCV.isParsed) {
      return res.status(400).json({
        success: false,
        message: 'Please upload and parse your CV first',
      });
    }

    // Get user's skills and certifications from CV
    const userSkills = user.currentCV.parsedData.technicalSkills?.map(s => s.name.toLowerCase()) || [];
    const userCertifications = user.currentCV.parsedData.certifications?.map(c => c.name.toLowerCase()) || [];

    // Find jobs that match user's skills
    // Escape special regex characters to prevent regex errors
    const jobs = await Job.find({
      status: 'Open',
      'requirements.mandatorySkills': { 
        $in: userSkills.map(s => {
          const escaped = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(escaped, 'i');
        })
      },
    })
      .limit(20)
      .sort({ createdAt: -1 });

    // Analyze each job and calculate match scores with gap analysis
    const recommendations = [];

    for (const job of jobs) {
      // Quick match calculation
      const matchScore = await calculateQuickMatchScore(user.currentCV, job);

      // Calculate missing skills
      const jobMandatorySkills = job.requirements?.mandatorySkills?.map(s => s.toLowerCase()) || [];
      const jobPreferredSkills = job.requirements?.preferredSkills?.map(s => s.toLowerCase()) || [];
      
      const missingMandatorySkills = jobMandatorySkills.filter(
        skill => !userSkills.some(userSkill => userSkill.includes(skill) || skill.includes(userSkill))
      );
      
      const missingPreferredSkills = jobPreferredSkills.filter(
        skill => !userSkills.some(userSkill => userSkill.includes(skill) || skill.includes(userSkill))
      );

      // Calculate missing certifications
      const jobCertifications = job.requirements?.certifications?.map(c => c.name.toLowerCase()) || [];
      const missingCertifications = jobCertifications.filter(
        cert => !userCertifications.some(userCert => userCert.includes(cert) || cert.includes(userCert))
      );

      // Calculate experience gap
      const userExperience = user.currentCV.parsedData.experience?.reduce((total, exp) => {
        return total + (exp.duration || 0);
      }, 0) || 0;
      const requiredExperience = job.requirements?.minExperience || 0;
      const experienceGap = Math.max(0, requiredExperience - userExperience);

      recommendations.push({
        job: job,
        matchScore: matchScore,
        eligibilityEstimate: matchScore >= 70 ? 'Eligible' : matchScore >= 50 ? 'Partially Eligible' : 'Not Eligible',
        gaps: {
          missingMandatorySkills: missingMandatorySkills,
          missingPreferredSkills: missingPreferredSkills,
          missingCertifications: missingCertifications.map(cert => {
            const original = job.requirements?.certifications?.find(c => c.name.toLowerCase() === cert);
            return {
              name: original?.name || cert,
              required: original?.required || false
            };
          }),
          experienceGap: experienceGap,
          totalGaps: missingMandatorySkills.length + missingCertifications.length + (experienceGap > 0 ? 1 : 0)
        }
      });
    }

    // Sort by match score
    recommendations.sort((a, b) => b.matchScore - a.matchScore);

    res.json({
      success: true,
      data: recommendations.slice(0, 10), // Top 10 recommendations
    });
  } catch (error) {
    console.error('Get recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get recommendations',
      error: error.message,
    });
  }
};

/**
 * Calculate quick match score without full AI analysis
 */
async function calculateQuickMatchScore(cv, job) {
  const cvData = cv.parsedData;
  const requirements = job.requirements;

  let matchScore = 0;
  let totalWeight = 100;

  // Technical skills matching (60%)
  const userSkills = cvData.technicalSkills?.map(s => s.name.toLowerCase()) || [];
  const requiredSkills = requirements.mandatorySkills?.map(s => s.toLowerCase()) || [];
  const preferredSkills = requirements.preferredSkills?.map(s => s.toLowerCase()) || [];

  const mandatoryMatched = requiredSkills.filter(skill =>
    userSkills.some(userSkill => userSkill.includes(skill) || skill.includes(userSkill))
  ).length;

  const preferredMatched = preferredSkills.filter(skill =>
    userSkills.some(userSkill => userSkill.includes(skill) || skill.includes(userSkill))
  ).length;

  if (requiredSkills.length > 0) {
    matchScore += (mandatoryMatched / requiredSkills.length) * 60;
  } else {
    matchScore += 60;
  }

  // Experience matching (20%)
  const userExperience = cvData.totalYearsOfExperience || 0;
  const requiredExperience = requirements.minExperience || 0;

  if (userExperience >= requiredExperience) {
    matchScore += 20;
  } else if (userExperience >= requiredExperience * 0.7) {
    matchScore += 15;
  } else if (userExperience >= requiredExperience * 0.5) {
    matchScore += 10;
  }

  // Preferred skills bonus (20%)
  if (preferredSkills.length > 0) {
    matchScore += (preferredMatched / preferredSkills.length) * 20;
  } else {
    matchScore += 20;
  }

  return Math.round(Math.min(matchScore, 100));
}

/**
 * Get user's analysis history
 */
export const getAnalysisHistory = async (req, res) => {
  try {
    const analyses = await Analysis.find({ user: req.user._id })
      .sort({ analysisDate: -1 })
      .limit(20)
      .populate('job', 'title company location')
      .select('eligibilityStatus overallMatchScore analysisDate job');

    res.json({
      success: true,
      data: analyses,
    });
  } catch (error) {
    console.error('Get analysis history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get analysis history',
      error: error.message,
    });
  }
};

/**
 * Get detailed analysis by ID
 */
export const getAnalysisById = async (req, res) => {
  try {
    const { analysisId } = req.params;

    const analysis = await Analysis.findOne({
      _id: analysisId,
      user: req.user._id,
    })
      .populate('job')
      .populate('cv');

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: 'Analysis not found',
      });
    }

    res.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error('Get analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get analysis',
      error: error.message,
    });
  }
};

export default {
  analyzeJobMatch,
  getGapAnalysis,
  getRecommendations,
  getAnalysisHistory,
  getAnalysisById,
};
