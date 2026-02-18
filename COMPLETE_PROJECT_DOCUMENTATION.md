# 📚 Complete Project Documentation - AI-Powered Job Portal
## Final Year Project (FYP) - Comprehensive Guide

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [System Architecture](#2-system-architecture)
3. [Technology Stack](#3-technology-stack)
4. [Database Models & Schema](#4-database-models--schema)
5. [AI & Machine Learning Components](#5-ai--machine-learning-components)
6. [Backend Architecture](#6-backend-architecture)
7. [Frontend Architecture](#7-frontend-architecture)
8. [API Documentation](#8-api-documentation)
9. [Installation & Setup Guide](#9-installation--setup-guide)
10. [How to Build & Deploy](#10-how-to-build--deploy)
11. [Testing Guide](#11-testing-guide)
12. [Project Features in Detail](#12-project-features-in-detail)

---

## 1. Project Overview

### 1.1 Project Name
**AI Career Advisor - Intelligent Job Portal**

### 1.2 Project Description
This is an intelligent job portal system that uses Artificial Intelligence to provide **honest career guidance** to job seekers. Unlike traditional job portals that encourage applying to every job, this system:

✅ **Analyzes** your CV against job requirements  
✅ **Identifies** skill gaps and missing qualifications  
✅ **Recommends** what to learn before applying  
✅ **Provides** personalized learning paths  
✅ **Prevents** wasted time on unsuitable applications  

### 1.3 Core Philosophy
**"Honesty Over Motivation"** - The system tells you exactly where you stand:
- **Eligible**: You meet all requirements → Apply confidently
- **Partially Eligible**: You have some gaps → Improve first, then apply
- **Not Eligible**: Major gaps exist → Don't waste time, learn required skills first

### 1.4 Target Users
1. **Job Seekers**: Upload CV, get job matches, receive career guidance
2. **Employers**: Post jobs, manage applications, review candidates
3. **Administrators**: Manage entire system, moderate content

### 1.5 Key Problems Solved
- ❌ **Prevents blind job applications** that waste everyone's time
- ❌ **Reduces rejection frustration** by pre-screening yourself
- ❌ **Eliminates guesswork** about skill requirements
- ✅ **Provides actionable guidance** on what to improve
- ✅ **Creates personalized learning paths** based on career goals

---

## 2. System Architecture

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────────┐ │
│  │  Pages   │  │Components│  │   Context/State      │ │
│  │- Home    │  │- Navbar  │  │   - AuthContext      │ │
│  │- Jobs    │  │- Modal   │  │   - API Service      │ │
│  │- CV      │  │- Routes  │  └──────────────────────┘ │
│  └──────────┘  └──────────┘                            │
└─────────────────────────────────────────────────────────┘
                         ↕ HTTP/REST API
┌─────────────────────────────────────────────────────────┐
│              BACKEND (Node.js + Express)                │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Routes → Controllers → Services → Models        │  │
│  │                                                   │  │
│  │  Middleware:                                     │  │
│  │  - Authentication (JWT)                          │  │
│  │  - File Upload (Multer)                          │  │
│  │  - Error Handling                                │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         AI & PARSING SERVICES                    │  │
│  │  - CV Parser (pdf-parse, mammoth)               │  │
│  │  - AI Career Advisor (Custom Algorithm)         │  │
│  │  - OpenAI Integration (Optional)                 │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                         ↕
┌─────────────────────────────────────────────────────────┐
│              DATABASE (MongoDB)                         │
│  Collections:                                           │
│  - users      - cvs         - jobs                      │
│  - analyses   - applications                            │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Request Flow Example: "Analyze Job Match"

```
1. USER clicks "Analyze Job Match" button
   ↓
2. FRONTEND sends POST request to /api/ai/analyze/:jobId
   ↓
3. AUTH MIDDLEWARE verifies JWT token
   ↓
4. AI CONTROLLER receives request
   ↓
5. CONTROLLER fetches user's CV from database
   ↓
6. CONTROLLER fetches job details from database
   ↓
7. AI SERVICE (aiCareerAdvisor.js) processes:
   - Extracts CV data (skills, education, experience)
   - Extracts job requirements
   - Performs gap analysis (skill matching)
   - Calculates match score
   - Determines eligibility status
   - Generates AI recommendations
   - Creates learning path
   ↓
8. ANALYSIS stored in database
   ↓
9. RESPONSE sent back to frontend with analysis results
   ↓
10. FRONTEND displays results to user
```

---

## 3. Technology Stack

### 3.1 Backend Technologies

#### Core Framework
- **Node.js** (v18+): JavaScript runtime environment
- **Express.js** (v4.18): Web application framework for creating REST API

#### Database
- **MongoDB** (v8+): NoSQL database for flexible document storage
- **Mongoose** (v8.0): ODM (Object Data Modeling) library for MongoDB

#### Authentication & Security
- **jsonwebtoken** (v9.0): JWT token generation and verification
- **bcryptjs** (v2.4): Password hashing and encryption
- **CORS**: Cross-Origin Resource Sharing middleware

#### File Processing
- **Multer** (v1.4): File upload middleware
- **pdf-parse** (v1.1): PDF file parsing and text extraction
- **mammoth** (v1.6): DOCX file parsing and text extraction

#### Validation
- **express-validator** (v7.0): Request validation and sanitization

#### AI/ML (Optional Enhancement)
- **OpenAI API**: For advanced AI recommendations (GPT-4 Turbo)
- **axios** (v1.6): HTTP client for API requests

### 3.2 Frontend Technologies

#### Core Framework
- **React** (v19.2): JavaScript library for building user interfaces
- **React Router DOM** (v7.13): Client-side routing

#### Styling
- **Tailwind CSS** (v3.4): Utility-first CSS framework
- **PostCSS** (v8.5): CSS processing tool
- **Autoprefixer** (v10.4): Adds vendor prefixes automatically

#### Build Tool
- **Vite** (v7.2): Fast build tool and dev server
- **Rolldown-Vite**: Optimized Vite build

#### HTTP Client
- **Axios** (v1.13): Promise-based HTTP client

#### Code Quality
- **ESLint** (v9.39): JavaScript linting
- **eslint-plugin-react**: React-specific linting rules

### 3.3 Development Tools
- **nodemon** (v3.0): Auto-restart server on file changes
- **dotenv** (v16.3): Environment variable management
- **Git**: Version control system

---

## 4. Database Models & Schema

### 4.1 User Model (`User.js`)

**Purpose**: Stores user account information

```javascript
{
  name: String,              // User's full name
  email: String,             // Unique email (login credential)
  password: String,          // Hashed password (bcrypt)
  role: String,              // 'user', 'admin', or 'employer'
  currentCV: ObjectId,       // Reference to latest CV
  profile: {
    phone: String,
    location: String,
    linkedIn: String,
    portfolio: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Key Features**:
- Email must be unique (enforced by MongoDB index)
- Password is hashed before storage (never stored in plain text)
- Role determines access permissions
- References latest CV for quick access

### 4.2 CV Model (`CV.js`)

**Purpose**: Stores uploaded CVs and parsed data

```javascript
{
  user: ObjectId,            // Reference to User
  fileName: String,          // Original file name
  filePath: String,          // Server storage path
  fileSize: Number,          // File size in bytes
  
  parsedData: {
    // Technical Skills
    technicalSkills: [{
      name: String,          // e.g., "JavaScript", "Python"
      proficiency: String    // Beginner, Intermediate, Advanced, Expert
    }],
    
    // Soft Skills
    softSkills: [String],    // e.g., ["Communication", "Leadership"]
    
    // Education
    education: [{
      degree: String,        // e.g., "Bachelor", "Master"
      field: String,         // e.g., "Computer Science"
      institution: String,
      startDate: Date,
      endDate: Date,
      gpa: Number
    }],
    
    // Certifications
    certifications: [{
      name: String,          // e.g., "AWS Certified"
      issuer: String,
      issueDate: Date,
      expiryDate: Date,
      credentialId: String
    }],
    
    // Work Experience
    experience: [{
      title: String,         // Job title
      company: String,
      location: String,
      startDate: Date,
      endDate: Date,
      current: Boolean,
      description: String,
      achievements: [String]
    }],
    
    // Calculated total years
    totalYearsOfExperience: Number,
    
    // Projects
    projects: [{
      name: String,
      description: String,
      technologies: [String],
      url: String
    }],
    
    // Languages
    languages: [{
      name: String,
      proficiency: String    // Basic, Conversational, Fluent, Native
    }],
    
    // Contact Information
    contact: {
      email: String,
      phone: String,
      linkedIn: String,
      github: String,
      portfolio: String,
      location: String
    },
    
    // CV Summary
    summary: String
  },
  
  uploadDate: Date,
  lastParsed: Date
}
```

**Key Features**:
- Stores both original file and parsed structured data
- Automatic parsing extracts skills, education, experience
- Calculates total years of experience automatically
- Supports both PDF and DOCX formats

### 4.3 Job Model (`Job.js`)

**Purpose**: Stores job postings with detailed requirements

```javascript
{
  title: String,             // Job title
  company: String,           // Company name
  location: String,          // Job location
  jobType: String,           // Full-time, Part-time, Contract, etc.
  workMode: String,          // On-site, Remote, Hybrid
  description: String,       // Detailed job description
  
  requirements: {
    // MUST HAVE skills - critical for the job
    mandatorySkills: [String],    // e.g., ["JavaScript", "React"]
    
    // NICE TO HAVE skills - preferred but not required
    preferredSkills: [String],    // e.g., ["TypeScript", "Node.js"]
    
    // Education requirements
    education: {
      degree: String,        // Bachelor, Master, PhD, Any
      field: String,         // Computer Science, Engineering, etc.
      required: Boolean      // Is this degree mandatory?
    },
    
    // Required certifications
    certifications: [{
      name: String,
      required: Boolean
    }],
    
    // Experience requirements
    minExperience: Number,   // Minimum years required
    maxExperience: Number,   // Maximum years (optional)
    
    // Soft skills needed
    softSkills: [String]     // e.g., ["Communication", "Teamwork"]
  },
  
  // Salary information
  salary: {
    min: Number,
    max: Number,
    currency: String,        // USD, EUR, etc.
    period: String           // Annual, Monthly, Hourly
  },
  
  // Job benefits
  benefits: [String],        // e.g., ["Health Insurance", "Remote Work"]
  
  // Metadata
  postedBy: ObjectId,        // Reference to User (employer)
  status: String,            // Active, Closed, Draft
  applicants: Number,        // Count of applicants
  views: Number,             // View count
  deadline: Date,            // Application deadline
  createdAt: Date,
  updatedAt: Date
}
```

**Key Features**:
- Clear separation of mandatory vs. preferred skills
- Flexible education requirements
- Salary range specification
- Status tracking (Active/Closed/Draft)

### 4.4 Analysis Model (`Analysis.js`)

**Purpose**: Stores AI analysis results for CV-Job matches

```javascript
{
  user: ObjectId,            // Reference to User
  job: ObjectId,             // Reference to Job
  cv: ObjectId,              // Reference to CV
  
  // Overall Results
  eligibilityStatus: String, // "Eligible", "Partially Eligible", "Not Eligible"
  overallMatchScore: Number, // 0-100 percentage
  
  // Matched Skills
  matchedSkills: [{
    name: String,
    type: String,            // Technical or Soft
    importance: String       // Mandatory or Preferred
  }],
  
  // Missing Skills
  missingSkills: [{
    name: String,
    type: String,            // Technical or Soft
    importance: String,      // Mandatory or Preferred
    priority: String         // Critical, High, Medium, Low
  }],
  
  // Missing Qualifications
  missingQualifications: [{
    type: String,            // Degree, Certification, Experience
    required: String,        // What is required
    current: String,         // What user has
    gap: String             // Explanation of gap
  }],
  
  // Experience Gap
  experienceGap: {
    hasGap: Boolean,
    requiredYears: Number,
    currentYears: Number,
    difference: Number,
    explanation: String
  },
  
  // AI Recommendations
  aiSuggestions: [{
    category: String,        // Skill, Certification, Education, Experience
    recommendation: String,  // Detailed suggestion
    priority: String,        // Critical, High, Medium, Low
    estimatedBenefit: String,// What you'll gain
    estimatedTimeToComplete: String  // e.g., "2-3 weeks"
  }],
  
  // Learning Path
  learningPath: [{
    step: Number,
    skill: String,
    resources: [String],     // URLs to courses/tutorials
    estimatedTime: String
  }],
  
  // Human-friendly summary
  finalAdvice: String,
  
  // Metadata
  analyzedAt: Date,
  version: String            // AI algorithm version
}
```

**Key Features**:
- Comprehensive gap analysis
- Prioritized recommendations
- Actionable learning path
- Clear eligibility status

### 4.5 Application Model (`Application.js`)

**Purpose**: Tracks job applications

```javascript
{
  user: ObjectId,            // Reference to User
  job: ObjectId,             // Reference to Job
  cv: ObjectId,              // CV used for application
  analysis: ObjectId,        // Reference to Analysis
  
  status: String,            // Pending, Reviewed, Shortlisted, Rejected, Accepted
  coverLetter: String,       // Optional cover letter
  
  appliedAt: Date,
  reviewedAt: Date,
  statusHistory: [{
    status: String,
    changedAt: Date,
    changedBy: ObjectId
  }]
}
```

---

## 5. AI & Machine Learning Components

### 5.1 AI Algorithm Overview

The project uses **Rule-Based AI** with optional **OpenAI GPT Integration**. The AI is NOT a pre-trained ML model but a sophisticated algorithm that makes intelligent decisions based on:

1. **Skill Matching Algorithm**
2. **Gap Analysis Engine**
3. **Scoring & Ranking System**
4. **Recommendation Generator**

### 5.2 AI Career Advisor Service (`aiCareerAdvisor.js`)

#### Core Algorithm Flow

```
INPUT: (CV Data, Job Requirements)
   ↓
STEP 1: Extract Structured Data
   - Parse CV: skills, education, experience
   - Parse Job: requirements, mandatory/preferred skills
   ↓
STEP 2: Perform Gap Analysis
   - Match mandatory skills
   - Match preferred skills
   - Compare education
   - Compare experience years
   ↓
STEP 3: Calculate Match Score
   - Mandatory skills: 60% weight
   - Preferred skills: 20% weight
   - Education: 10% weight
   - Experience: 10% weight
   ↓
STEP 4: Determine Eligibility
   - Eligible: Score ≥ 80% AND all mandatory skills matched
   - Partially Eligible: Score 50-79% OR some mandatory skills missing
   - Not Eligible: Score < 50% OR critical gaps
   ↓
STEP 5: Generate Recommendations
   - Prioritize missing mandatory skills (Critical)
   - Suggest preferred skills (High/Medium)
   - Estimate learning time for each
   ↓
STEP 6: Create Learning Path
   - Order skills by priority
   - Add learning resources
   - Estimate timeline
   ↓
OUTPUT: Complete Analysis Object
```

### 5.3 Skill Matching Algorithm

#### Exact Match
```javascript
// Simple exact match (case-insensitive)
userSkill = "javascript"
jobSkill = "JavaScript"
→ MATCH ✅
```

#### Fuzzy Match
```javascript
// Handles common variations
"node.js" ↔ "nodejs" → MATCH ✅
"react.js" ↔ "react" → MATCH ✅
"c++" ↔ "cpp" → MATCH ✅
```

#### Semantic Match (with OpenAI)
```javascript
// AI understands related concepts
"Vue.js" ≈ "Angular" → PARTIAL MATCH (both are frontend frameworks)
"Python" + "Pandas" ≈ "Data Analysis" → RELATED ✅
```

### 5.4 Match Score Calculation

```javascript
// Weighted scoring system
function calculateMatchScore(gapAnalysis) {
  
  // Count skills
  const totalMandatorySkills = mandatorySkills.length;
  const matchedMandatorySkills = gapAnalysis.matchedSkills
    .filter(s => s.importance === 'Mandatory').length;
  
  const totalPreferredSkills = preferredSkills.length;
  const matchedPreferredSkills = gapAnalysis.matchedSkills
    .filter(s => s.importance === 'Preferred').length;
  
  // Calculate percentages
  const mandatoryScore = (matchedMandatorySkills / totalMandatorySkills) * 100;
  const preferredScore = matchedPreferredSkills > 0 
    ? (matchedPreferredSkills / totalPreferredSkills) * 100 
    : 0;
  
  const educationScore = hasRequiredEducation ? 100 : 0;
  const experienceScore = (currentYears / requiredYears) * 100;
  
  // Apply weights
  const finalScore = (
    mandatoryScore * 0.60 +      // 60% weight - MOST IMPORTANT
    preferredScore * 0.20 +      // 20% weight
    educationScore * 0.10 +      // 10% weight
    experienceScore * 0.10       // 10% weight
  );
  
  return Math.min(Math.round(finalScore), 100); // Cap at 100%
}
```

#### Example Calculation
```
JOB REQUIREMENTS:
- Mandatory Skills: JavaScript, React, Node.js (3 skills)
- Preferred Skills: TypeScript, MongoDB (2 skills)
- Education: Bachelor in CS (required)
- Experience: 2 years

USER CV:
- Has: JavaScript, React, MongoDB
- Missing: Node.js, TypeScript
- Education: Bachelor in CS ✅
- Experience: 1.5 years

CALCULATION:
Mandatory Score = (2/3) * 100 = 66.67%
Preferred Score = (1/2) * 100 = 50%
Education Score = 100%
Experience Score = (1.5/2) * 100 = 75%

Final Score = (66.67 * 0.6) + (50 * 0.2) + (100 * 0.1) + (75 * 0.1)
            = 40.00 + 10.00 + 10.00 + 7.50
            = 67.5%

RESULT: "Partially Eligible" (missing critical skill: Node.js)
```

### 5.5 Eligibility Determination Logic

```javascript
function determineEligibility(gapAnalysis, matchScore) {
  
  // Count critical gaps
  const criticalMissing = gapAnalysis.missingSkills
    .filter(s => s.importance === 'Mandatory').length;
  
  const hasCriticalEducationGap = gapAnalysis.missingQualifications
    .some(q => q.type === 'Degree' && q.required);
  
  const hasLargeExperienceGap = gapAnalysis.experienceGap.hasGap 
    && gapAnalysis.experienceGap.difference > 1;
  
  // Decision logic
  if (criticalMissing === 0 && !hasCriticalEducationGap && matchScore >= 80) {
    return 'Eligible';  // ✅ All requirements met
  }
  
  if (criticalMissing <= 2 && matchScore >= 50 && !hasLargeExperienceGap) {
    return 'Partially Eligible';  // ⚠️ Some gaps, but achievable
  }
  
  return 'Not Eligible';  // ❌ Too many gaps
}
```

### 5.6 CV Parser Service (`cvParser.js`)

#### Parsing Process

```
1. FILE UPLOAD
   - Receive PDF or DOCX file
   - Validate file type and size
   ↓
2. TEXT EXTRACTION
   - PDF: Use pdf-parse library
   - DOCX: Use mammoth library
   - Extract raw text content
   ↓
3. SKILL EXTRACTION
   - Match against skill database (500+ skills)
   - Use keyword matching
   - Detect proficiency level from context
   ↓
4. EDUCATION EXTRACTION
   - Find degree keywords (Bachelor, Master, PhD)
   - Extract institution names
   - Identify graduation dates
   ↓
5. EXPERIENCE EXTRACTION
   - Identify job titles and companies
   - Extract employment dates
   - Calculate total years
   ↓
6. CERTIFICATION EXTRACTION
   - Find certification keywords
   - Extract issuer names
   - Identify dates
   ↓
7. CONTACT EXTRACTION
   - Extract email (regex pattern)
   - Extract phone numbers
   - Find LinkedIn/GitHub URLs
   ↓
8. STRUCTURED OUTPUT
   - Return JSON object with all parsed data
```

#### Skill Database (Sample)

```javascript
const techSkillsDB = [
  // Programming Languages (50+)
  'javascript', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 
  'go', 'rust', 'swift', 'kotlin', 'typescript', 'r', 'scala',
  
  // Web Frameworks (40+)
  'react', 'angular', 'vue', 'node.js', 'express', 'django', 
  'flask', 'spring', 'asp.net', 'laravel', 'rails',
  
  // Mobile Development (10+)
  'react native', 'flutter', 'android', 'ios', 'xamarin',
  
  // Databases (20+)
  'mongodb', 'mysql', 'postgresql', 'oracle', 'sql server', 
  'redis', 'cassandra', 'dynamodb', 'firebase',
  
  // Cloud & DevOps (30+)
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 
  'terraform', 'ansible', 'ci/cd',
  
  // Data Science & AI (40+)
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 
  'scikit-learn', 'pandas', 'numpy', 'nlp', 'computer vision',
  
  // Others (100+)
  'git', 'restful api', 'graphql', 'microservices', 'agile',
  'scrum', 'linux', 'blockchain', 'solidity'
];
```

### 5.7 OpenAI Integration (Optional Enhancement)

If `OPENAI_API_KEY` is provided, the system uses GPT-4 for:

1. **Advanced Skill Matching**: Semantic understanding of related skills
2. **Personalized Recommendations**: Context-aware career advice
3. **Learning Resource Curation**: Relevant course suggestions
4. **Interview Preparation Tips**: Based on job requirements

```javascript
// Example OpenAI API call
async function getAISuggestions(cvSummary, jobRequirements, gapAnalysis) {
  const prompt = `
    You are an expert career advisor. Analyze this situation:
    
    User's Skills: ${cvSummary.technicalSkills.join(', ')}
    Job Requirements: ${jobRequirements.mandatorySkills.join(', ')}
    Missing Skills: ${gapAnalysis.missingSkills.map(s => s.name).join(', ')}
    
    Provide:
    1. Priority order for learning missing skills
    2. Estimated time to learn each skill
    3. Best learning resources (courses, tutorials)
    4. Expected career impact
  `;
  
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-4-turbo-preview',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    },
    {
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      }
    }
  );
  
  return response.data.choices[0].message.content;
}
```

**Note**: OpenAI is OPTIONAL. The system works perfectly without it using rule-based AI.

---

## 6. Backend Architecture

### 6.1 Project Structure

```
backend/
├── server.js                 # Entry point, server setup
├── package.json              # Dependencies
├── .env                      # Environment variables
│
├── controllers/              # Request handlers
│   ├── authController.js     # Login, register, JWT
│   ├── cvController.js       # CV upload, parsing
│   ├── jobController.js      # CRUD operations for jobs
│   ├── aiController.js       # AI analysis endpoints
│   ├── applicationController.js  # Application management
│   └── adminController.js    # Admin operations
│
├── models/                   # Database schemas
│   ├── User.js               # User model
│   ├── CV.js                 # CV model
│   ├── Job.js                # Job model
│   ├── Analysis.js           # Analysis model
│   └── Application.js        # Application model
│
├── routes/                   # API endpoints
│   ├── auth.js               # /api/auth/*
│   ├── cv.js                 # /api/cv/*
│   ├── jobs.js               # /api/jobs/*
│   ├── ai.js                 # /api/ai/*
│   ├── applications.js       # /api/applications/*
│   └── admin.js              # /api/admin/*
│
├── middleware/               # Middleware functions
│   ├── auth.js               # JWT verification
│   ├── upload.js             # Multer file upload
│   └── errorHandler.js       # Error handling
│
├── services/                 # Business logic
│   ├── aiCareerAdvisor.js    # AI analysis engine
│   └── cvParser.js           # CV parsing service
│
└── uploads/                  # File storage
    └── cvs/                  # Uploaded CV files
```

### 6.2 Server Setup (`server.js`)

**Purpose**: Initialize Express app, connect to database, register routes

```javascript
// 1. Import dependencies
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// 2. Load environment variables
dotenv.config();

// 3. Create Express app
const app = express();

// 4. Configure middleware
app.use(cors());              // Enable CORS for frontend
app.use(express.json());      // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// 5. Register routes
app.use('/api/auth', authRoutes);
app.use('/api/cv', cvRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/ai', aiRoutes);

// 6. Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);

// 7. Start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
```

### 6.3 Authentication System

#### JWT (JSON Web Token) Flow

```
1. USER REGISTRATION
   ↓
   User submits: email, password, name
   ↓
   Backend: Hash password with bcrypt
   ↓
   Backend: Save user to database
   ↓
   Backend: Generate JWT token
   ↓
   Return: { token, user }

2. USER LOGIN
   ↓
   User submits: email, password
   ↓
   Backend: Find user by email
   ↓
   Backend: Compare password with bcrypt
   ↓
   Backend: Generate JWT token
   ↓
   Return: { token, user }

3. PROTECTED REQUEST
   ↓
   Frontend: Include token in header
   Authorization: Bearer <token>
   ↓
   Backend: Verify token (auth middleware)
   ↓
   Backend: Attach user to request object
   ↓
   Process request normally
```

#### Authentication Middleware (`auth.js`)

```javascript
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  try {
    // 1. Get token from header
    let token;
    if (req.headers.authorization?.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    
    // 2. Check if token exists
    if (!token) {
      return res.status(401).json({ 
        message: 'Not authorized, no token' 
      });
    }
    
    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. Get user from token
    req.user = await User.findById(decoded.id).select('-password');
    
    // 5. Continue to next middleware
    next();
    
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};
```

#### Password Hashing

```javascript
import bcrypt from 'bcryptjs';

// REGISTRATION - Hash password before saving
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

// Save to database
const user = await User.create({
  email,
  password: hashedPassword,
  name
});

// LOGIN - Compare provided password with hashed password
const isMatch = await bcrypt.compare(providedPassword, user.password);
if (!isMatch) {
  throw new Error('Invalid credentials');
}
```

### 6.4 File Upload System

#### Multer Configuration (`upload.js`)

```javascript
import multer from 'multer';
import path from 'path';

// Configure storage
const storage = multer.diskStorage({
  
  // Set destination folder
  destination: (req, file, cb) => {
    cb(null, 'uploads/cvs/');
  },
  
  // Set filename with timestamp
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `cv-${uniqueSuffix}${ext}`);
  }
});

// File filter - only accept PDF and DOCX
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['.pdf', '.doc', '.docx'];
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (allowedTypes.includes(ext)) {
    cb(null, true);  // Accept file
  } else {
    cb(new Error('Only PDF and DOCX files are allowed'), false);
  }
};

// Create upload middleware
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024  // 5MB max
  }
});
```

### 6.5 Error Handling

#### Global Error Handler (`errorHandler.js`)

```javascript
export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  res.status(statusCode).json({
    success: false,
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};

export const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};
```

### 6.6 Controller Examples

#### Auth Controller (`authController.js`)

```javascript
// REGISTER USER
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'user'
    });
    
    // Generate token
    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '30d' }
    );
    
    res.status(201).json({
      success: true,
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      }
    });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

