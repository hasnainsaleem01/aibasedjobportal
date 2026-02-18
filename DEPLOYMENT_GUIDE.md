# 🚀 Deployment Guide - Heroku & Vercel

## Prerequisites

Install necessary tools:

```powershell
# Install Heroku CLI
winget install Heroku.HerokuCLI

# Install Vercel CLI (optional)
npm install -g vercel

# Install Git (if not installed)
winget install Git.Git
```

---

## Part 1: Backend Deployment on Heroku

### Step 1: Prepare Backend

Already done! ✅
- `Procfile` created
- `.gitignore` configured
- `package.json` has start script

### Step 2: Create Heroku App

```powershell
cd backend

# Login to Heroku
heroku login

# Create new app
heroku create aibasedjobportal-api

# Or use your preferred name:
# heroku create your-app-name-api
```

### Step 3: Add MongoDB Atlas (Free)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create free cluster (M0)
4. Click "Connect" > "Connect your application"
5. Copy connection string

### Step 4: Set Environment Variables

```powershell
# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI="your_mongodb_atlas_connection_string"
heroku config:set JWT_SECRET="your_super_secret_random_string_here_12345"
heroku config:set PORT=5000

# Example:
# heroku config:set MONGODB_URI="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/jobportal"
```

### Step 5: Initialize Git & Deploy

```powershell
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial backend deployment"

# Add Heroku remote
heroku git:remote -a aibasedjobportal-api

# Deploy to Heroku
git push heroku main
```

### Step 6: Verify Backend

```powershell
# Open your app
heroku open

# Or visit manually
# https://aibasedjobportal-api.herokuapp.com/health

# Check logs
heroku logs --tail
```

Your backend API URL will be:
```
https://aibasedjobportal-api.herokuapp.com
```

---

## Part 2: Frontend Deployment on Vercel

### Step 1: Update API URL in Frontend

Update frontend to use Heroku backend URL:

```powershell
cd ../frontend
```

Open `src/services/api.js` and update baseURL:

```javascript
const api = axios.create({
  baseURL: 'https://aibasedjobportal-api.herokuapp.com/api',
  // ...
});
```

### Step 2: Build Test (Optional)

```powershell
# Test build locally
npm run build
```

### Step 3: Deploy to Vercel (Using Web Interface - Easiest)

1. Go to https://vercel.com
2. Sign up/Login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Select `frontend` folder as root directory
6. Framework: **Vite**
7. Build Command: `npm run build`
8. Output Directory: `dist`
9. Click "Deploy"

### Step 4: Deploy to Vercel (Using CLI)

```powershell
# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? aibasedjobportal
# - Directory? ./
# - Override settings? No

# Deploy to production
vercel --prod
```

### Step 5: Set Environment Variables (If Needed)

In Vercel Dashboard:
1. Go to your project
2. Settings > Environment Variables
3. Add any needed variables

### Step 6: Update CORS in Backend

Add Vercel URL to CORS whitelist in backend:

```powershell
# On Heroku
heroku config:set CORS_ORIGIN="https://your-vercel-app.vercel.app"

# Or update server.js to allow your Vercel domain
```

---

## Part 3: Connect Frontend & Backend

### Update Backend CORS

In `backend/server.js`, update CORS:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-vercel-app.vercel.app', // Add your Vercel URL
    'https://aibasedjobportal.vercel.app'
  ],
  credentials: true,
}));
```

Push changes:

```powershell
cd backend
git add .
git commit -m "Update CORS for production"
git push heroku main
```

### Update Frontend API URL

In `frontend/src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: import.meta.env.PROD 
    ? 'https://aibasedjobportal-api.herokuapp.com/api'
    : 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});
```

Redeploy frontend:

```powershell
cd frontend
git add .
git commit -m "Update API URL for production"
git push origin main
# Vercel will auto-deploy
```

---

## Quick Commands Reference

### Heroku Commands

```powershell
# View logs
heroku logs --tail

# Restart app
heroku restart

# Check config
heroku config

# Open app
heroku open

# Run seed script
heroku run node seed.js
```

### Vercel Commands

```powershell
# View deployments
vercel ls

# View logs
vercel logs

# Open app
vercel open
```

---

## Troubleshooting

### Backend Issues:

**Error: Application Error**
```powershell
heroku logs --tail
# Check for errors and fix
```

**MongoDB Connection Failed**
- Check connection string in `heroku config`
- Verify IP whitelist in MongoDB Atlas (add 0.0.0.0/0 for Heroku)

**File Upload Issues**
- Heroku has ephemeral filesystem
- Consider using AWS S3 or Cloudinary for production

### Frontend Issues:

**API Calls Failing**
- Check CORS settings in backend
- Verify API URL in frontend
- Check browser console for errors

**Build Failed**
- Check Vercel build logs
- Ensure all dependencies in package.json
- Test build locally: `npm run build`

---

## Final URLs

After deployment, your URLs will be:

**Backend API:**
```
https://aibasedjobportal-api.herokuapp.com
```

**Frontend:**
```
https://aibasedjobportal.vercel.app
```

**Test Endpoints:**
- https://aibasedjobportal-api.herokuapp.com/health
- https://aibasedjobportal-api.herokuapp.com/api/jobs

---

## Post-Deployment Checklist

- [ ] Backend health check working
- [ ] Frontend loads correctly
- [ ] Login/Register working
- [ ] Job listings showing
- [ ] CV upload working
- [ ] AI analysis functioning
- [ ] All API calls successful

---

## Production Best Practices

1. **Environment Variables**
   - Never commit .env files
   - Use strong JWT secrets
   - Secure MongoDB credentials

2. **MongoDB Atlas**
   - Enable IP whitelist (0.0.0.0/0 for Heroku)
   - Set up automated backups
   - Monitor database usage

3. **File Uploads**
   - Consider using cloud storage (AWS S3, Cloudinary)
   - Heroku filesystem is temporary

4. **Monitoring**
   - Set up error tracking (Sentry)
   - Monitor Heroku logs
   - Check Vercel analytics

5. **Custom Domain (Optional)**
   - Add custom domain in Vercel
   - Update backend CORS
   - Set up SSL (automatic on Vercel/Heroku)

---

## Cost Information

### Heroku Free Tier (Eco Dynos)
- $5/month per dyno
- 1000 dyno hours/month
- Sleeps after 30 min inactivity

### Vercel Free Tier
- Hobby plan: FREE
- 100 GB bandwidth
- Unlimited deployments

### MongoDB Atlas Free Tier
- M0 cluster: FREE
- 512 MB storage
- Shared RAM

**Total Cost: $5/month** (Heroku only)
Or **$0/month** if using free alternatives

---

## Need Help?

**Heroku:**
- Dashboard: https://dashboard.heroku.com
- Docs: https://devcenter.heroku.com

**Vercel:**
- Dashboard: https://vercel.com/dashboard
- Docs: https://vercel.com/docs

**MongoDB Atlas:**
- Dashboard: https://cloud.mongodb.com
- Docs: https://docs.atlas.mongodb.com

---

**🎉 Your app is now live and accessible worldwide!**
