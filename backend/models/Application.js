import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: [true, 'Job is required'],
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Applicant is required'],
  },
  cv: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CV',
    required: [true, 'CV is required'],
  },
  // CV Snapshot - stores CV data at time of application
  cvSnapshot: {
    fileName: String,
    technicalSkills: [{
      name: String,
      proficiency: String,
    }],
    softSkills: [String],
    education: [{
      degree: String,
      field: String,
      institution: String,
      startDate: Date,
      endDate: Date,
    }],
    certifications: [{
      name: String,
      issuer: String,
      issueDate: Date,
    }],
    experience: [{
      title: String,
      company: String,
      location: String,
      startDate: Date,
      endDate: Date,
      current: Boolean,
      description: String,
    }],
    totalYearsOfExperience: Number,
    summary: String,
    contact: {
      email: String,
      phone: String,
      linkedIn: String,
      github: String,
    },
  },
  coverLetter: {
    type: String,
    maxlength: 2000,
  },
  status: {
    type: String,
    enum: ['Pending', 'Under Review', 'Shortlisted', 'Accepted', 'Rejected'],
    default: 'Pending',
  },
  appliedAt: {
    type: Date,
    default: Date.now,
  },
  reviewedAt: {
    type: Date,
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  notes: {
    type: String,
    maxlength: 1000,
  },
});

// Compound index to prevent duplicate applications
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

// Index for queries
applicationSchema.index({ status: 1, appliedAt: -1 });
applicationSchema.index({ applicant: 1, appliedAt: -1 });
applicationSchema.index({ job: 1, status: 1 });

export default mongoose.model('Application', applicationSchema);
