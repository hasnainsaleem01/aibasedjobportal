# 🚀 Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js (v18+) installed
- [ ] MongoDB installed and running
- [ ] npm or yarn installed

## Step-by-Step Setup

### 1. Start MongoDB
```powershell
# Open a new terminal and run:
mongod
```
Keep this terminal open!

### 2. Setup Backend
```powershell
# Open a new terminal
cd backend

# Install dependencies
npm install

# Seed database with sample jobs and users
node seed.js

# Start backend server
npm run dev
```
Backend should now be running at: http://localhost:5000

### 3. Setup Frontend
```powershell
# Open another new terminal
cd frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```
Frontend should now be running at: http://localhost:5173

### 4. Access the Application

Open your browser and go to: **http://localhost:5173**

## 🎮 Test the Application

### Test Accounts (Created by seed script)

**Employer Account:**
- Email: `employer@jobportal.com`
- Password: `employer123`
- Can post and manage jobs

**Admin Account:**
- Email: `admin@jobportal.com`  
- Password: `admin123`
- Full access to all features

**Job Seeker:**
- Create your own account through the Register page
- Then upload your CV to test AI analysis

## 🧪 Testing AI Career Advisor

### Option 1: Quick Test (Using Sample Data)

1. **Register a new user account**
   - Go to http://localhost:5173/register
   - Create an account as a job seeker

2. **Upload a CV**
   - Go to "Upload CV" page
   - Upload any PDF or DOCX resume
   - Wait for parsing to complete

3. **Browse Jobs**
   - Go to "Jobs" page
   - Click on any job to view details

4. **Analyze Job Match**
   - On job detail page, click "🤖 Analyze Job Match"
   - Wait for AI analysis to complete
   - View detailed gap analysis and recommendations

5. **View Recommendations**
   - Go to "Recommendations" page
   - See all jobs ranked by match score

### Option 2: Full Test (Manual CV Creation)

If you don't have a CV file, you can:
1. Upload any document
2. Manually update the parsed data in the database or
3. Create a simple CV file with these skills to match sample jobs:
   - JavaScript
   - React
   - Node.js
   - MongoDB
   - HTML/CSS

## 📊 What to Expect

### For a Junior Frontend Developer Job:
**If your CV has:**
- HTML, CSS, JavaScript ✅
- 0-1 years experience ✅

**You should see:**
- Match Score: ~70-80%
- Status: "Eligible" or "Partially Eligible"
- Few or no missing mandatory skills
- Suggestions for preferred skills (React, Git)

### For a Senior React Developer Job:
**If you're a beginner:**
- Match Score: ~20-40%
- Status: "Not Eligible"
- Several missing mandatory skills
- Clear guidance: "Build these skills first"
- Learning path with estimated timelines

## 🔧 Troubleshooting

### Backend Issues

**Problem:** MongoDB connection error
```
Solution: Make sure MongoDB is running (mongod command)
Check MONGODB_URI in backend/.env
```

**Problem:** Port 5000 already in use
```
Solution: Change PORT in backend/.env to 5001 or any free port
Update VITE_API_URL in frontend/.env accordingly
```

**Problem:** JWT errors
```
Solution: Make sure JWT_SECRET is set in backend/.env
Clear browser localStorage and login again
```

### Frontend Issues

**Problem:** API connection error
```
Solution: Verify backend is running at http://localhost:5000
Check VITE_API_URL in frontend/.env
Check browser console for CORS errors
```

**Problem:** White screen
```
Solution: Check browser console for errors
Make sure all dependencies are installed (npm install)
Clear browser cache
```

### CV Upload Issues

**Problem:** CV parsing failed
```
Solution: 
- Use PDF or DOCX format only
- File size must be under 5MB
- Try a different CV file
- Check backend console for parsing errors
```

**Problem:** Analysis shows "Upload CV first"
```
Solution:
- Make sure CV is uploaded successfully
- Wait for parsing to complete (isParsed: true)
- Check CV in database or via API
```

## 🎯 Testing Different Scenarios

### Scenario 1: Perfect Match
1. Create a CV with all skills matching "Junior Frontend Developer"
2. Analyze that job
3. Expected: 90%+ match, "Eligible" status

### Scenario 2: Partial Match
1. Create a CV with only 50% of required skills
2. Analyze "Full Stack Developer" job
3. Expected: 50-60% match, "Partially Eligible", learning path provided

### Scenario 3: Poor Match
1. Create a CV for a Python developer
2. Analyze "Senior React Developer" job
3. Expected: <40% match, "Not Eligible", strong warning not to apply

## 📱 UI Navigation

```
Home (/)
│
├── Login (/login)
├── Register (/register)
│
└── After Login:
    ├── Dashboard (/dashboard)
    ├── Jobs (/jobs)
    │   └── Job Detail (/jobs/:id) ⭐ AI Analysis Here
    ├── Upload CV (/upload-cv)
    └── Recommendations (/recommendations) ⭐ AI Recommendations
```

## 🚀 Next Steps

After testing:
1. Customize job requirements for your use case
2. Adjust AI analysis weights in `aiCareerAdvisor.js`
3. Add more sample jobs via seed script
4. Configure OpenAI API key for advanced suggestions
5. Deploy to production

## 🆘 Getting Help

If you encounter issues:
1. Check backend console for errors
2. Check frontend browser console
3. Verify MongoDB is running
4. Ensure all environment variables are set
5. Check README.md for detailed documentation

## 🎉 Success Indicators

✅ Backend running without errors
✅ Frontend displays correctly
✅ Can register and login
✅ Can upload CV
✅ CV gets parsed (check database)
✅ Can view jobs
✅ AI analysis completes successfully
✅ Recommendations page shows matched jobs

**You're all set! Happy testing! 🚀**
