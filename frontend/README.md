# AI-Based Job Portal - Frontend

## 🚀 Features

### User Registration & CV Upload
- Users can create accounts and upload their CVs (PDF, DOC, DOCX formats)
- AI-powered CV parsing to extract skills, qualifications, and experience

### Job Matching with AI
- Browse available jobs with advanced filtering
- AI compares user CV with job requirements
- Shows match percentage for each job

### Gap Analysis & Recommendations
- AI identifies missing skills and qualifications
- Provides personalized learning recommendations
- Suggests certifications and courses to improve employability

### Dashboard
- View profile strength score
- Track matched jobs and applications
- Monitor skill progress
- Quick access to AI recommendations

### Eligibility Tracking
- Real-time updates on job readiness
- Progress tracking for skill acquisition
- Notifications when eligible for new jobs

## 🛠️ Tech Stack

- **React 19** - UI Framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - API Communication
- **Vite** - Build Tool

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔧 Configuration

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## 📂 Project Structure

```
src/
├── components/       # Reusable components
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Jobs.jsx
│   ├── JobDetail.jsx
│   ├── CVUpload.jsx
│   └── Recommendations.jsx
├── context/         # React Context (Auth)
│   └── AuthContext.jsx
├── services/        # API services
│   └── api.js
├── App.jsx          # Main app component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## 🔌 Backend Integration

The frontend expects the following API endpoints from your backend:

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### CV Management
- `POST /api/cv/upload` - Upload CV
- `GET /api/cv/current` - Get current CV
- `POST /api/cv/:id/parse` - Parse CV with AI

### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs/:id/apply` - Apply for job

### AI Analysis
- `POST /api/ai/analyze/:jobId` - Analyze CV vs job match
- `GET /api/ai/gap-analysis/:jobId` - Get gap analysis
- `GET /api/ai/recommendations` - Get personalized recommendations
- `POST /api/ai/progress/:skillId` - Update skill progress

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/matched-jobs` - Get matched jobs
- `GET /api/dashboard/progress` - Get skill progress

## 🎨 Features Overview

1. **Smart CV Analysis** - AI extracts skills, experience, and qualifications
2. **Intelligent Job Matching** - Shows compatibility percentage with each job
3. **Gap Identification** - Highlights missing skills and certifications
4. **Personalized Recommendations** - AI suggests courses and learning paths
5. **Progress Tracking** - Monitor skill development over time
6. **Real-time Eligibility** - Know when you're ready to apply

## 📱 Pages

- **Home** - Landing page with features overview
- **Login/Register** - Authentication pages
- **Dashboard** - User overview with stats and matched jobs
- **Browse Jobs** - Job listing with filters
- **Job Details** - Detailed job view with AI analysis
- **CV Upload** - Upload and manage CV
- **AI Recommendations** - Personalized career guidance

## 🔐 Authentication

Uses JWT tokens stored in localStorage. Protected routes automatically redirect to login if user is not authenticated.

## 🎯 Next Steps

1. Build the backend API according to the endpoints listed above
2. Implement AI/ML models for CV parsing and job matching
3. Set up database (MongoDB recommended)
4. Deploy frontend and backend
5. Connect to production API

## 👨‍💻 Development

```bash
# Start dev server
npm run dev

# The app will be available at http://localhost:5173
```

## 📝 Notes

- Backend API URL is configured via `.env` file
- Default development URL is `http://localhost:5000/api`
- All API calls include JWT token in Authorization header
- File uploads support PDF, DOC, and DOCX formats (max 10MB)

---

Built with ❤️ using React + Vite + Tailwind CSS
