# API Routes Reference

## Base URL
```
http://localhost:5000/api
```

## 🔐 Authentication Routes (`/api/auth`)

### Register
- **POST** `/api/auth/register`
- Body: `{ name, email, password, role }`
- Returns: `{ success, message, data: { token, user } }`

### Login
- **POST** `/api/auth/login`
- Body: `{ email, password }`
- Returns: `{ success, message, data: { token, user } }`

### Get Profile
- **GET** `/api/auth/profile`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, data: { user } }`

### Logout
- **POST** `/api/auth/logout`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, message }`

---

## 💼 Job Routes (`/api/jobs`)

### Get All Jobs
- **GET** `/api/jobs`
- Query params: `search, location, jobType, workMode, minSalary, status, page, limit`
- Returns: `{ success, data: { jobs, pagination } }`

### Get Single Job
- **GET** `/api/jobs/:id`
- Returns: `{ success, data: { job } }`

### Create Job (Protected - Employer/Admin only)
- **POST** `/api/jobs`
- Headers: `Authorization: Bearer <token>`
- Body: `{ title, company, location, jobType, workMode, description, requirements, salary, benefits }`
- Returns: `{ success, data: { job } }`

### Update Job (Protected - Employer/Admin only)
- **PUT** `/api/jobs/:id`
- Headers: `Authorization: Bearer <token>`
- Body: Job fields to update
- Returns: `{ success, data: { job } }`

### Delete Job (Protected - Employer/Admin only)
- **DELETE** `/api/jobs/:id`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, message }`

---

## 📄 CV Routes (`/api/cv`)

### Upload CV
- **POST** `/api/cv/upload`
- Headers: `Authorization: Bearer <token>`, `Content-Type: multipart/form-data`
- Body: FormData with `cv` file
- Returns: `{ success, data: { cv } }`

### Get Current CV
- **GET** `/api/cv/current`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, data: { cv } }`

### Parse CV
- **POST** `/api/cv/:id/parse`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, data: { parsedData } }`

---

## 🤖 AI Routes (`/api/ai`)

### Analyze Job Match
- **POST** `/api/ai/analyze/:jobId`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, data: { analysis } }`

### Get Gap Analysis
- **GET** `/api/ai/gap-analysis/:jobId`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, data: { gapAnalysis } }`

### Get Recommendations
- **GET** `/api/ai/recommendations`
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, data: { recommendations } }`

---

## 🧪 Test Credentials

### Admin Account
- Email: `admin@jobportal.com`
- Password: `admin123`

### Employer Account
- Email: `employer@jobportal.com`
- Password: `employer123`

---

## 📊 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Optional array of errors"]
}
```

---

## 🔧 Testing the API

### Test Health Check
```bash
curl http://localhost:5000/health
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@jobportal.com","password":"admin123"}'
```

### Test Get Jobs
```bash
curl http://localhost:5000/api/jobs
```

---

## ⚙️ Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://shoaibaj:admin@cluster0.mk40qlv.mongodb.net/jobportal
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
OPENAI_API_KEY=5HrpnQ4BuWmqQ1oNVkh2CfQ7xGJLGRa5Rq926VSrxgzAFWrNpFx
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```
