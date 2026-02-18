import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
  },
  location: {
    type: String,
    required: true,
  },
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'],
    default: 'Full-time',
  },
  workMode: {
    type: String,
    enum: ['On-site', 'Remote', 'Hybrid'],
    default: 'On-site',
  },
  description: {
    type: String,
    required: true,
  },
  
  // Job Requirements
  requirements: {
    // Mandatory Skills (must have)
    mandatorySkills: [{
      type: String,
      required: true,
    }],
    
    // Preferred/Optional Skills (nice to have)
    preferredSkills: [String],
    
    // Education Requirements
    education: {
      degree: {
        type: String,
        enum: ['High School', 'Associate', 'Bachelor', 'Master', 'PhD', 'Any'],
        default: 'Any',
      },
      field: String, // e.g., "Computer Science", "Engineering"
      required: {
        type: Boolean,
        default: false,
      },
    },
    
    // Certifications
    certifications: [{
      name: String,
      required: Boolean,
    }],
    
    // Experience Requirements
    minExperience: {
      type: Number,
      default: 0, // in years
    },
    maxExperience: {
      type: Number,
      default: null,
    },
    
    // Soft Skills
    softSkills: [String],
  },
  
  // Job Benefits & Details
  salary: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'USD',
    },
    period: {
      type: String,
      enum: ['Hourly', 'Monthly', 'Yearly'],
      default: 'Yearly',
    },
  },
  
  benefits: [String],
  
  // Posting Details
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  
  applicationDeadline: Date,
  
  status: {
    type: String,
    enum: ['Open', 'Closed', 'Filled'],
    default: 'Open',
  },
  
  applicantsCount: {
    type: Number,
    default: 0,
  },
  
  createdAt: {
    type: Date,
    default: Date.now,
  },
  
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update timestamp on save
jobSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for search optimization
jobSchema.index({ title: 'text', company: 'text', description: 'text' });
jobSchema.index({ 'requirements.mandatorySkills': 1 });
jobSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model('Job', jobSchema);