#### CV Controller (`cvController.js`)

```javascript
// UPLOAD CV
export const uploadCV = async (req, res) => {
  try {
    // File is already uploaded by multer middleware
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    
    // Parse CV
    const parser = new CVParser();
    const parsedData = await parser.parseCV(
      file.path, 
      path.extname(file.originalname)
    );
    
    // Save CV to database
    const cv = await CV.create({
      user: req.user._id,
      fileName: file.originalname,
      filePath: file.path,
      fileSize: file.size,
      parsedData,
      uploadDate: new Date()
    });
    
    // Update user's current CV
    await User.findByIdAndUpdate(req.user._id, {
      currentCV: cv._id
    });
    
    res.status(201).json({
      success: true,
      data: { cv }
    });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

#### AI Controller (`aiController.js`)

```javascript
// ANALYZE JOB MATCH
export const analyzeJobMatch = async (req, res) => {
  try {
    const { jobId } = req.params;
    
    // Get user's CV
    const cv = await CV.findOne({ user: req.user._id })
      .sort({ uploadDate: -1 });
    
    if (!cv) {
      return res.status(400).json({ 
        message: 'Please upload your CV first' 
      });
    }
    
    // Get job details
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    // Perform AI analysis
    const advisor = new AICareerAdvisor();
    const analysis = await advisor.analyzeJobMatch(cv, job);
    
    // Save analysis to database
    const savedAnalysis = await Analysis.create({
      user: req.user._id,
      job: jobId,
      cv: cv._id,
      ...analysis,
      analyzedAt: new Date()
    });
    
    res.json({
      success: true,
      data: { analysis: savedAnalysis }
    });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

---

## 7. Frontend Architecture

### 7.1 Project Structure

```
frontend/
├── index.html               # HTML entry point
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
│
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx              # Main app component
│   ├── index.css            # Global styles
│   │
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Landing page
│   │   ├── Login.jsx        # Login page
│   │   ├── Register.jsx     # Registration page
│   │   ├── Dashboard.jsx    # User dashboard
│   │   ├── Jobs.jsx         # Job listing page
│   │   ├── JobDetail.jsx    # Single job view
│   │   ├── CVUpload.jsx     # CV upload page
│   │   ├── Recommendations.jsx  # AI recommendations
│   │   ├── MyApplications.jsx   # User's applications
│   │   ├── CreateJob.jsx    # Create job (employer)
│   │   ├── EditJob.jsx      # Edit job (employer)
│   │   ├── MyJobs.jsx       # Employer's jobs
│   │   ├── JobApplications.jsx  # View applicants
│   │   └── AdminDashboard.jsx   # Admin panel
│   │
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── ProtectedRoute.jsx   # Auth guard
│   │   ├── AdminRoute.jsx   # Admin guard
│   │   └── ApplyModal.jsx   # Application modal
│   │
│   ├── context/             # React Context
│   │   └── AuthContext.jsx  # Auth state management
│   │
│   └── services/            # API services
│       └── api.js           # Axios instance & API calls
│
└── public/                  # Static assets
```

### 7.2 React Router Setup (`App.jsx`)

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Import pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import CVUpload from './pages/CVUpload';
import Recommendations from './pages/Recommendations';

// Import components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          
          {/* Protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/cv-upload" element={
            <ProtectedRoute>
              <CVUpload />
            </ProtectedRoute>
          } />
          <Route path="/recommendations" element={
            <ProtectedRoute>
              <Recommendations />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
```

### 7.3 Authentication Context (`AuthContext.jsx`)

```javascript
import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Load user from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      loadUser(token);
    } else {
      setLoading(false);
    }
  }, []);
  
  // Load user profile
  const loadUser = async (token) => {
    try {
      const response = await axios.get('/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(response.data.data.user);
    } catch (error) {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };
  
  // Login function
  const login = async (email, password) => {
    const response = await axios.post('/api/auth/login', { 
      email, 
      password 
    });
    const { token, user } = response.data.data;
    
    localStorage.setItem('token', token);
    setUser(user);
    return user;
  };
  
  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### 7.4 API Service (`api.js`)

```javascript
import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// API functions
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
};

export const jobAPI = {
  getAllJobs: (params) => api.get('/jobs', { params }),
  getJob: (id) => api.get(`/jobs/${id}`),
  createJob: (data) => api.post('/jobs', data),
  updateJob: (id, data) => api.put(`/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
};

export const cvAPI = {
  upload: (formData) => api.post('/cv/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getCurrent: () => api.get('/cv/current'),
};

export const aiAPI = {
  analyzeJob: (jobId) => api.post(`/ai/analyze/${jobId}`),
  getRecommendations: () => api.get('/ai/recommendations'),
};

export default api;
```

### 7.5 Protected Route Component

```javascript
import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

export default ProtectedRoute;
```

### 7.6 Key Page Examples

#### Job Detail Page (`JobDetail.jsx`)

```javascript
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { jobAPI, aiAPI } from '../services/api';

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    loadJob();
  }, [id]);
  
  const loadJob = async () => {
    try {
      const response = await jobAPI.getJob(id);
      setJob(response.data.data.job);
    } catch (error) {
      console.error(error);
    }
  };
  
  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const response = await aiAPI.analyzeJob(id);
      setAnalysis(response.data.data.analysis);
    } catch (error) {
      alert(error.response?.data?.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };
  
  if (!job) return <div>Loading...</div>;
  
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold">{job.title}</h1>
      <p className="text-gray-600">{job.company} - {job.location}</p>
      
      <div className="mt-6">
        <h2 className="text-xl font-semibold">Description</h2>
        <p>{job.description}</p>
      </div>
      
      <div className="mt-6">
        <h2 className="text-xl font-semibold">Requirements</h2>
        <h3>Mandatory Skills:</h3>
        <ul>
          {job.requirements.mandatorySkills.map(skill => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      
      <button 
        onClick={handleAnalyze}
        disabled={loading}
        className="mt-6 bg-blue-500 text-white px-6 py-2 rounded"
      >
        {loading ? 'Analyzing...' : '🤖 Analyze Job Match'}
      </button>
      
      {analysis && (
        <div className="mt-6 p-4 border rounded">
          <h2 className="text-2xl font-bold">Analysis Results</h2>
          <p>Status: {analysis.eligibilityStatus}</p>
          <p>Match Score: {analysis.overallMatchScore}%</p>
          
          <h3 className="mt-4 font-semibold">Matched Skills:</h3>
          <ul>
            {analysis.matchedSkills.map(skill => (
              <li key={skill.name}>✅ {skill.name}</li>
            ))}
          </ul>
          
          <h3 className="mt-4 font-semibold">Missing Skills:</h3>
          <ul>
            {analysis.missingSkills.map(skill => (
              <li key={skill.name}>
                ❌ {skill.name} ({skill.priority})
              </li>
            ))}
          </ul>
          
          <h3 className="mt-4 font-semibold">Recommendations:</h3>
          <ul>
            {analysis.aiSuggestions.map((suggestion, index) => (
              <li key={index}>
                {suggestion.recommendation}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
```

### 7.7 Styling with Tailwind CSS

```css
/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom styles */
.btn-primary {
  @apply bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded;
}

.card {
  @apply bg-white shadow-md rounded-lg p-6;
}
```

---

## 8. API Documentation

### 8.1 Base URL
```
http://localhost:5000/api
```

### 8.2 Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"  // optional: user, employer, admin
}

Response 201:
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response 200:
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>

Response 200:
{
  "success": true,
  "data": {
    "user": {
      "id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "currentCV": "64f5a1b2c3d4e5f6g7h8i9j1"
    }
  }
}
```

### 8.3 Job Endpoints

#### Get All Jobs
```http
GET /api/jobs?search=developer&location=Remote&page=1&limit=10

Query Parameters:
- search: string (search in title, description)
- location: string
- jobType: Full-time | Part-time | Contract | Freelance | Internship
- workMode: On-site | Remote | Hybrid
- minSalary: number
- status: Active | Closed | Draft
- page: number (default: 1)
- limit: number (default: 10)

Response 200:
{
  "success": true,
  "data": {
    "jobs": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalJobs": 47
    }
  }
}
```

#### Get Single Job
```http
GET /api/jobs/:id

Response 200:
{
  "success": true,
  "data": {
    "job": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j2",
      "title": "Senior React Developer",
      "company": "TechCorp",
      "location": "Remote",
      "jobType": "Full-time",
      "workMode": "Remote",
      "description": "We are looking for...",
      "requirements": {
        "mandatorySkills": ["JavaScript", "React", "Node.js"],
        "preferredSkills": ["TypeScript", "GraphQL"],
        "education": {
          "degree": "Bachelor",
          "field": "Computer Science",
          "required": true
        },
        "minExperience": 3,
        "softSkills": ["Communication", "Teamwork"]
      },
      "salary": {
        "min": 80000,
        "max": 120000,
        "currency": "USD",
        "period": "Annual"
      },
      "benefits": ["Health Insurance", "401k", "Remote Work"],
      "status": "Active",
      "deadline": "2024-12-31",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

#### Create Job (Protected - Employer/Admin)
```http
POST /api/jobs
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Senior React Developer",
  "company": "TechCorp",
  "location": "Remote",
  "jobType": "Full-time",
  "workMode": "Remote",
  "description": "We are looking for an experienced React developer...",
  "requirements": {
    "mandatorySkills": ["JavaScript", "React", "Node.js"],
    "preferredSkills": ["TypeScript", "GraphQL"],
    "education": {
      "degree": "Bachelor",
      "field": "Computer Science",
      "required": true
    },
    "minExperience": 3,
    "maxExperience": 7,
    "softSkills": ["Communication", "Teamwork"],
    "certifications": [
      {
        "name": "AWS Certified",
        "required": false
      }
    ]
  },
  "salary": {
    "min": 80000,
    "max": 120000,
    "currency": "USD",
    "period": "Annual"
  },
  "benefits": ["Health Insurance", "401k"],
  "deadline": "2024-12-31"
}

Response 201:
{
  "success": true,
  "data": {
    "job": { ... }
  }
}
```

### 8.4 CV Endpoints

#### Upload CV
```http
POST /api/cv/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- cv: File (PDF or DOCX)

Response 201:
{
  "success": true,
  "data": {
    "cv": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j3",
      "user": "64f5a1b2c3d4e5f6g7h8i9j0",
      "fileName": "john_doe_cv.pdf",
      "fileSize": 245678,
      "parsedData": {
        "technicalSkills": [
          { "name": "JavaScript", "proficiency": "Advanced" },
          { "name": "React", "proficiency": "Expert" }
        ],
        "softSkills": ["Communication", "Problem Solving"],
        "education": [...],
        "experience": [...],
        "totalYearsOfExperience": 4.5
      },
      "uploadDate": "2024-01-15T10:30:00Z"
    }
  }
}
```

#### Get Current CV
```http
GET /api/cv/current
Authorization: Bearer <token>

Response 200:
{
  "success": true,
  "data": {
    "cv": { ... }
  }
}
```

### 8.5 AI Endpoints

#### Analyze Job Match
```http
POST /api/ai/analyze/:jobId
Authorization: Bearer <token>

Response 200:
{
  "success": true,
  "data": {
    "analysis": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j4",
      "user": "64f5a1b2c3d4e5f6g7h8i9j0",
      "job": "64f5a1b2c3d4e5f6g7h8i9j2",
      "cv": "64f5a1b2c3d4e5f6g7h8i9j3",
      
      "eligibilityStatus": "Partially Eligible",
      "overallMatchScore": 72,
      
      "matchedSkills": [
        {
          "name": "JavaScript",
          "type": "Technical",
          "importance": "Mandatory"
        },
        {
          "name": "React",
          "type": "Technical",
          "importance": "Mandatory"
        }
      ],
      
      "missingSkills": [
        {
          "name": "Node.js",
          "type": "Technical",
          "importance": "Mandatory",
          "priority": "Critical"
        },
        {
          "name": "TypeScript",
          "type": "Technical",
          "importance": "Preferred",
          "priority": "High"
        }
      ],
      
      "missingQualifications": [],
      
      "experienceGap": {
        "hasGap": true,
        "requiredYears": 3,
        "currentYears": 2.5,
        "difference": 0.5,
        "explanation": "You have 2.5 years, but 3 years required"
      },
      
      "aiSuggestions": [
        {
          "category": "Skill",
          "recommendation": "Learn Node.js to meet mandatory requirements",
          "priority": "Critical",
          "estimatedBenefit": "Qualifies you for this position",
          "estimatedTimeToComplete": "2-3 weeks with dedicated study"
        }
      ],
      
      "learningPath": [
        {
          "step": 1,
          "skill": "Node.js",
          "resources": [
            "https://nodejs.org/en/docs/",
            "https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/"
          ],
          "estimatedTime": "3 weeks"
        }
      ],
      
      "finalAdvice": "You're close! Focus on learning Node.js (critical) and TypeScript (recommended). With 2-3 weeks of study, you'll be fully qualified.",
      
      "analyzedAt": "2024-01-15T11:00:00Z"
    }
  }
}
```

#### Get Recommendations
```http
GET /api/ai/recommendations
Authorization: Bearer <token>

