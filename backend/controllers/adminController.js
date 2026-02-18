import User from '../models/User.js';
import Job from '../models/Job.js';
import CV from '../models/CV.js';
import Analysis from '../models/Analysis.js';
import Application from '../models/Application.js';

/**
 * Get admin dashboard statistics
 */
export const getAdminStats = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    // Get counts
    const [totalUsers, totalJobs, totalCVs, totalAnalyses] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      CV.countDocuments(),
      Analysis.countDocuments(),
    ]);

    // Get users by role
    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    // Get jobs by status
    const jobsByStatus = await Job.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Get recent users (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const recentUsers = await User.countDocuments({
      createdAt: { $gte: thirtyDaysAgo },
    });

    // Get recent jobs (last 30 days)
    const recentJobs = await Job.countDocuments({
      createdAt: { $gte: thirtyDaysAgo },
    });

    res.json({
      success: true,
      data: {
        totalUsers,
        totalJobs,
        totalCVs,
        totalAnalyses,
        usersByRole,
        jobsByStatus,
        recentUsers,
        recentJobs,
      },
    });
  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get admin statistics',
      error: error.message,
    });
  }
};

/**
 * Get all users with pagination
 */
export const getAllUsers = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { page = 1, limit = 10, role, search } = req.query;
    const query = {};

    if (role) {
      query.role = role;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query)
      .select('-password')
      .populate('currentCV', 'filename uploadDate')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: users.length,
          totalUsers: total,
        },
      },
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get users',
      error: error.message,
    });
  }
};

/**
 * Update user role
 */
export const updateUserRole = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { userId } = req.params;
    const { role } = req.body;

    if (!['user', 'admin', 'employer'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role',
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      message: 'User role updated successfully',
      data: user,
    });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update user role',
      error: error.message,
    });
  }
};

/**
 * Delete user
 */
export const deleteUser = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { userId } = req.params;

    // Don't allow deleting yourself
    if (userId === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account',
      });
    }

    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Delete associated data
    await CV.deleteMany({ user: userId });
    await Analysis.deleteMany({ user: userId });

    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete user',
      error: error.message,
    });
  }
};

/**
 * Get all jobs for admin with filters
 */
export const getAdminJobs = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { page = 1, limit = 10, status, search } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    const jobs = await Job.find(query)
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Job.countDocuments(query);

    res.json({
      success: true,
      data: {
        jobs,
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: jobs.length,
          totalJobs: total,
        },
      },
    });
  } catch (error) {
    console.error('Get admin jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get jobs',
      error: error.message,
    });
  }
};

/**
 * Update job status
 */
export const updateJobStatus = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { jobId } = req.params;
    const { status } = req.body;

    if (!['Open', 'Closed', 'Draft'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const job = await Job.findByIdAndUpdate(
      jobId,
      { status },
      { new: true }
    ).populate('postedBy', 'name email');

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    res.json({
      success: true,
      message: 'Job status updated successfully',
      data: job,
    });
  } catch (error) {
    console.error('Update job status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update job status',
      error: error.message,
    });
  }
};

/**
 * Delete job
 */
export const deleteJob = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { jobId } = req.params;

    const job = await Job.findByIdAndDelete(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    // Delete associated analyses
    await Analysis.deleteMany({ job: jobId });

    res.json({
      success: true,
      message: 'Job deleted successfully',
    });
  } catch (error) {
    console.error('Delete job error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete job',
      error: error.message,
    });
  }
};

/**
 * Get system activity (recent actions)
 */
export const getSystemActivity = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const limit = parseInt(req.query.limit) || 20;

    // Get recent users
    const recentUsers = await User.find()
      .select('name email role createdAt')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get recent jobs
    const recentJobs = await Job.find()
      .select('title company status createdAt')
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get recent CVs
    const recentCVs = await CV.find()
      .select('filename uploadDate isParsed')
      .populate('user', 'name email')
      .sort({ uploadDate: -1 })
      .limit(10);

    // Get recent analyses
    const recentAnalyses = await Analysis.find()
      .select('analysisDate overallMatchScore')
      .populate('user', 'name email')
      .populate('job', 'title company')
      .sort({ analysisDate: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        recentUsers,
        recentJobs,
        recentCVs,
        recentAnalyses,
      },
    });
  } catch (error) {
    console.error('Get system activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get system activity',
      error: error.message,
    });
  }
};

/**
 * Get all applications for admin with filters
 */
export const getAllApplications = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { page = 1, limit = 10, status, search, jobId, userId } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    if (jobId) {
      query.job = jobId;
    }

    if (userId) {
      query.applicant = userId;
    }

    const applications = await Application.find(query)
      .populate('applicant', 'name email')
      .populate('job', 'title company location')
      .populate('cv', 'filename')
      .populate('reviewedBy', 'name email')
      .sort({ appliedAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Application.countDocuments(query);

    // If search provided, filter by applicant name or job title
    let filteredApplications = applications;
    if (search) {
      filteredApplications = applications.filter(app => 
        app.applicant?.name?.toLowerCase().includes(search.toLowerCase()) ||
        app.applicant?.email?.toLowerCase().includes(search.toLowerCase()) ||
        app.job?.title?.toLowerCase().includes(search.toLowerCase()) ||
        app.job?.company?.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json({
      success: true,
      data: {
        applications: filteredApplications,
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: filteredApplications.length,
          totalApplications: total,
        },
      },
    });
  } catch (error) {
    console.error('Get all applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get applications',
      error: error.message,
    });
  }
};

/**
 * Update application status (admin override)
 */
export const updateApplicationStatus = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { applicationId } = req.params;
    const { status, notes } = req.body;

    const validStatuses = ['Applied', 'Under Review', 'Shortlisted', 'Accepted', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const application = await Application.findByIdAndUpdate(
      applicationId,
      { 
        status,
        notes: notes || '',
        reviewedBy: req.user._id,
        reviewedAt: new Date(),
      },
      { new: true }
    )
      .populate('applicant', 'name email')
      .populate('job', 'title company')
      .populate('cv', 'filename');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.json({
      success: true,
      message: 'Application status updated successfully',
      data: application,
    });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update application status',
      error: error.message,
    });
  }
};

/**
 * Delete application (admin only)
 */
export const deleteApplication = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
      });
    }

    const { applicationId } = req.params;

    const application = await Application.findByIdAndDelete(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.json({
      success: true,
      message: 'Application deleted successfully',
    });
  } catch (error) {
    console.error('Delete application error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete application',
      error: error.message,
    });
  }
};

