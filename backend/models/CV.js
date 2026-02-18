import mongoose from 'mongoose';

const cvSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  filePath: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number,
    required: true,
  },
  parsedData: {
    // Technical Skills
    technicalSkills: [{
      name: String,
      proficiency: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
        default: 'Intermediate',
      },
    }],
    
    // Soft Skills
    softSkills: [String],
    
    // Education
    education: [{
      degree: String,
      field: String,
      institution: String,
      startDate: Date,
      endDate: Date,
      gpa: Number,
    }],
    
    // Certifications
    certifications: [{
      name: String,
      issuer: String,
      issueDate: Date,
      expiryDate: Date,
      credentialId: String,
    }],
    
    // Work Experience
    experience: [{
      title: String,
      company: String,
      location: String,
      startDate: Date,
      endDate: Date,
      current: Boolean,
      description: String,
      achievements: [String],
    }],
    
    // Years of Experience (calculated)
    totalYearsOfExperience: {
      type: Number,
      default: 0,
    },
    
    // Projects
    projects: [{
      name: String,
      description: String,
      technologies: [String],
      url: String,
    }],
    
    // Languages
    languages: [{
      name: String,
      proficiency: {
        type: String,
        enum: ['Basic', 'Conversational', 'Fluent', 'Native'],
      },
    }],
    
    // Contact & Personal Info
    contact: {
      email: String,
      phone: String,
      linkedIn: String,
      github: String,
      portfolio: String,
      location: String,
    },
    
    // Summary/Objective
    summary: String,
  },
  isParsed: {
    type: Boolean,
    default: false,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  },
  lastModified: {
    type: Date,
    default: Date.now,
  },
});

// Update lastModified on save
cvSchema.pre('save', function(next) {
  this.lastModified = Date.now();
  next();
});

export default mongoose.model('CV', cvSchema);