Response 200:
{
  "success": true,
  "data": {
    "recommendations": [
      {
        "job": { ... },
        "matchScore": 85,
        "eligibilityStatus": "Eligible",
        "topMatchedSkills": ["JavaScript", "React"],
        "criticalGaps": []
      },
      {
        "job": { ... },
        "matchScore": 72,
        "eligibilityStatus": "Partially Eligible",
        "topMatchedSkills": ["JavaScript"],
        "criticalGaps": ["Node.js"]
      }
    ]
  }
}
```

### 8.6 Application Endpoints

#### Apply to Job
```http
POST /api/applications
Authorization: Bearer <token>
Content-Type: application/json

{
  "jobId": "64f5a1b2c3d4e5f6g7h8i9j2",
  "coverLetter": "I am excited to apply..."
}

Response 201:
{
  "success": true,
  "data": {
    "application": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j5",
      "user": "64f5a1b2c3d4e5f6g7h8i9j0",
      "job": "64f5a1b2c3d4e5f6g7h8i9j2",
      "status": "Pending",
      "appliedAt": "2024-01-15T12:00:00Z"
    }
  }
}
```

---

## 9. Installation & Setup Guide

### 9.1 System Requirements

**Minimum Requirements:**
- **Operating System**: Windows 10/11, macOS 10.15+, or Linux
- **Node.js**: Version 18.0 or higher
- **MongoDB**: Version 6.0 or higher
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 1GB free space
- **Browser**: Chrome, Firefox, Safari, or Edge (latest version)

### 9.2 Software Installation

#### Step 1: Install Node.js

**Windows/macOS:**
1. Download from: https://nodejs.org/
2. Run installer
3. Verify installation:
   ```powershell
   node --version   # Should show v18.x.x or higher
   npm --version    # Should show v9.x.x or higher
   ```

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 2: Install MongoDB

**Windows:**
1. Download Community Edition: https://www.mongodb.com/try/download/community
2. Run installer (choose "Complete" installation)
3. Install as Windows Service
4. MongoDB will start automatically

**macOS (with Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu/Debian):**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

#### Step 3: Verify MongoDB is Running

```powershell
# Windows (PowerShell)
Get-Service MongoDB

