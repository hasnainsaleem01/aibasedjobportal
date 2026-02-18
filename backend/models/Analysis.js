import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  cv: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CV',
    required: true,
  },
  
  // Analysis Results
  eligibilityStatus: {
    type: String,
    enum: ['Eligible', 'Partially Eligible', 'Not Eligible'],
    required: true,
  },
  
  overallMatchScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true,
  },
  
  // Skill Matching
  matchedSkills: [{
    name: String,
    type: {
      type: String,
      enum: ['Technical', 'Soft'],
    },
    importance: {
      type: String,
      enum: ['Mandatory', 'Preferred'],
    },
  }],
  
  missingSkills: [{
    name: String,
    type: {
      type: String,
      enum: ['Technical', 'Soft'],
    },
    importance: {
      type: String,
      enum: ['Mandatory', 'Preferred'],
    },
    priority: {
      type: String,
      enum: ['Critical', 'High', 'Medium', 'Low'],
    },
  }],
  
  // Education & Qualification Gap
  missingQualifications: [{
    type: {
      type: String,
      enum: ['Degree', 'Certification', 'Experience'],
    },
    required: String,
    current: String,
    gap: String,
  }],
  
  // Experience Gap Analysis
  experienceGap: {
    hasGap: Boolean,
    requiredYears: Number,
    currentYears: Number,
    difference: Number,
    explanation: String,
  },
  
  // AI Generated Suggestions
  aiSuggestions: [{
    category: {
      type: String,
      enum: ['Skill', 'Certification', 'Education', 'Experience', 'Project'],
    },
    recommendation: String,
    priority: {
      type: String,
      enum: ['Critical', 'High', 'Medium', 'Low'],
    },
    estimatedBenefit: String,
    estimatedTimeToComplete: String,
  }],
  
  // Final Advice (human-friendly summary)
  finalAdvice: {
    type: String,
    required: true,
  },
  
  // Learning Path (ordered steps to improve)
  learningPath: [{
    step: Number,
    action: String,
    resources: [String],
    estimatedDuration: String,
  }],
  
  // Analysis Metadata
  analysisDate: {
    type: Date,
    default: Date.now,
  },
  
  version: {
    type: String,
    default: '1.0',
  },
});

// Indexes
analysisSchema.index({ user: 1, job: 1 });
analysisSchema.index({ eligibilityStatus: 1 });
analysisSchema.index({ overallMatchScore: -1 });
analysisSchema.index({ analysisDate: -1 });

export default mongoose.model('Analysis', analysisSchema);
