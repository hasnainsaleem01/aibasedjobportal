import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardAPI, cvAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [matchedJobs, setMatchedJobs] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasCv, setHasCv] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, jobsRes, progressRes, cvRes] = await Promise.all([
        dashboardAPI.getStats().catch(() => ({ data: { success: false, data: null } })),
        dashboardAPI.getMatchedJobs().catch(() => ({ data: { success: false, data: [] } })),
        dashboardAPI.getProgress().catch(() => ({ data: { success: false, data: null } })),
        cvAPI.getCurrent().catch(() => ({ data: { success: false, data: null } })),
      ]);
      
      console.log('Dashboard data:', { statsRes, jobsRes, progressRes, cvRes });
      
      // Backend returns { success, data: ... }
      setStats(statsRes.data?.data || null);
      setMatchedJobs(jobsRes.data?.data || []);
      setProgress(progressRes.data?.data || null);
      setHasCv(!!(cvRes.data?.data));
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600">Here's your job search overview</p>
        </div>

        {/* CV Upload Prompt */}
        {!hasCv && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-lg">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-yellow-600 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">Upload your CV to get started!</h3>
                <p className="text-yellow-700 mb-4">
                  Upload your CV so our AI can analyze it and match you with perfect jobs.
                </p>
                <Link
                  to="/upload-cv"
                  className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition inline-block"
                >
                  Upload CV Now
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Profile Strength</p>
                <p className="text-3xl font-bold text-indigo-600">
                  {stats?.profileStrength || 0}%
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Matched Jobs</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats?.matchedJobs || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Applications</p>
                <p className="text-3xl font-bold text-blue-600">
                  {stats?.applications || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Skills Gap</p>
                <p className="text-3xl font-bold text-orange-600">
                  {stats?.skillsGap || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Matched Jobs */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Top Matched Jobs</h2>
                <Link to="/jobs" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                  View All →
                </Link>
              </div>

              {matchedJobs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600">No matched jobs yet. Upload your CV to get started!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {matchedJobs.slice(0, 5).map((job) => (
                    <Link
                      key={job._id}
                      to={`/jobs/${job._id}`}
                      className="block p-4 border border-gray-200 rounded-lg hover:border-indigo-400 hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {job.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-2">{job.company}</p>
                          <div className="flex items-center text-sm text-gray-500 space-x-3">
                            <span>📍 {job.location}</span>
                            <span>💼 {job.type}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${
                            job.matchScore >= 80 ? 'text-green-600' :
                            job.matchScore >= 60 ? 'text-yellow-600' :
                            'text-red-600'
                          }`}>
                            {job.matchScore}%
                          </div>
                          <p className="text-xs text-gray-500">Match</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Progress & Recommendations */}
          <div className="md:col-span-1 space-y-6">
            {/* Skill Progress */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Skill Progress</h2>
              
              {progress?.skills?.length > 0 ? (
                <div className="space-y-4">
                  {progress.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{skill.name}</span>
                        <span className="text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-indigo-600 h-2 rounded-full transition-all"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-sm">No skill data available yet</p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  to="/upload-cv"
                  className="block w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition text-center"
                >
                  {hasCv ? 'Update CV' : 'Upload CV'}
                </Link>
                <Link
                  to="/recommendations"
                  className="block w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition text-center"
                >
                  View AI Guidance
                </Link>
                <Link
                  to="/jobs"
                  className="block w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition text-center"
                >
                  Browse Jobs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