# macOS/Linux
mongosh --eval "db.version()"
```

### 9.3 Project Setup

#### Step 1: Clone or Download Project

```powershell
# If using Git
git clone https://github.com/your-username/jobportalAibased.git
cd jobportalAibased

# Or download ZIP and extract
```

#### Step 2: Backend Setup

```powershell
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# This will install:
# - express (web framework)
# - mongoose (MongoDB ODM)
# - jsonwebtoken (authentication)
# - bcryptjs (password hashing)
# - multer (file uploads)
# - pdf-parse (PDF parsing)
# - mammoth (DOCX parsing)
# - cors (CORS handling)
# - dotenv (environment variables)
# - express-validator (validation)
```

#### Step 3: Create Environment Variables

Create `.env` file in `backend/` folder:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/jobportal

# JWT Secret (change this to a random string)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_123456

# CORS Settings
CORS_ORIGIN=http://localhost:5173

# OpenAI API (Optional - for advanced AI features)
# OPENAI_API_KEY=sk-your-openai-api-key-here

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads/cvs/
```

**Important**: Change `JWT_SECRET` to a random, secure string for production!

#### Step 4: Seed Database with Sample Data

```powershell
# Still in backend folder
node seed.js
```

This creates:
- **Admin account**: admin@jobportal.com / admin123
- **Employer account**: employer@jobportal.com / employer123
- **10+ sample jobs** with various requirements

