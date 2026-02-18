# 🤖 AI Career Advisor - Job Portal

An intelligent job portal with AI-powered career advisory system that provides **honest guidance** before job applications. Unlike traditional job portals that encourage blind applications, this system analyzes your profile, identifies gaps, and guides you to improve **before** applying.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![AI Powered](https://img.shields.io/badge/AI-Powered-blue)
![License](https://img.shields.io/badge/License-ISC-yellow)

## 🎯 Core Philosophy

**Honesty Over Motivation** - This system doesn't just say "you can do it!" Instead, it:
- ✅ Tells you honestly if you're ready to apply
- ❌ Warns you when critical requirements are missing
- 📚 Guides you on what to learn before applying
- 🎯 Creates personalized learning paths
- 💡 Saves your time by preventing futile applications

## ✨ Key Features

### 1. **CV Upload & Parsing**
- Automatic extraction from PDF/DOCX files
- Identifies skills, education, experience, certifications
- Calculates total years of experience

### 2. **Intelligent Job Matching**
- AI-powered CV vs Job comparison
- Match score calculation (0-100%)
- Skill gap identification
- Experience gap analysis

### 3. **Honest Eligibility Assessment**
- **Eligible**: All requirements met → Apply confidently
- **Partially Eligible**: Some gaps → Improve first
- **Not Eligible**: Major gaps → Don't waste time, learn first

### 4. **Gap Analysis**
- Matched skills (what you have ✅)
- Missing mandatory skills (critical ⚠️)
- Missing preferred skills (nice to have 💡)
- Education & certification gaps
- Experience shortfalls

### 5. **AI-Powered Recommendations**
- Prioritized skill improvement suggestions
- Estimated learning time for each skill
- Curated learning resources
- Step-by-step learning path
- Expected benefit after completion

### 6. **Smart Job Recommendations**
- Finds jobs matching your profile
- Shows match percentages
- Pre-filters unsuitable jobs
- Ranks by compatibility

## 🏗️ Tech Stack

### Backend
- **Node.js** + **Express.js** - Server framework
- **MongoDB** + **Mongoose** - Database
- **JWT** - Authentication
- **Multer** - File uploads
- **pdf-parse** - PDF parsing
- **mammoth** - DOCX parsing
- **OpenAI API** (optional) - Advanced AI suggestions

### Frontend
- **React 18** - UI framework
- **React Router** - Navigation
- **Axios** - API calls
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## 📁 Project Structure

```
jobportalAibased/
├── backend/
│   ├── models/              # Database schemas
│   │   ├── User.js
│   │   ├── CV.js
│   │   ├── Job.js
│   │   └── Analysis.js
│   ├── controllers/         # Request handlers
│   │   ├── authController.js
│   │   ├── cvController.js
│   │   ├── jobController.js
│   │   └── aiController.js
│   ├── services/           # Business logic
│   │   ├── aiCareerAdvisor.js  # Core AI analysis
│   │   └── cvParser.js         # CV parsing
│   ├── routes/             # API endpoints
│   │   ├── auth.js
│   │   ├── cv.js
│   │   ├── jobs.js
│   │   └── ai.js
│   ├── middleware/         # Middleware functions
│   │   ├── auth.js
│   │   ├── upload.js
│   │   └── errorHandler.js
│   ├── uploads/           # Uploaded CVs
│   ├── .env               # Environment variables
│   ├── server.js          # Entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/     # Reusable components
    │   │   ├── Navbar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/       # React Context
    │   │   └── AuthContext.jsx
    │   ├── pages/         # Page components
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Jobs.jsx
    │   │   ├── JobDetail.jsx           # ⭐ AI Analysis UI
    │   │   ├── CVUpload.jsx
    │   │   └── Recommendations.jsx     # ⭐ AI Recommendations
    │   ├── services/      # API integration
    │   │   └── api.js
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (local or Atlas)
- **npm** or **yarn**
- **OpenAI API Key** (optional, for enhanced AI features)

### Installation

#### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd jobportalAibased
```

#### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_super_secret_jwt_key_change_this
OPENAI_API_KEY=your_openai_key (optional)
MAX_FILE_SIZE=5242880
UPLOAD_DIR=uploads/
CORS_ORIGIN=http://localhost:5173
```

Start MongoDB:
```bash
# If using local MongoDB
mongod
```

Start backend server:
```bash
npm run dev
# Or for production:
npm start
```

Backend will run at: `http://localhost:5000`

#### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

Create `.env` file (if needed):
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

Frontend will run at: `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to: `http://localhost:5173`

## 📖 How to Use

### For Job Seekers

1. **Register/Login**
   - Create an account or login
   
2. **Upload Your CV**
   - Go to "Upload CV" page
   - Upload PDF or DOCX file
   - System automatically parses your skills, education, experience

3. **Browse Jobs**
   - Explore available positions
   - Click on any job to view details

4. **Analyze Job Match** 🤖
   - On job detail page, click "Analyze Job Match"
   - AI analyzes your CV against job requirements
   - Get detailed gap analysis

5. **Review Analysis Results**
   - **Match Score**: Overall compatibility (0-100%)
   - **Eligibility Status**: Eligible / Partially / Not Eligible
   - **Matched Skills**: Skills you have ✅
   - **Missing Skills**: Skills to learn ❌
   - **Experience Gap**: Years needed
   - **AI Suggestions**: Prioritized improvements 💡
   - **Learning Path**: Step-by-step guide 🎯

6. **Follow the Guidance**
   - If **Eligible** → Apply confidently!
   - If **Partially Eligible** → Build missing skills (1-3 months)
   - If **Not Eligible** → Focus on critical gaps first

7. **Get Recommendations**
   - Visit "Recommendations" page
   - See jobs ranked by match score
   - Focus on high-match opportunities

### For Employers

1. **Register as Employer**
   - Create account with "employer" role

2. **Post Jobs**
   - Add job title, description, requirements
   - Specify mandatory and preferred skills
   - Set experience and education requirements

3. **Manage Applications**
   - View applicants
   - See their match scores (future feature)

## 🤖 AI Analysis Output Example

```json
{
  "eligibility_status": "Partially Eligible",
  "overallMatchScore": 65,
  "matchedSkills": [
    { "name": "JavaScript", "importance": "Mandatory" },
    { "name": "React", "importance": "Mandatory" },
    { "name": "Node.js", "importance": "Preferred" }
  ],
  "missingSkills": [
    { "name": "TypeScript", "importance": "Mandatory", "priority": "Critical" },
    { "name": "MongoDB", "importance": "Mandatory", "priority": "High" }
  ],
  "experienceGap": {
    "hasGap": true,
    "requiredYears": 3,
    "currentYears": 2,
    "explanation": "You need 1 more year of experience..."
  },
  "aiSuggestions": [
    {
      "category": "Skill",
      "recommendation": "Learn TypeScript - Critical for this role",
      "priority": "Critical",
      "estimatedTimeToComplete": "1-2 months",
      "estimatedBenefit": "Essential for job eligibility"
    }
  ],
  "finalAdvice": "You have a 65% match. You're missing 2 critical skills...",
  "learningPath": [
    {
      "step": 1,
      "action": "Learn TypeScript",
      "resources": ["TypeScript Docs", "Udemy Course"],
      "estimatedDuration": "1-2 months"
    }
  ]
}
```

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login
GET    /api/auth/profile       - Get user profile
POST   /api/auth/logout        - Logout
```

### CV Management
```
POST   /api/cv/upload          - Upload CV (multipart/form-data)
GET    /api/cv/current         - Get current user's CV
PUT    /api/cv/:cvId           - Update CV data
DELETE /api/cv/:cvId           - Delete CV
```

### Jobs
```
GET    /api/jobs               - Get all jobs (with filters)
GET    /api/jobs/:id           - Get job by ID
POST   /api/jobs               - Create job (employer/admin)
PUT    /api/jobs/:id           - Update job
DELETE /api/jobs/:id           - Delete job
```

### AI Career Advisor ⭐
```
POST   /api/ai/analyze/:jobId           - Analyze job match
GET    /api/ai/gap-analysis/:jobId      - Get gap analysis
GET    /api/ai/recommendations          - Get job recommendations
GET    /api/ai/history                  - Get analysis history
GET    /api/ai/analysis/:analysisId     - Get specific analysis
```

## 🧪 Testing

### Test Backend API

1. **Health Check**
```bash
curl http://localhost:5000/health
```

2. **Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

3. **Upload CV**
```bash
curl -X POST http://localhost:5000/api/cv/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "cv=@/path/to/resume.pdf"
```

4. **Analyze Job**
```bash
curl -X POST http://localhost:5000/api/ai/analyze/JOB_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🎨 Key UI Components

### JobDetail Page
- Comprehensive job information display
- AI analysis trigger button
- Real-time match score visualization
- Color-coded eligibility status
- Detailed gap breakdown
- Interactive skill tags
- Learning path display

### Recommendations Page
- Ranked job recommendations
- Match score for each job
- Quick eligibility preview
- Filter by match percentage

### CV Upload Page
- Drag-and-drop file upload
- PDF/DOCX support
- Automatic parsing indicator
- Manual data editing option

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes
- Role-based access control (User, Employer, Admin)
- File type validation
- File size limits
- Input sanitization
- CORS protection

## ⚙️ Configuration

### Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_secret_key_here
OPENAI_API_KEY=sk-... (optional)
MAX_FILE_SIZE=5242880
CORS_ORIGIN=http://localhost:5173
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
```

### OpenAI Integration (Optional)

If `OPENAI_API_KEY` is not provided, the system uses **rule-based suggestions** instead of AI-generated ones. Both work effectively!

## 📊 Database Schema

### User
```javascript
{
  name, email, password, role,
  currentCV: ObjectId(CV),
  profile: { phone, location, linkedIn, portfolio }
}
```

### CV
```javascript
{
  user: ObjectId(User),
  fileName, filePath, fileSize,
  parsedData: {
    technicalSkills, softSkills, education,
    certifications, experience, projects,
    totalYearsOfExperience, languages, contact, summary
  },
  isParsed: Boolean
}
```

### Job
```javascript
{
  title, company, location, jobType, workMode, description,
  requirements: {
    mandatorySkills, preferredSkills, softSkills,
    education, certifications, minExperience, maxExperience
  },
  salary: { min, max, currency, period },
  benefits, postedBy, applicationDeadline, status
}
```

### Analysis
```javascript
{
  user, job, cv,
  eligibilityStatus, overallMatchScore,
  matchedSkills, missingSkills, missingQualifications,
  experienceGap, aiSuggestions, finalAdvice, learningPath
}
```

## 🤝 Contributing

This project focuses on honest career guidance. Contributions that align with this philosophy are welcome!

### Guidelines
- Maintain the honesty-first approach
- Don't encourage blind applications
- Focus on skill development guidance
- Improve AI analysis accuracy
- Enhance user experience

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running: `mongod`
   - Check MONGODB_URI in `.env`

2. **CV Parsing Failed**
   - Verify file is PDF or DOCX
   - Check file size (max 5MB)
   - Ensure file is not corrupted

3. **AI Analysis Error**
   - Ensure CV is uploaded and parsed
   - Check if job exists
   - Verify authentication token

4. **Port Already in Use**
   - Change PORT in backend `.env`
   - Update VITE_API_URL in frontend

## 📝 Future Enhancements

- [ ] Email notifications for analysis completion
- [ ] Job alerts based on profile updates
- [ ] Progress tracking dashboard
- [ ] Skill endorsements from peers
- [ ] Interview preparation guidance
- [ ] Salary negotiation tips
- [ ] Application status tracking
- [ ] Employer analytics dashboard

## 📄 License

ISC License

## 👨‍💻 Author

Built with ❤️ for honest career guidance

---

## 💡 Why This Approach?

Traditional job portals encourage applying to every job, wasting everyone's time. This system:

1. **Saves Candidate's Time**: Don't apply if you're not ready
2. **Saves Employer's Time**: Fewer unqualified applications
3. **Improves Success Rate**: Apply only when truly qualified
4. **Encourages Learning**: Clear path to qualification
5. **Builds Confidence**: Know your readiness level

**Remember**: It's better to spend 2 months learning and then get the job, than to spend 2 months applying and getting rejected! 🎯

---

## 🙏 Acknowledgments

- OpenAI for AI capabilities
- MERN Stack community
- All open-source contributors

---

**Happy Job Hunting! 🚀 But remember - prepare first, apply later!**
