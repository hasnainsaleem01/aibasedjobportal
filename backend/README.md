# AI Career Advisor - Backend

An intelligent career advisory system that analyzes CVs against job requirements and provides honest, actionable guidance.

## 🎯 Features

- **CV Upload & Parsing**: Automatic extraction of skills, education, experience from PDF/DOCX files
- **Job Matching Analysis**: AI-powered comparison of CV with job requirements
- **Gap Analysis**: Identifies missing skills, qualifications, and experience gaps
- **Eligibility Assessment**: Honest evaluation of job application readiness
- **Smart Recommendations**: Personalized learning paths and improvement suggestions
- **Job Recommendations**: Finds best-fit jobs based on user profile

## 🏗️ Tech Stack

- **Node.js** & **Express.js** - Server framework
- **MongoDB** & **Mongoose** - Database
- **JWT** - Authentication
- **Multer** - File uploads
- **pdf-parse** & **mammoth** - CV parsing
- **OpenAI API** (optional) - Advanced AI suggestions

## 📁 Project Structure

```
backend/
├── models/              # Database models
│   ├── User.js
│   ├── CV.js
│   ├── Job.js
│   └── Analysis.js
├── controllers/         # Request handlers
│   ├── authController.js
│   ├── cvController.js
│   ├── jobController.js
│   └── aiController.js
├── services/           # Business logic
│   ├── aiCareerAdvisor.js
│   └── cvParser.js
├── routes/             # API routes
│   ├── auth.js
│   ├── cv.js
│   ├── jobs.js
│   └── ai.js
├── middleware/         # Custom middleware
│   ├── auth.js
│   ├── upload.js
│   └── errorHandler.js
├── uploads/           # Uploaded files
└── server.js          # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- OpenAI API key (optional, for advanced AI features)

### Installation

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Configure environment**:
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_secret_key
OPENAI_API_KEY=your_openai_key (optional)
CORS_ORIGIN=http://localhost:5173
```

3. **Start MongoDB**:
```bash
# If using local MongoDB
mongod
```

4. **Start the server**:
```bash
# Development
npm run dev

# Production
npm start
```

Server will run at `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/logout` - Logout

### CV Management
- `POST /api/cv/upload` - Upload CV (PDF/DOCX)
- `GET /api/cv/current` - Get current CV
- `PUT /api/cv/:cvId` - Update CV data
- `DELETE /api/cv/:cvId` - Delete CV

### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create job (employer/admin)
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### AI Career Advisor
- `POST /api/ai/analyze/:jobId` - Analyze job match
- `GET /api/ai/gap-analysis/:jobId` - Get gap analysis
- `GET /api/ai/recommendations` - Get job recommendations
- `GET /api/ai/history` - Get analysis history
- `GET /api/ai/analysis/:analysisId` - Get analysis details

## 🤖 AI Career Advisor Logic

### 1. **CV Parsing**
- Extracts technical skills, soft skills, education, certifications
- Calculates years of experience
- Identifies projects and achievements

### 2. **Job Matching**
- Compares CV with job requirements
- Identifies matched and missing skills
- Calculates match score (0-100%)

### 3. **Gap Analysis**
- **Mandatory Skills**: Critical requirements that must be met
- **Preferred Skills**: Nice-to-have skills that improve chances
- **Education Gap**: Missing degrees or certifications
- **Experience Gap**: Years of experience shortfall

### 4. **Eligibility Decision**
- **Eligible**: All critical requirements met (70%+ match)
- **Partially Eligible**: Some requirements met (50-70% match)
- **Not Eligible**: Major gaps in critical requirements (<50% match)

### 5. **Recommendations**
- Prioritizes critical missing skills
- Suggests learning resources
- Creates structured learning path
- Estimates time and benefit

### Output Format
```json
{
  "eligibility_status": "Eligible | Partially Eligible | Not Eligible",
  "overallMatchScore": 75,
  "matchedSkills": [...],
  "missingSkills": [...],
  "missingQualifications": [...],
  "experienceGap": {...},
  "aiSuggestions": [...],
  "finalAdvice": "Clear guidance",
  "learningPath": [...]
}
```

## 🔐 Authentication

Uses JWT tokens:
```javascript
// Include in request headers:
Authorization: Bearer <token>
```

## 🎨 Response Format

Success:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...}
}
```

Error:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error"
}
```

## 🧪 Testing API

Use the provided Postman collection or test with curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Upload CV
curl -X POST http://localhost:5000/api/cv/upload \
  -H "Authorization: Bearer <token>" \
  -F "cv=@/path/to/resume.pdf"

# Analyze job match
curl -X POST http://localhost:5000/api/ai/analyze/JOB_ID \
  -H "Authorization: Bearer <token>"
```

## 🔧 Configuration Options

### OpenAI Integration (Optional)
If `OPENAI_API_KEY` is not provided, the system uses rule-based suggestions instead of AI-generated ones. Both work effectively!

### File Upload Limits
- Max file size: 5MB (configurable in `.env`)
- Supported formats: PDF, DOC, DOCX

## 📝 Database Models

### User
- Authentication & profile info
- Links to current CV

### CV
- Uploaded file details
- Parsed data (skills, education, experience)

### Job
- Job details & requirements
- Mandatory and preferred skills
- Experience requirements

### Analysis
- Match results
- Gap analysis
- AI suggestions
- Learning path

## 🛡️ Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- File type validation
- Input sanitization

## 🤝 Contributing

This is a career advisory system focused on honest guidance, not just motivation. The goal is to help users improve before applying, not to encourage blind applications.

## 📄 License

ISC

## 👨‍💻 Author

Built with ❤️ for honest career guidance