#### Step 5: Start Backend Server

```powershell
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server is running on port 5000
📍 API Base URL: http://localhost:5000/api
```

#### Step 6: Frontend Setup

Open a **NEW terminal** (keep backend running):

```powershell
# Navigate to frontend folder
cd ../frontend

# Install dependencies
npm install

# This will install:
# - react (UI framework)
# - react-router-dom (routing)
# - axios (HTTP client)
# - tailwindcss (styling)
# - vite (build tool)
```

#### Step 7: Start Frontend Server

```powershell
# Development mode
npm run dev
```

You should see:
```
  VITE v7.2.5  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### 9.4 Verify Installation

#### Step 1: Open Browser

Navigate to: **http://localhost:5173**

You should see the job portal homepage.

#### Step 2: Test Login

Use the seeded accounts:

**Employer Login:**
- Email: `employer@jobportal.com`
- Password: `employer123`

**Admin Login:**
- Email: `admin@jobportal.com`
- Password: `admin123`

#### Step 3: Test Registration

Create a new job seeker account:
1. Click "Register"
2. Fill in details
3. Submit

#### Step 4: Test CV Upload

1. Login with your account
2. Go to "Upload CV"
3. Upload a PDF or DOCX resume file
4. Wait for parsing to complete

#### Step 5: Test AI Analysis

1. Go to "Jobs" page
2. Click on any job
3. Click "🤖 Analyze Job Match"
4. View analysis results

### 9.5 Common Issues & Solutions

#### Issue: MongoDB Connection Error

**Error**: `MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution**:
```powershell
# Windows
Start-Service MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

#### Issue: Port Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or change port in .env file
PORT=5001
```

