# 🗺️ Frontend Routing Guide

## ✅ Routing Status: Fully Configured

Your frontend routing is **properly set up and working**! All routes are configured with React Router DOM v7.

---

## 📍 Available Routes

### 🌐 Public Routes (Accessible to Everyone)

#### 1. Home Page
- **URL**: `http://localhost:5173/`
- **Route**: `/`
- **Component**: `Home.jsx`
- **Purpose**: Landing page with features overview
- **Access**: Public

#### 2. Login Page
- **URL**: `http://localhost:5173/login`
- **Route**: `/login`
- **Component**: `Login.jsx`
- **Purpose**: User authentication
- **Access**: Public (redirects to dashboard if already logged in)

#### 3. Register Page
- **URL**: `http://localhost:5173/register`
- **Route**: `/register`
- **Component**: `Register.jsx`
- **Purpose**: New user registration
- **Access**: Public

#### 4. Browse Jobs
- **URL**: `http://localhost:5173/jobs`
- **Route**: `/jobs`
- **Component**: `Jobs.jsx`
- **Purpose**: View all available jobs with filters
- **Access**: Public

#### 5. Job Details
- **URL**: `http://localhost:5173/jobs/:id`
- **Route**: `/jobs/:id`
- **Component**: `JobDetail.jsx`
- **Purpose**: View detailed information about a specific job
- **Access**: Public
- **Example**: `http://localhost:5173/jobs/65a1234567890abcdef12345`

---

### 🔒 Protected Routes (Login Required)

#### 1. Dashboard
- **URL**: `http://localhost:5173/dashboard`
- **Route**: `/dashboard`
- **Component**: `Dashboard.jsx`
- **Purpose**: User's personal dashboard with overview
- **Access**: Protected (requires authentication)
- **Redirect**: Redirects to `/login` if not authenticated

#### 2. CV Upload
- **URL**: `http://localhost:5173/upload-cv`
- **Route**: `/upload-cv`
- **Component**: `CVUpload.jsx`
- **Purpose**: Upload and parse CV/Resume
- **Access**: Protected (requires authentication)
- **Redirect**: Redirects to `/login` if not authenticated

#### 3. AI Recommendations
- **URL**: `http://localhost:5173/recommendations`
- **Route**: `/recommendations`
- **Component**: `Recommendations.jsx`
- **Purpose**: View AI-powered job recommendations and skill gap analysis
- **Access**: Protected (requires authentication)
- **Redirect**: Redirects to `/login` if not authenticated

---

## 🧭 Navigation Flow

### For Guest Users (Not Logged In):
```
Home (/) → Browse Jobs (/jobs) → Job Detail (/jobs/:id)
  ↓
Login (/login) or Register (/register)
  ↓
After Login: Redirected to Dashboard (/dashboard)
```

### For Authenticated Users:
```
Dashboard (/dashboard)
  ↓
Upload CV (/upload-cv) → Browse Jobs (/jobs)
  ↓
Job Detail (/jobs/:id) → AI Analysis
  ↓
View Recommendations (/recommendations)
```

---

## 🎨 Navbar Navigation

The navbar dynamically changes based on authentication status:

### Guest User Navigation:
- Home
- Browse Jobs
- Login
- Register

### Authenticated User Navigation:
- Home
- Browse Jobs
- Dashboard
- AI Guidance (Recommendations)
- Profile Avatar
- Logout Button

---

## 🔐 Route Protection

### How Protected Routes Work:

1. **User tries to access protected route** (e.g., `/dashboard`)
2. **ProtectedRoute component checks authentication**
   - If loading: Shows spinner
   - If not authenticated: Redirects to `/login`
   - If authenticated: Shows the requested page

### Example Flow:
```
User visits /dashboard
  ↓
ProtectedRoute checks: isAuthenticated?
  ↓
No → Navigate to /login
Yes → Show Dashboard
```

---

## 🚀 Testing Routes

### Manual Testing:

1. **Test Public Routes** (no login required):
   ```
   http://localhost:5173/
   http://localhost:5173/jobs
   http://localhost:5173/login
   http://localhost:5173/register
   ```

