import { useState, useEffect } from 'react';
import { adminAPI, cvAPI } from '../services/api';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // User filters
  const [userFilters, setUserFilters] = useState({
    page: 1,
    limit: 10,
    role: '',
    search: ''
  });
  const [userPagination, setUserPagination] = useState({ total: 0, count: 0 });

  // Job filters
  const [jobFilters, setJobFilters] = useState({
    page: 1,
    limit: 10,
    status: ''
  });
  const [jobPagination, setJobPagination] = useState({ total: 0, count: 0 });

  // Application filters
  const [applicationFilters, setApplicationFilters] = useState({
    page: 1,
    limit: 10,
    status: '',
    search: ''
  });
  const [applicationPagination, setApplicationPagination] = useState({ total: 0, count: 0 });

  // Load stats
  const loadStats = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getStats();
      setStats(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load stats');
    } finally {
      setLoading(false);
    }
  };

  // Load users
  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllUsers(userFilters);
      setUsers(response.data.data.users);
      setUserPagination({
        total: response.data.data.total,
        count: response.data.data.count
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  // Load jobs
  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAdminJobs(jobFilters);
      setJobs(response.data.data.jobs);
      setJobPagination({
        total: response.data.data.total,
        count: response.data.data.count
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  // Load activity
  const loadActivity = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getSystemActivity();
      setActivity(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load activity');
    } finally {
      setLoading(false);
    }
  };

  // Load applications
  const loadApplications = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllApplications(applicationFilters);
      setApplications(response.data.data.applications);
      setApplicationPagination({
        total: response.data.data.pagination.total,
        count: response.data.data.pagination.count,
        totalApplications: response.data.data.pagination.totalApplications
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  // Update user role
  const handleRoleUpdate = async (userId, newRole) => {
    try {
      setError('');
      setSuccess('');
      await adminAPI.updateUserRole(userId, newRole);
      setSuccess('User role updated successfully');
      loadUsers();
      loadStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user role');
    }
  };

  // Delete user
  const handleDeleteUser = async (userId) => {
    if (!confirm('Are you sure you want to delete this user? This will also delete all their CVs and analyses.')) {
      return;
    }
    try {
      setError('');
      setSuccess('');
      await adminAPI.deleteUser(userId);
      setSuccess('User deleted successfully');
      loadUsers();
      loadStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    }
  };

  // Update job status
  const handleJobStatusUpdate = async (jobId, newStatus) => {
    try {
      setError('');
      setSuccess('');
      await adminAPI.updateJobStatus(jobId, newStatus);
      setSuccess('Job status updated successfully');
      loadJobs();
      loadStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update job status');
    }
  };

  // Delete job
  const handleDeleteJob = async (jobId) => {
    if (!confirm('Are you sure you want to delete this job? This will also delete all associated analyses.')) {
      return;
    }
    try {
      setError('');
      setSuccess('');
      await adminAPI.deleteJob(jobId);
      setSuccess('Job deleted successfully');
      loadJobs();
      loadStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete job');
    }
  };

  // Update application status
  const handleApplicationStatusUpdate = async (applicationId, newStatus, notes = '') => {
    try {
      setError('');
      setSuccess('');
      await adminAPI.updateApplicationStatus(applicationId, newStatus, notes);
      setSuccess('Application status updated successfully');
      loadApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update application status');
    }
  };

  // Delete application
  const handleDeleteApplication = async (applicationId) => {
    if (!confirm('Are you sure you want to delete this application?')) {
      return;
    }
    try {
      setError('');
      setSuccess('');
      await adminAPI.deleteApplication(applicationId);
      setSuccess('Application deleted successfully');
      loadApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete application');
    }
  };

  // Download CV
  const handleDownloadCV = async (cvId, fileName) => {
    try {
      const response = await cvAPI.download(cvId);
      
      // Create blob and download
      const blob = new Blob([response.data], { type: response.headers['content-type'] });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName || 'CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to download CV');
    }
  };

  useEffect(() => {
    if (activeTab === 'stats') {
      loadStats();
    } else if (activeTab === 'users') {
      loadUsers();
    } else if (activeTab === 'jobs') {
      loadJobs();
    } else if (activeTab === 'applications') {
      loadApplications();
    } else if (activeTab === 'activity') {
      loadActivity();
    }
  }, [activeTab, userFilters, jobFilters, applicationFilters]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage users, jobs, and monitor system activity</p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
            {success}
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('stats')}
              className={`${
                activeTab === 'stats'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Statistics
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`${
                activeTab === 'jobs'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Jobs
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`${
                activeTab === 'applications'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Applications
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`${
                activeTab === 'activity'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Activity
            </button>
          </nav>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Statistics Tab */}
            {activeTab === 'stats' && stats && (
              <div className="space-y-6">
                {/* Overview Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm font-medium text-gray-500">Total Users</div>
                    <div className="mt-2 text-3xl font-semibold text-gray-900">{stats.totalUsers}</div>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm font-medium text-gray-500">Total Jobs</div>
                    <div className="mt-2 text-3xl font-semibold text-gray-900">{stats.totalJobs}</div>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm font-medium text-gray-500">Total CVs</div>
                    <div className="mt-2 text-3xl font-semibold text-gray-900">{stats.totalCVs}</div>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm font-medium text-gray-500">Total Analyses</div>
                    <div className="mt-2 text-3xl font-semibold text-gray-900">{stats.totalAnalyses}</div>
                  </div>
                </div>

                {/* Role Breakdown */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Users by Role</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {stats.usersByRole.map((item) => (
                      <div key={item._id} className="border border-gray-200 rounded-lg p-4">
                        <div className="text-sm text-gray-500 capitalize">{item._id}s</div>
                        <div className="text-2xl font-semibold text-gray-900">{item.count}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Job Status Breakdown */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Jobs by Status</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {stats.jobsByStatus.map((item) => (
                      <div key={item._id} className="border border-gray-200 rounded-lg p-4">
                        <div className="text-sm text-gray-500 capitalize">{item._id}</div>
                        <div className="text-2xl font-semibold text-gray-900">{item.count}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="space-y-4">
                {/* Filters */}
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Search by name or email..."
                      value={userFilters.search}
                      onChange={(e) => setUserFilters({ ...userFilters, search: e.target.value, page: 1 })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <select
                      value={userFilters.role}
                      onChange={(e) => setUserFilters({ ...userFilters, role: e.target.value, page: 1 })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">All Roles</option>
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                      <option value="employer">Employer</option>
                    </select>
                    <select
                      value={userFilters.limit}
                      onChange={(e) => setUserFilters({ ...userFilters, limit: parseInt(e.target.value), page: 1 })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="10">10 per page</option>
                      <option value="25">25 per page</option>
                      <option value="50">50 per page</option>
                    </select>
                  </div>
                </div>

                {/* User Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CV Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user._id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <select
                              value={user.role}
                              onChange={(e) => handleRoleUpdate(user._id, e.target.value)}
                              className="text-sm border border-gray-300 rounded px-2 py-1 capitalize"
                            >
                              <option value="user">User</option>
                              <option value="admin">Admin</option>
                              <option value="employer">Employer</option>
                            </select>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {user.currentCV ? (
                              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                Has CV
                              </span>
                            ) : (
                              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                                No CV
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button
                              onClick={() => handleDeleteUser(user._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Showing {users.length} of {userPagination.total} users
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setUserFilters({ ...userFilters, page: userFilters.page - 1 })}
                      disabled={userFilters.page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setUserFilters({ ...userFilters, page: userFilters.page + 1 })}
                      disabled={userFilters.page * userFilters.limit >= userPagination.total}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Jobs Tab */}
            {activeTab === 'jobs' && (
              <div className="space-y-4">
                {/* Filters */}
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      value={jobFilters.status}
                      onChange={(e) => setJobFilters({ ...jobFilters, status: e.target.value, page: 1 })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">All Status</option>
                      <option value="Open">Open</option>
                      <option value="Closed">Closed</option>
                      <option value="Draft">Draft</option>
                    </select>
                    <select
                      value={jobFilters.limit}
                      onChange={(e) => setJobFilters({ ...jobFilters, limit: parseInt(e.target.value), page: 1 })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="10">10 per page</option>
                      <option value="25">25 per page</option>
                      <option value="50">50 per page</option>
                    </select>
                  </div>
                </div>

                {/* Job Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posted</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {jobs.map((job) => (
                        <tr key={job._id}>
                          <td className="px-6 py-4">
                            <div className="text-sm font-medium text-gray-900">{job.title}</div>
                            <div className="text-sm text-gray-500">{job.location}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {job.company}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <select
                              value={job.status}
                              onChange={(e) => handleJobStatusUpdate(job._id, e.target.value)}
                              className="text-sm border border-gray-300 rounded px-2 py-1"
                            >
                              <option value="Open">Open</option>
                              <option value="Closed">Closed</option>
                              <option value="Draft">Draft</option>
                            </select>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(job.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm space-x-3">
                            <Link
                              to={`/jobs/${job._id}`}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              View
                            </Link>
                            <button
                              onClick={() => handleDeleteJob(job._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Showing {jobs.length} of {jobPagination.total} jobs
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setJobFilters({ ...jobFilters, page: jobFilters.page - 1 })}
                      disabled={jobFilters.page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setJobFilters({ ...jobFilters, page: jobFilters.page + 1 })}
                      disabled={jobFilters.page * jobFilters.limit >= jobPagination.total}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <div className="space-y-6">
                {/* Filters */}
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status Filter
                      </label>
                      <select
                        value={applicationFilters.status}
                        onChange={(e) => setApplicationFilters({ ...applicationFilters, status: e.target.value, page: 1 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">All Statuses</option>
                        <option value="Applied">Applied</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Search
                      </label>
                      <input
                        type="text"
                        placeholder="Search by applicant name or job title..."
                        value={applicationFilters.search}
                        onChange={(e) => setApplicationFilters({ ...applicationFilters, search: e.target.value, page: 1 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Applications Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900">
                      All Applications ({applicationPagination.totalApplications || 0})
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Applicant
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Job
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            CV
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Applied Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {applications.map((app) => (
                          <tr key={app._id} className="hover:bg-gray-50">
                            <td className="px-6 py-4">
                              <div className="text-sm font-medium text-gray-900">{app.applicant?.name}</div>
                              <div className="text-sm text-gray-500">{app.applicant?.email}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm font-medium text-gray-900">{app.job?.title}</div>
                              <div className="text-sm text-gray-500">{app.job?.company}</div>
                              <div className="text-sm text-gray-400">{app.job?.location}</div>
                            </td>
                            <td className="px-6 py-4">
                              {app.cvSnapshot ? (
                                <div className="max-w-xs">
                                  <div className="text-sm font-medium text-gray-900 mb-1">{app.cvSnapshot.fileName}</div>
                                  {app.cvSnapshot.technicalSkills?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mb-1">
                                      {app.cvSnapshot.technicalSkills.slice(0, 3).map((skill, idx) => (
                                        <span key={idx} className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                                          {skill.name}
                                        </span>
                                      ))}
                                      {app.cvSnapshot.technicalSkills.length > 3 && (
                                        <span className="text-xs text-gray-500">+{app.cvSnapshot.technicalSkills.length - 3}</span>
                                      )}
                                    </div>
                                  )}
                                  {app.cvSnapshot.totalYearsOfExperience > 0 && (
                                    <div className="text-xs text-gray-600">{app.cvSnapshot.totalYearsOfExperience} yrs exp</div>
                                  )}
                                </div>
                              ) : (
                                <span className="text-sm text-gray-500">No CV snapshot</span>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <select
                                value={app.status}
                                onChange={(e) => handleApplicationStatusUpdate(app._id, e.target.value)}
                                className={`text-sm border rounded px-2 py-1 ${
                                  app.status === 'Applied' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                                  app.status === 'Under Review' ? 'bg-yellow-50 text-yellow-700 border-yellow-300' :
                                  app.status === 'Shortlisted' ? 'bg-purple-50 text-purple-700 border-purple-300' :
                                  app.status === 'Accepted' ? 'bg-green-50 text-green-700 border-green-300' :
                                  'bg-red-50 text-red-700 border-red-300'
                                }`}
                              >
                                <option value="Applied">Applied</option>
                                <option value="Under Review">Under Review</option>
                                <option value="Shortlisted">Shortlisted</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(app.appliedAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm space-x-3">
                              <Link
                                to={`/jobs/${app.job?._id}`}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                View Job
                              </Link>
                              {app.cv && app.cvSnapshot?.fileName && (
                                <button
                                  onClick={() => handleDownloadCV(app.cv._id || app.cv, app.cvSnapshot.fileName)}
                                  className="text-green-600 hover:text-green-900"
                                >
                                  Download CV
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteApplication(app._id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {applications.length === 0 && (
                      <div className="px-6 py-12 text-center text-gray-500">
                        No applications found
                      </div>
                    )}
                  </div>

                  {/* Pagination */}
                  <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
                    <div className="text-sm text-gray-700">
                      Page {applicationFilters.page} of {applicationPagination.total || 1}
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setApplicationFilters({ ...applicationFilters, page: applicationFilters.page - 1 })}
                        disabled={applicationFilters.page === 1}
                        className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => setApplicationFilters({ ...applicationFilters, page: applicationFilters.page + 1 })}
                        disabled={applicationFilters.page >= applicationPagination.total}
                        className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === 'activity' && (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Recent System Activity</h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {activity.map((item, index) => (
                    <div key={index} className="px-6 py-4 flex items-start">
                      <div className="flex-shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          item.type === 'user' ? 'bg-blue-100 text-blue-600' :
                          item.type === 'job' ? 'bg-green-100 text-green-600' :
                          item.type === 'cv' ? 'bg-purple-100 text-purple-600' :
                          'bg-yellow-100 text-yellow-600'
                        }`}>
                          {item.type === 'user' ? '👤' :
                           item.type === 'job' ? '💼' :
                           item.type === 'cv' ? '📄' : '📊'}
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="text-sm font-medium text-gray-900">
                          {item.type === 'user' && `User: ${item.name || item.email}`}
                          {item.type === 'job' && `Job: ${item.title}`}
                          {item.type === 'cv' && `CV: ${item.fileName}`}
                          {item.type === 'analysis' && `Analysis for job: ${item.jobId}`}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          {new Date(item.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                  {activity.length === 0 && (
                    <div className="px-6 py-12 text-center text-gray-500">
                      No recent activity
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