#### Issue: Module Not Found

**Error**: `Cannot find module 'express'`

**Solution**:
```powershell
# Delete node_modules and reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

#### Issue: Frontend Cannot Connect to Backend

**Error**: `Network Error` or `CORS Error`

**Solution**:
1. Check backend is running on port 5000
2. Check CORS_ORIGIN in `.env`:
   ```env
   CORS_ORIGIN=http://localhost:5173
   ```
3. Restart backend server

#### Issue: CV Upload Fails

**Error**: `Failed to parse CV`

**Solution**:
1. Ensure file is PDF or DOCX ( format (not images or scans)
2. File size should be < 5MB
3. Check uploads folder exists:
   ```powershell
   mkdir -p backend/uploads/cvs
   ```

---

## 10. How to Build & Deploy

### 10.1 Production Build

#### Backend Build

The backend doesn't require a build step (Node.js runs JavaScript directly), but you should:

1. **Set environment to production**:
   ```env
   NODE_ENV=production
   ```

2. **Update environment variables**:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/jobportal
   JWT_SECRET=very_long_random_secret_for_production_use_generator
   CORS_ORIGIN=https://your-frontend-domain.com
   ```

3. **Install production dependencies only**:
   ```powershell
   npm install --production
   ```

#### Frontend Build

```powershell
cd frontend

# Build for production
npm run build
```

This creates a `dist/` folder with optimized files:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- HTML files

### 10.2 Deployment Options

#### Option 1: Deploy to Render (Free Tier)

**Backend Deployment:**

1. Create account on https://render.com
2. Connect GitHub repository
3. Create New Web Service
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
5. Add environment variables (from `.env`)
6. Deploy

**Frontend Deployment:**

1. Create New Static Site on Render
2. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
3. Deploy

#### Option 2: Deploy to Heroku

