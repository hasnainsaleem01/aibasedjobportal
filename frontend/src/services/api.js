import axios from 'axios';

// Backend API base URL - adjust according to your backend server
const API_BASE_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.PROD 
    ? 'https://aibasedjobportal-api-cafc9b219f05.herokuapp.com/api'
    : 'http://localhost:5000/api');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && token !== 'null' && token !== 'undefined') {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle token errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear invalid token and user data
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Log the error for debugging
      console.log('Authentication failed: Token invalid or expired');
      
      // Redirect to login if not already there
      if (!window.location.pathname.includes('/login') && 
          !window.location.pathname.includes('/register')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
};

// CV APIs
export const cvAPI = {
  upload: (formData) => api.post('/cv/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getCurrent: () => api.get('/cv/current'),
  update: (cvId, cvData) => api.put(`/cv/${cvId}`, cvData),
  delete: (cvId) => api.delete(`/cv/${cvId}`),
  download: (cvId) => api.get(`/cv/download/${cvId}`, { responseType: 'blob' }),
  // Note: CV parsing happens automatically during upload
};

// Job APIs
export const jobAPI = {
  getAll: (filters) => api.get('/jobs', { params: filters }),
  getById: (id) => api.get(`/jobs/${id}`),
  getMyJobs: (filters) => api.get('/jobs/my/jobs', { params: filters }),
  create: (jobData) => api.post('/jobs', jobData),
  update: (id, jobData) => api.put(`/jobs/${id}`, jobData),
  updateStatus: (id, status) => api.patch(`/jobs/${id}/status`, { status }),
  delete: (id) => api.delete(`/jobs/${id}`),
  apply: (jobId) => api.post(`/jobs/${jobId}/apply`),
};

// AI Analysis APIs
export const aiAPI = {
  analyzeMatch: (jobId) => api.post(`/ai/analyze/${jobId}`),
  getGapAnalysis: (jobId) => api.get(`/ai/gap-analysis/${jobId}`),
  getRecommendations: () => api.get('/ai/recommendations'),
  updateProgress: (skillId) => api.post(`/ai/progress/${skillId}`),
};

// Dashboard APIs
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getMatchedJobs: () => api.get('/dashboard/matched-jobs'),
  getProgress: () => api.get('/dashboard/progress'),
};

// Admin APIs
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getAllUsers: (filters) => api.get('/admin/users', { params: filters }),
  updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  getAdminJobs: (filters) => api.get('/admin/jobs', { params: filters }),
  updateJobStatus: (jobId, status) => api.put(`/admin/jobs/${jobId}/status`, { status }),
  deleteJob: (jobId) => api.delete(`/admin/jobs/${jobId}`),
  getAllApplications: (filters) => api.get('/admin/applications', { params: filters }),
  updateApplicationStatus: (applicationId, status, notes) => 
    api.put(`/admin/applications/${applicationId}/status`, { status, notes }),
  deleteApplication: (applicationId) => api.delete(`/admin/applications/${applicationId}`),
  getSystemActivity: () => api.get('/admin/activity'),
};

// Application APIs
export const applicationAPI = {
  apply: (jobId, applicationData) => api.post(`/applications/apply/${jobId}`, applicationData),
  getMyApplications: (filters) => api.get('/applications/my', { params: filters }),
  getJobApplications: (jobId, filters) => api.get(`/applications/job/${jobId}`, { params: filters }),
  getById: (id) => api.get(`/applications/${id}`),
  updateStatus: (id, status, notes) => api.patch(`/applications/${id}/status`, { status, notes }),
  withdraw: (id) => api.delete(`/applications/${id}`),
  getStats: () => api.get('/applications/stats'),
};

export default api;
