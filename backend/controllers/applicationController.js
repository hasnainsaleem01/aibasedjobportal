import Application from '../models/Application.js';
import Job from '../models/Job.js';
import CV from '../models/CV.js';

// @desc    Apply for a job
// @route   POST /api/applications/apply/:jobId
// @access  Private (User)
export const applyForJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { cvId, coverLetter } = req.body;

    // Check if job exists and is open
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.status !== 'Open') {
      return res.status(400).json({ message: 'This job is no longer accepting applications' });
    }

    // Check if CV exists and belongs to user
    const cv = await CV.findOne({ _id: cvId, user: req.user._id });
    if (!cv) {
      return res.status(404).json({ message: 'CV not found or does not belong to you' });
    }

    // Check if user has already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Prevent employer from applying to their own job
    if (job.postedBy.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot apply to your own job posting' });
    }

    // Create CV snapshot
    const cvSnapshot = {
      fileName: cv.fileName,
      technicalSkills: cv.parsedData?.technicalSkills || [],
      softSkills: cv.parsedData?.softSkills || [],
      education: cv.parsedData?.education || [],
      certifications: cv.parsedData?.certifications || [],
      experience: cv.parsedData?.experience || [],
      totalYearsOfExperience: cv.parsedData?.totalYearsOfExperience || 0,
      summary: cv.parsedData?.summary || '',
      contact: cv.parsedData?.contact || {},
    };

    // Create application
    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      cv: cvId,
      cvSnapshot,
      coverLetter: coverLetter || '',
    });

    // Update job applicants count
    await Job.findByIdAndUpdate(jobId, {
      $inc: { applicantsCount: 1 },
    });

    // Populate application details
    await application.populate([
      { path: 'job', select: 'title company location jobType' },
      { path: 'cv', select: 'fileName uploadDate' },
    ]);

    res.status(201).json({
      message: 'Application submitted successfully',
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my applications
// @route   GET /api/applications/my
// @access  Private (User)
export const getMyApplications = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;

    const query = { applicant: req.user._id };
    
    if (status && status !== 'All') {
      query.status = status;
    }

    const total = await Application.countDocuments(query);
    
    const applications = await Application.find(query)
      .populate({
        path: 'job',
        select: 'title company location jobType workMode salary status',
        populate: {
          path: 'postedBy',
          select: 'name email',
        },
      })
      .populate('cv', 'fileName uploadDate')
      .sort({ appliedAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    res.json({
      applications,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get applications for a specific job (Employer only)
// @route   GET /api/applications/job/:jobId
// @access  Private (Employer/Admin)
export const getJobApplications = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const status = req.query.status;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job poster or admin
    if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view these applications' });
    }

    const query = { job: jobId };
    
    if (status && status !== 'All') {
      query.status = status;
    }

    const total = await Application.countDocuments(query);
    
    const applications = await Application.find(query)
      .populate({
        path: 'applicant',
        select: 'name email phone',
      })
      .populate('cv', 'fileName uploadDate parsedData')
      .populate('reviewedBy', 'name')
      .sort({ appliedAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    res.json({
      job: {
        _id: job._id,
        title: job.title,
        company: job.company,
      },
      applications,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status (Employer only)
// @route   PATCH /api/applications/:id/status
// @access  Private (Employer/Admin)
export const updateApplicationStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    // Validate status
    const validStatuses = ['Pending', 'Under Review', 'Shortlisted', 'Accepted', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findById(id).populate('job');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user is the job poster or admin
    if (application.job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }

    application.status = status;
    application.reviewedAt = Date.now();
    application.reviewedBy = req.user._id;
    
    if (notes) {
      application.notes = notes;
    }

    await application.save();

    // If accepted, update job status to Filled (optional)
    if (status === 'Accepted') {
      await Job.findByIdAndUpdate(application.job._id, {
        status: 'Filled',
      });
    }

    await application.populate([
      { path: 'applicant', select: 'name email' },
      { path: 'job', select: 'title company' },
      { path: 'reviewedBy', select: 'name' },
    ]);

    res.json({
      message: 'Application status updated successfully',
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single application details
// @route   GET /api/applications/:id
// @access  Private (Applicant or Job Poster)
export const getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const application = await Application.findById(id)
      .populate({
        path: 'job',
        select: 'title company location jobType workMode requirements salary benefits',
        populate: {
          path: 'postedBy',
          select: 'name email company',
        },
      })
      .populate('applicant', 'name email phone')
      .populate('cv')
      .populate('reviewedBy', 'name');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user is the applicant, job poster, or admin
    const isApplicant = application.applicant._id.toString() === req.user._id.toString();
    const isJobPoster = application.job.postedBy._id.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isApplicant && !isJobPoster && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to view this application' });
    }

    res.json({ application });
  } catch (error) {
    next(error);
  }
};

// @desc    Withdraw application
// @route   DELETE /api/applications/:id
// @access  Private (Applicant only)
export const withdrawApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user is the applicant
    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to withdraw this application' });
    }

    // Don't allow withdrawal if already accepted/rejected
    if (['Accepted', 'Rejected'].includes(application.status)) {
      return res.status(400).json({ 
        message: `Cannot withdraw application with status: ${application.status}` 
      });
    }

    await Application.findByIdAndDelete(id);

    // Decrement job applicants count
    await Job.findByIdAndUpdate(application.job, {
      $inc: { applicantsCount: -1 },
    });

    res.json({ message: 'Application withdrawn successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get application statistics
// @route   GET /api/applications/stats
// @access  Private (User)
export const getApplicationStats = async (req, res, next) => {
  try {
    const stats = await Application.aggregate([
      { $match: { applicant: req.user._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const formattedStats = {
      total: 0,
      pending: 0,
      underReview: 0,
      shortlisted: 0,
      accepted: 0,
      rejected: 0,
    };

    stats.forEach(stat => {
      formattedStats.total += stat.count;
      switch (stat._id) {
        case 'Pending':
          formattedStats.pending = stat.count;
          break;
        case 'Under Review':
          formattedStats.underReview = stat.count;
          break;
        case 'Shortlisted':
          formattedStats.shortlisted = stat.count;
          break;
        case 'Accepted':
          formattedStats.accepted = stat.count;
          break;
        case 'Rejected':
          formattedStats.rejected = stat.count;
          break;
      }
    });

    res.json({ stats: formattedStats });
  } catch (error) {
    next(error);
  }
};