**Backend:**

```powershell
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-jobportal-api

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

**Frontend:**

Deploy to Vercel, Netlify, or GitHub Pages.

#### Option 3: Deploy to VPS (DigitalOcean, AWS EC2, etc.)

**Requirements:**
- Ubuntu 22.04 server
- Domain name (optional)
- SSL certificate (Let's Encrypt)

**Setup Process:**

1. **Connect to server**:
   ```bash
   ssh root@your_server_ip
   ```

2. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Install MongoDB**:
   ```bash
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

4. **Install Nginx**:
   ```bash
   sudo apt-get install nginx
   ```

5. **Clone project**:
   ```bash
   cd /var/www
   git clone https://github.com/your-repo/jobportalAibased.git
   cd jobportalAibased
   ```

6. **Setup backend**:
   ```bash
   cd backend
   npm install --production
   
   # Create .env file
   nano .env
   # Add production environment variables
   
   # Install PM2 (process manager)
   sudo npm install -g pm2
   
   # Start backend with PM2
   pm2 start server.js --name jobportal-api
   pm2 startup
   pm2 save
   ```

7. **Setup frontend**:
   ```bash
   cd ../frontend
   npm install
   npm run build
   
   # Move build to Nginx folder
   sudo cp -r dist/* /var/www/html/
   ```

8. **Configure Nginx**:
   ```bash
   sudo nano /etc/nginx/sites-available/default
   ```
   
   Add configuration:
   ```nginx
   server {
       listen 80;
       server_name your_domain.com;
       
       # Frontend
       location / {
           root /var/www/html;
           try_files $uri $uri/ /index.html;
       }
       
       # Backend API
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Restart Nginx:
   ```bash
   sudo systemctl restart nginx
   ```

9. **Setup SSL (Optional but Recommended)**:
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your_domain.com
   ```

10. **Configure Firewall**:
    ```bash
    sudo ufw allow 'Nginx Full'
    sudo ufw allow OpenSSH
    sudo ufw enable
    ```

### 10.3 Environment-Specific Configuration

#### Development (.env)
```env
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/jobportal
CORS_ORIGIN=http://localhost:5173
```

#### Production (.env)
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobportal
CORS_ORIGIN=https://yoursite.com
JWT_SECRET=very_secure_random_string_generated_with_crypto
```

### 10.4 Database Migration

If moving from local to cloud MongoDB:

1. **Export data**:
   ```powershell
   mongodump --db jobportal --out ./backup
   ```

2. **Import to cloud**:
   ```powershell
   mongorestore --uri "mongodb+srv://username:password@cluster.mongodb.net/jobportal" --dir ./backup/jobportal
   ```

---

## 11. Testing Guide

### 11.1 Manual Testing Checklist

#### Authentication Tests

- [ ] ✅ Register new user account
- [ ] ✅ Login with valid credentials
- [ ] ❌ Login with invalid credentials (should fail)
- [ ] ✅ Access protected routes (should work)
- [ ] ❌ Access protected routes without token (should fail)
- [ ] ✅ Logout successfully

#### CV Tests

- [ ] ✅ Upload PDF CV
- [ ] ✅ Upload DOCX CV
- [ ] ❌ Upload invalid file type (should fail)
- [ ] ✅ View parsed CV data
- [ ] ✅ Skills extracted correctly
- [ ] ✅ Education extracted correctly
- [ ] ✅ Experience years calculated correctly

#### Job Tests

- [ ] ✅ View all jobs
- [ ] ✅ Search jobs by keyword
- [ ] ✅ Filter jobs by location
- [ ] ✅ View single job details
- [ ] ✅ Create job (employer only)
- [ ] ✅ Edit job (employer only)
- [ ] ✅ Delete job (employer only)

#### AI Analysis Tests

- [ ] ✅ Analyze job match
- [ ] ✅ Match score calculated correctly
- [ ] ✅ Eligibility status determined correctly
- [ ] ✅ Matched skills identified
- [ ] ✅ Missing skills identified
- [ ] ✅ Recommendations generated
- [ ] ✅ Learning path created

#### Application Tests

- [ ] ✅ Apply to job
- [ ] ✅ View my applications
- [ ] ✅ Check application status
- [ ] ✅ Employer views applicants
- [ ] ✅ Employer updates application status

### 11.2 Test Scenarios

#### Scenario 1: New Job Seeker Journey

1. Register account
2. Upload CV
3. Browse jobs
4. Analyze 3 different jobs
5. Apply to 1 job where "Eligible"
6. Check application status

**Expected Results**:
- Account created successfully
- CV parsed with skills extracted
- Analysis shows different match scores
- Application submitted successfully

#### Scenario 2: Employer Journey

1. Login as employer
2. Create new job posting
3. View applicants
4. Review applicant CVs
5. Update application status
6. Close job posting

**Expected Results**:
- Job created and visible to seekers
- Applicants listed correctly
- Status updates reflected

#### Scenario 3: Skill Gap Analysis

**Test Case**: User with partial skills

**User CV**:
- Skills: JavaScript, React
- Experience: 2 years
- Education: Bachelor in CS

**Job Requirements**:
- Mandatory: JavaScript, React, Node.js
- Preferred: TypeScript, MongoDB
- Experience: 3 years
- Education: Bachelor

**Expected Analysis**:
```
Status: Partially Eligible
Score: ~65-70%

Matched:
✅ JavaScript (Mandatory)
✅ React (Mandatory)
✅ Bachelor in CS

Missing:
❌ Node.js (Mandatory, Critical)
❌ TypeScript (Preferred, High)
❌ MongoDB (Preferred, Medium)
⚠️ 1 year experience gap

Recommendations:
1. Learn Node.js (Critical) - 2-3 weeks
2. Gain more experience - 6-12 months
3. Learn TypeScript (Optional) - 2 weeks
```

### 11.3 API Testing with Postman

Download collection: [import these requests into Postman]

#### 1. Register User
```
POST http://localhost:5000/api/auth/register
Body (JSON):
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123",
  "role": "user"
}
```

#### 2. Login
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "test@example.com",
  "password": "test123"
}

Save the token from response!
```

#### 3. Get All Jobs
```
GET http://localhost:5000/api/jobs
```

#### 4. Upload CV
```
POST http://localhost:5000/api/cv/upload
Headers:
Authorization: Bearer <your_token>

Body (form-data):
cv: [select file]
```

#### 5. Analyze Job
```
POST http://localhost:5000/api/ai/analyze/64f5a1b2c3d4e5f6g7h8i9j2
Headers:
Authorization: Bearer <your_token>
```

### 11.4 Performance Testing

Expected performance benchmarks:

| Operation | Expected Time |
|-----------|---------------|
| User Registration | < 500ms |
| User Login | < 300ms |
| CV Upload | < 2s |
| CV Parsing | < 5s |
| Job Search | < 200ms |
| AI Analysis | < 3s |
| Job Creation | < 500ms |

---

## 12. Project Features in Detail

### 12.1 CV Upload & Parsing

**How It Works:**

1. User uploads PDF or DOCX file
2. Multer saves file to server (`uploads/cvs/`)
3. Parser extracts text:
   - PDF: Uses `pdf-parse` library
   - DOCX: Uses `mammoth` library
4. Text analysis identifies:
   - Skills (500+ in database)
   - Education (degrees, institutions)
   - Experience (job titles, dates, years)
   - Certifications
   - Contact information
5. Structured data saved to database
6. User can view parsed resume

**Supported Formats:**
- PDF (.pdf)
- Word Document (.doc, .docx)
- Max size: 5MB

**Extracted Information:**
- ✅ Technical skills with proficiency
- ✅ Soft skills
- ✅ Education history
- ✅ Work experience
- ✅ Total years of experience
- ✅ Certifications
- ✅ Projects
- ✅ Languages
- ✅ Contact details

### 12.2 Job Matching Algorithm

**Match Score Components:**

