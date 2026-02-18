import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { jobAPI, aiAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ApplyModal from '../components/ApplyModal';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    loadJobDetails();
  }, [id]);

  const loadJobDetails = async () => {
    try {
      setLoading(true);
      const jobResponse = await jobAPI.getById(id);
      setJob(jobResponse.data.data);
      
      // Try to load existing analysis if user is logged in
      if (user) {
        try {
          const analysisResponse = await aiAPI.getGapAnalysis(id);
          setAnalysis(analysisResponse.data.data);
        } catch (err) {
          // No analysis exists yet - that's okay
        }
      }
    } catch (error) {
      console.error('Failed to load job:', error);
      setError('Failed to load job details');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setAnalyzing(true);
    setError(null);
    try {
      const response = await aiAPI.analyzeMatch(id);
      setAnalysis(response.data.data);
    } catch (error) {
      const message = error.response?.data?.message || 'Analysis failed';
      setError(message);
      alert(message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleApplicationSuccess = (data) => {
    setHasApplied(true);
    alert('Application submitted successfully! You can track it in My Applications.');
    // Optionally reload job to update applicants count
    loadJobDetails();
  };

  const getEligibilityColor = (status) => {
    switch (status) {
      case 'Eligible':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Partially Eligible':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Not Eligible':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getMatchScoreColor = (score) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">Job not found</p>
        <Link to="/jobs" className="text-indigo-600 hover:text-indigo-700 mt-4 inline-block">
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-indigo-600 hover:text-indigo-700 flex items-center font-medium"
        >
          <span className="text-xl mr-2">←</span> Back to Jobs
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">{job.title}</h1>
                  <p className="text-2xl text-gray-700 font-semibold mb-4">{job.company}</p>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600">
                    <span className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {job.location}
                    </span>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                      {job.jobType}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                      {job.workMode}
                    </span>
                  </div>
                </div>
              </div>

              {/* Salary */}
              {job.salary && (
                <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-lg font-semibold text-green-800">
                    💰 ${job.salary.min?.toLocaleString()} - ${job.salary.max?.toLocaleString()} / {job.salary.period}
                  </p>
                </div>
              )}

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                
                {/* Mandatory Skills */}
                {job.requirements?.mandatorySkills?.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Required Skills <span className="text-red-600">*</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {job.requirements.mandatorySkills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-red-100 text-red-800 rounded-lg font-medium border border-red-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preferred Skills */}
                {job.requirements?.preferredSkills?.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Preferred Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {job.requirements.preferredSkills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Experience */}
                {job.requirements?.minExperience !== undefined && (
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Experience</h3>
                    <p className="text-gray-700">
                      Minimum {job.requirements.minExperience} year{job.requirements.minExperience !== 1 ? 's' : ''} required
                    </p>
                  </div>
                )}

                {/* Education */}
                {job.requirements?.education?.degree && (
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Education</h3>
                    <p className="text-gray-700">
                      {job.requirements.education.degree}
                      {job.requirements.education.field && ` in ${job.requirements.education.field}`}
                      {job.requirements.education.required && <span className="text-red-600"> *</span>}
                    </p>
                  </div>
                )}
              </div>

              {/* Benefits */}
              {job.benefits && job.benefits.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Benefits</h2>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {job.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="text-green-600 mr-2">✓</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* AI Analysis Results */}
            {analysis && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">🤖 AI Career Advisor Analysis</h2>
                
                {/* Eligibility Status */}
                <div className="mb-6">
                  <div className={`p-6 rounded-lg border-2 ${getEligibilityColor(analysis.eligibilityStatus)}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold">Eligibility Status</h3>
                      <span className="text-4xl font-bold">{analysis.matchScore}%</span>
                    </div>
                    <p className="text-xl font-semibold mb-2">{analysis.eligibilityStatus}</p>
                  </div>
                </div>

                {/* Final Advice */}
                <div className="mb-6 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <h3 className="text-xl font-bold text-blue-900 mb-3">📋 Career Advisor Guidance</h3>
                  <p className="text-gray-800 leading-relaxed whitespace-pre-line">{analysis.finalAdvice}</p>
                </div>

                {/* Matched Skills */}
                {analysis.matchedSkills && analysis.matchedSkills.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">✅ Skills You Have ({analysis.matchedSkills.length})</h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.matchedSkills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-green-100 text-green-800 rounded-lg font-medium border border-green-300"
                        >
                          {skill.name}
                          {skill.importance === 'Mandatory' && ' ⭐'}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Missing Skills */}
                {analysis.missingSkills && analysis.missingSkills.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">❌ Skills to Develop ({analysis.missingSkills.length})</h3>
                    <div className="space-y-2">
                      {analysis.missingSkills.map((skill, index) => (
                        <div
                          key={index}
                          className={`p-4 rounded-lg border-2 ${
                            skill.importance === 'Mandatory'
                              ? 'bg-red-50 border-red-300'
                              : 'bg-yellow-50 border-yellow-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-900">{skill.name}</span>
                            <div className="flex items-center space-x-2">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                skill.importance === 'Mandatory'
                                  ? 'bg-red-200 text-red-900'
                                  : 'bg-yellow-200 text-yellow-900'
                              }`}>
                                {skill.importance}
                              </span>
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                skill.priority === 'Critical'
                                  ? 'bg-purple-200 text-purple-900'
                                  : 'bg-gray-200 text-gray-900'
                              }`}>
                                {skill.priority} Priority
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Experience Gap */}
                {analysis.experienceGap && analysis.experienceGap.hasGap && (
                  <div className="mb-6 p-6 bg-orange-50 rounded-lg border-2 border-orange-200">
                    <h3 className="text-xl font-bold text-orange-900 mb-3">📊 Experience Gap</h3>
                    <p className="text-gray-800">{analysis.experienceGap.explanation}</p>
                    <div className="mt-4 flex items-center space-x-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Your Experience</p>
                        <p className="text-2xl font-bold text-gray-900">{analysis.experienceGap.currentYears} yrs</p>
                      </div>
                      <div className="text-4xl text-gray-400">→</div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Required</p>
                        <p className="text-2xl font-bold text-gray-900">{analysis.experienceGap.requiredYears} yrs</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Missing Qualifications */}
                {analysis.missingQualifications && analysis.missingQualifications.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">🎓 Missing Qualifications</h3>
                    <div className="space-y-3">
                      {analysis.missingQualifications.map((qual, index) => (
                        <div key={index} className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                          <p className="font-semibold text-purple-900 mb-1">{qual.type}: {qual.required}</p>
                          <p className="text-sm text-gray-700">Current: {qual.current}</p>
                          <p className="text-sm text-gray-700 mt-1">{qual.gap}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Suggestions */}
                {analysis.suggestions && analysis.suggestions.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">💡 AI-Powered Career Development Plan</h3>
                    <p className="text-gray-600 mb-4">Detailed step-by-step guidance to bridge your skill gaps and become job-ready</p>
                    <div className="space-y-4">
                      {analysis.suggestions.map((suggestion, index) => (
                        <div key={index} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-2 border-indigo-200 overflow-hidden">
                          <div className="p-5">
                            {/* Header */}
                            <div className="flex items-start mb-4">
                              <span className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                                {index + 1}
                              </span>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                                  <span className="px-4 py-1 bg-indigo-200 text-indigo-900 rounded-full text-sm font-bold">
                                    {suggestion.category}
                                  </span>
                                  <span className={`px-4 py-1 rounded-full text-sm font-bold ${
                                    suggestion.priority === 'Critical' ? 'bg-red-200 text-red-900' :
                                    suggestion.priority === 'High' ? 'bg-orange-200 text-orange-900' :
                                    'bg-yellow-200 text-yellow-900'
                                  }`}>
                                    {suggestion.priority} Priority
                                  </span>
                                </div>
                                
                                {/* Recommendation - now with better formatting */}
                                <div className="mb-3">
                                  <div className="prose prose-sm max-w-none">
                                    <pre className="whitespace-pre-wrap font-sans text-gray-800 bg-white p-4 rounded-lg border border-indigo-200 text-sm leading-relaxed">
{suggestion.recommendation}
                                    </pre>
                                  </div>
                                </div>
                                
                                {/* Timeline and Benefit */}
                                <div className="bg-white p-3 rounded-lg border border-indigo-200">
                                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                                    <div className="flex items-start">
                                      <span className="text-lg mr-2">⏱️</span>
                                      <div>
                                        <p className="font-semibold text-gray-700">Timeline:</p>
                                        <p className="text-gray-600">{suggestion.estimatedTimeToComplete}</p>
                                      </div>
                                    </div>
                                    <div className="flex items-start">
                                      <span className="text-lg mr-2">📈</span>
                                      <div>
                                        <p className="font-semibold text-gray-700">Benefit:</p>
                                        <p className="text-gray-600">{suggestion.estimatedBenefit}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Action Summary */}
                    <div className="mt-6 p-5 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border-2 border-green-300">
                      <h4 className="font-bold text-green-900 mb-2 flex items-center">
                        <span className="text-xl mr-2">✅</span>
                        Next Steps Summary
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start">
                          <span className="mr-2">1️⃣</span>
                          <span>Focus on <strong>Critical Priority</strong> items first - these are deal-breakers</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">2️⃣</span>
                          <span>Update your CV as you learn each skill - don't wait until you're "perfect"</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">3️⃣</span>
                          <span>Build projects to demonstrate your new skills - portfolio beats certificates</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">4️⃣</span>
                          <span>Re-analyze after completing each item to track your progress</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Learning Path */}
                {analysis.learningPath && analysis.learningPath.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">🎯 Your Learning Path</h3>
                    <div className="space-y-3">
                      {analysis.learningPath.map((step, index) => (
                        <div key={index} className="p-4 bg-teal-50 rounded-lg border-l-4 border-teal-600">
                          <div className="flex items-center mb-2">
                            <span className="font-bold text-teal-900 mr-3">Step {step.step}:</span>
                            <span className="text-gray-900">{step.action}</span>
                          </div>
                          <p className="text-sm text-gray-600">Duration: {step.estimatedDuration}</p>
                          {step.resources && step.resources.length > 0 && (
                            <div className="mt-2">
                              <p className="text-sm text-gray-700 font-medium">Resources:</p>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {step.resources.map((resource, idx) => (
                                  <span key={idx} className="text-xs px-2 py-1 bg-teal-200 text-teal-900 rounded">
                                    {resource}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Take Action</h3>
              
              {/* Analyze Button */}
              {!analysis && user && (
                <button
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  className="w-full mb-4 px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  {analyzing ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </span>
                  ) : (
                    '🤖 Analyze Job Match'
                  )}
                </button>
              )}

              {/* Re-analyze button if analysis exists */}
              {analysis && (
                <button
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  className="w-full mb-4 px-6 py-3 bg-indigo-100 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-200 transition disabled:opacity-50"
                >
                  {analyzing ? 'Re-analyzing...' : '🔄 Re-analyze'}
                </button>
              )}

              {/* Apply Button */}
              {user && user.role === 'user' && job.status === 'Open' && (
                <button
                  onClick={() => setShowApplyModal(true)}
                  disabled={hasApplied}
                  className={`w-full mb-4 px-6 py-4 font-semibold rounded-lg transition shadow-lg ${
                    hasApplied
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700'
                  }`}
                >
                  {hasApplied ? '✓ Applied' : '🚀 Apply Now'}
                </button>
              )}

              {/* Can't apply if employer or admin */}
              {user && (user.role === 'employer' || user.role === 'admin') && job.status === 'Open' && (
                <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">
                    {user.role === 'employer' ? 'Employers cannot apply to jobs' : 'Admins cannot apply to jobs'}
                  </p>
                </div>
              )}

              {/* Job closed message */}
              {job.status !== 'Open' && (
                <div className="mb-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800 font-semibold">
                    ⚠️ This job is no longer accepting applications
                  </p>
                </div>
              )}

              {/* Login prompt */}
              {!user && (
                <Link
                  to="/login"
                  className="w-full block mb-4 px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition shadow-lg"
                >
                  Login to Apply & Analyze
                </Link>
              )}

              {/* Upload CV reminder */}
              {user && !analysis && (
                <div className="mb-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800 mb-2">
                    💡 <strong>Tip:</strong> Upload your CV to get personalized analysis
                  </p>
                  <Link
                    to="/upload-cv"
                    className="text-indigo-600 hover:text-indigo-700 font-medium text-sm underline"
                  >
                    Upload CV →
                  </Link>
                </div>
              )}

              {/* Application Advice based on analysis */}
              {analysis && (
                <div className={`mb-4 p-4 rounded-lg border-2 ${
                  analysis.eligibilityStatus === 'Eligible'
                    ? 'bg-green-50 border-green-300'
                    : analysis.eligibilityStatus === 'Partially Eligible'
                    ? 'bg-yellow-50 border-yellow-300'
                    : 'bg-red-50 border-red-300'
                }`}>
                  <p className="font-bold mb-2 text-gray-900">
                    {analysis.eligibilityStatus === 'Eligible' && '✅ Ready to Apply!'}
                    {analysis.eligibilityStatus === 'Partially Eligible' && '⚠️ Improve First'}
                    {analysis.eligibilityStatus === 'Not Eligible' && '❌ Not Ready Yet'}
                  </p>
                  <p className="text-sm text-gray-700">
                    {analysis.eligibilityStatus === 'Eligible' && 'You meet the requirements. Good luck!'}
                    {analysis.eligibilityStatus === 'Partially Eligible' && 'Build missing skills before applying.'}
                    {analysis.eligibilityStatus === 'Not Eligible' && 'Focus on critical gaps first.'}
                  </p>
                </div>
              )}

              {/* Job Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Job Details</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-600">Posted</p>
                    <p className="font-medium text-gray-900">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {job.applicationDeadline && (
                    <div>
                      <p className="text-gray-600">Deadline</p>
                      <p className="font-medium text-gray-900">
                        {new Date(job.applicationDeadline).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-gray-600">Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      job.status === 'Open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Share */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium text-sm"
                >
                  📋 Copy Job Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <ApplyModal
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        job={job}
        onApplicationSubmit={handleApplicationSuccess}
      />
    </div>
  );
};

export default JobDetail;