2. **Test Protected Routes** (requires login):
   ```
   Step 1: Login at http://localhost:5173/login
   Credentials: admin@jobportal.com / admin123
   
   Step 2: Access protected routes:
   http://localhost:5173/dashboard
   http://localhost:5173/upload-cv
   http://localhost:5173/recommendations
   ```

3. **Test Route Protection**:
   ```
   Step 1: Logout if logged in
   Step 2: Try to access /dashboard
   Result: Should redirect to /login
   ```

---

## 📁 Routing Architecture

### File Structure:
```
src/
├── App.jsx                    # Main routing configuration
├── main.jsx                   # App entry point
├── components/
│   ├── Navbar.jsx            # Navigation with routing links
│   └── ProtectedRoute.jsx    # Route protection wrapper
├── context/
│   └── AuthContext.jsx       # Authentication state management
└── pages/
    ├── Home.jsx              # / route
    ├── Login.jsx             # /login route
    ├── Register.jsx          # /register route
    ├── Jobs.jsx              # /jobs route
    ├── JobDetail.jsx         # /jobs/:id route
    ├── Dashboard.jsx         # /dashboard route (protected)
    ├── CVUpload.jsx          # /upload-cv route (protected)
    └── Recommendations.jsx   # /recommendations route (protected)
```

---

## 🛠️ Routing Configuration

### App.jsx Structure:
```jsx
<Router>
  <AuthProvider>
    <Navbar />
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetail />} />

      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />
      <Route path="/upload-cv" element={
        <ProtectedRoute><CVUpload /></ProtectedRoute>
      } />
      <Route path="/recommendations" element={
        <ProtectedRoute><Recommendations /></ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </AuthProvider>
</Router>
```

---

## 🎯 Navigation Methods

### 1. Using Link Component:
```jsx
import { Link } from 'react-router-dom';

<Link to="/jobs">Browse Jobs</Link>
```

### 2. Using useNavigate Hook:
```jsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/dashboard');
```

### 3. Programmatic Navigation:
```jsx
// After login
navigate('/dashboard');

// After logout
navigate('/login');

// Go back
navigate(-1);
```

---

## 🔧 Dependencies

### Installed Packages:
- **react-router-dom**: `v7.13.0` ✅
- **react**: `v19.2.0` ✅
- **react-dom**: `v19.2.0` ✅

### Key Imports:
```jsx
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
```

---

## 🐛 Troubleshooting

### Issue: Page not found (404)
**Solution**: Check that the route is defined in `App.jsx`

### Issue: Protected route accessible without login
**Solution**: Verify `ProtectedRoute` wrapper is applied

### Issue: Routing not working after refresh
**Solution**: This is a Vite configuration issue. Check `vite.config.js`:
```js
export default {
  // Add this if needed
  server: {
    historyApiFallback: true
  }
}
```

### Issue: Cannot access route by typing in address bar
**Solution**: Make sure the dev server is running: `npm run dev`

---

## ✅ Quick Test Checklist

- [ ] ✓ Home page loads at `/`
- [ ] ✓ Can navigate to `/jobs`
- [ ] ✓ Can view job details at `/jobs/:id`
- [ ] ✓ Login page accessible at `/login`
- [ ] ✓ Register page accessible at `/register`
- [ ] ✓ Protected routes redirect to login when not authenticated
- [ ] ✓ Can access dashboard after login
- [ ] ✓ Can upload CV at `/upload-cv`
- [ ] ✓ Can view recommendations at `/recommendations`
- [ ] ✓ Navbar shows correct links based on auth status
- [ ] ✓ Logout redirects to login page

---

## 🎉 Summary

Your frontend routing is **fully configured and ready to use**!

- ✅ 8 routes properly configured
- ✅ Route protection implemented
- ✅ Dynamic navigation based on auth
- ✅ Fallback route for invalid URLs
- ✅ All page components exist

**Start testing**: http://localhost:5173

**Login credentials**:
- Admin: `admin@jobportal.com` / `admin123`
- Employer: `employer@jobportal.com` / `employer123`