```
Final Score = (
  Mandatory Skills Match × 60% +
  Preferred Skills Match × 20% +
  Education Match × 10% +
  Experience Match × 10%
)
```

**Example Calculation:**

User has:
- 3 out of 4 mandatory skills (75%)
- 2 out of 3 preferred skills (67%)
- Required degree (100%)
- 2.5 years out of 3 required (83%)

Score = (75 × 0.6) + (67 × 0.2) + (100 × 0.1) + (83 × 0.1)
     = 45 + 13.4 + 10 + 8.3
     = **76.7%**

### 12.3 Eligibility Levels

#### ✅ Eligible (Score ≥ 80%)
- All mandatory skills present
- Education requirements met
- Sufficient experience
- **Advice**: Apply confidently!

#### ⚠️ Partially Eligible (Score 50-79%)
- Most mandatory skills present
- 1-2 critical gaps
- Slight experience shortfall
- **Advice**: Improve skills first, then apply

#### ❌ Not Eligible (Score < 50%)
- Multiple mandatory skills missing
- Education gap
- Significant experience shortfall
- **Advice**: Don't apply yet, focus on learning

### 12.4 Recommendation System

**How It Works:**

1. Analyze ALL active jobs against user's CV
2. Calculate match score for each
3. Rank by score (highest first)
4. Show top matches with:
   - Match percentage
   - Eligibility status
   - Key matched skills
   - Critical gaps

**Example Output:**

```
Top Recommendations:

1. Senior React Developer - TechCorp
   Match: 87% | Status: Eligible
   ✅ JavaScript, React, Node.js
   💡 Consider learning: TypeScript

2. Full Stack Engineer - StartupXYZ
   Match: 72% | Status: Partially Eligible
   ✅ JavaScript, React
   ❌ Critical gap: Node.js, MongoDB

3. Frontend Developer - WebAgency
   Match: 65% | Status: Partially Eligible
   ✅ React
   ❌ Critical gap: Vue.js, Angular
```

### 12.5 Learning Path Generation

For each missing skill, the system provides:

1. **Priority Level**: Critical, High, Medium, Low
2. **Estimated Learning Time**: 2 weeks, 1 month, etc.
3. **Learning Resources**: Courses, tutorials, documentation
4. **Expected Benefit**: How it improves job prospects
5. **Order**: Start with critical skills first

**Example Learning Path:**

```
Your Personalized Learning Path:

STEP 1: Node.js (Critical) - 3 weeks
📚 Resources:
- Node.js Documentation: https://nodejs.org/docs
- Udemy Course: Node.js Complete Bootcamp
- FreeCodeCamp: Backend Development

💡 Benefit: Qualifies you for 15 more jobs
⏰ Time Investment: 2-3 hours/day for 3 weeks

STEP 2: MongoDB (High Priority) - 2 weeks
📚 Resources:
- MongoDB University (Free)
- YouTube: MongoDB Crash Course
- Practice: MongoDB Atlas

💡 Benefit: Qualifies you for 10 more jobs
⏰ Time Investment: 1-2 hours/day for 2 weeks

STEP 3: TypeScript (Medium Priority) - 2 weeks
📚 Resources:
- Official TypeScript Docs
- TypeScript Deep Dive (Free Book)
- Exercism: TypeScript Track

💡 Benefit: Makes you competitive for senior roles
⏰ Time Investment: 1 hour/day for 2 weeks

After completing all steps:
✅ Match score improves from 65% → 92%
✅ Eligible for 30+ additional jobs
✅ Expected timeline: 7-8 weeks
```

### 12.6 Application Management

**Job Seeker View:**
- Submit application with cover letter
- Track application status:
  - Pending (waiting for review)
  - Reviewed (employer saw it)
  - Shortlisted (selected for interview)
  - Rejected (not selected)
  - Accepted (job offered)
- View application history
- Withdraw application

**Employer View:**
- See all applicants for each job
- Filter by eligibility status
- View applicant CV and match score
- Update application status
- Contact applicants

### 12.7 Admin Dashboard

**Capabilities:**
- View all users
- View all jobs
- View all applications
- Moderate content
- Generate reports:
  - Total users, jobs, applications
  - Average match scores
  - Most in-demand skills
  - Popular job categories
- Delete inappropriate content

---

## 13. Future Enhancements

### Possible Improvements:

1. **Resume Builder**: Create CV online instead of uploading
2. **Interview Preparation**: AI-generated interview questions based on job
3. **Salary Insights**: Average salary data for roles
4. **Company Reviews**: Ratings and reviews from past employees
5. **Video Interviews**: Integrated video call for remote interviews
6. **Skill Tests**: Online assessments to verify skills
7. **Notifications**: Email/SMS alerts for application updates
8. **Mobile App**: React Native app for iOS and Android
9. **Advanced AI**: Use GPT-4 for personalized career coaching
10. **Analytics Dashboard**: Detailed insights and charts

---

## 14. Project Summary

### What This Project Does:

This AI-powered job portal helps job seekers understand their readiness for jobs BEFORE applying. Instead of blindly sending applications and getting rejections, users get:

- **Honest Assessment**: Are you actually qualified?
- **Skill Gap Analysis**: What exactly are you missing?
- **Learning Roadmap**: How to improve and become qualified
- **Smart Recommendations**: Which jobs match your profile?

### Technology Used:

**Backend:**
- Node.js + Express (REST API)
- MongoDB + Mongoose (Database)
- JWT (Authentication)
- Multer (File Uploads)
- pdf-parse & mammoth (CV Parsing)
- Custom AI Algorithm (Job Matching)

**Frontend:**
- React 19 (UI Library)
- React Router (Navigation)
- Tailwind CSS (Styling)
- Axios (API Calls)
- Vite (Build Tool)

**AI/ML:**
- Rule-based skill matching algorithm
- Weighted scoring system
- Gap analysis engine
- Optional: OpenAI GPT-4 integration

### Key Features:

1. CV Upload & Auto-Parsing
2. Intelligent Job Matching (percentage-based)
3. Honest Eligibility Assessment
4. Comprehensive Gap Analysis
5. AI-Powered Recommendations
6. Personalized Learning Paths
7. Smart Job Recommendations
8. Application Tracking
9. Employer Dashboard
10. Admin Panel

### Target Audience:

- **Job Seekers**: Get career guidance and job matches
- **Employers**: Find qualified candidates efficiently
- **Administrators**: Manage platform

### Project Value:

This project demonstrates:
- ✅ Full-stack web development (MERN stack)
- ✅ RESTful API design
- ✅ Database modeling
- ✅ Authentication & authorization
- ✅ File upload & parsing
- ✅ AI/ML algorithm implementation
- ✅ Complex business logic
- ✅ User experience design
- ✅ Production deployment

Perfect for a Final Year Project (FYP) showcasing advanced web development and AI integration skills!

---

## 15. Conclusion

This documentation provides a complete guide to understanding, building, and deploying the AI-powered job portal. The project combines modern web technologies with intelligent algorithms to solve a real-world problem: helping job seekers make informed career decisions.

### Key Takeaways:

1. **Backend** uses Node.js + Express + MongoDB for robust API
2. **Frontend** uses React + Tailwind for modern UI
3. **AI** uses custom algorithms for job matching and recommendations
4. **Database** has 5 main models: User, CV, Job, Analysis, Application
5. **Deployment** can be done on cloud platforms or VPS

### Learning Outcomes:

By building this project, you've learned:
- Full-stack web development
- RESTful API design
- Database modeling and relationships
- Authentication security (JWT)
- File handling and parsing
- AI algorithm implementation
- Frontend state management
- Production deployment

### Contact & Support:

For questions or issues:
1. Check this documentation first
2. Review code comments
3. Search for error messages online
4. Ask in developer communities

---

**Good luck with your Final Year Project presentation! 🎓🚀**

---

*Last Updated: February 18, 2026*
*Version: 1.0*
*Author: Your Name*
*Project: AI Career Advisor - Job Portal*
