import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { aiAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Recommendations = () => {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedJobs, setExpandedJobs] = useState({});

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = async () => {
    try {
      setLoading(true);
      const response = await aiAPI.getRecommendations();
      setRecommendations(response.data.data);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to load recommendations';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (jobId) => {
    setExpandedJobs(prev => ({
      ...prev,
      [jobId]: !prev[jobId]
    }));
  };

  const getMatchColor = (score) => {
    if (score >= 70) return 'text-green-600 bg-green-100';
    if (score >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getEligibilityIcon = (status) => {
    switch (status) {
      case 'Eligible':
        return '✅';
      case 'Partially Eligible':
        return '⚠️';
      case 'Not Eligible':
        return '❌';
      default:
        return '❓';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8 text-center">
            <p className="text-xl text-red-800 mb-4">{error}</p>
            {error.includes('CV') && (
              <Link
                to="/upload-cv"
                className="inline-block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
              >
                Upload Your CV
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            🎯 AI Job Recommendations
          </h1>
          <p className="text-lg text-gray-700">
            Based on your CV, here are jobs matched with detailed gap analysis
          </p>
        </div>

        {/* Overall Summary */}
        {recommendations.length > 0 && (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <div className="text-3xl font-bold text-blue-600">
                {recommendations.length}
              </div>
              <div className="text-sm text-gray-600 mt-1">Jobs Found</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
              <div className="text-3xl font-bold text-green-600">
                {recommendations.filter(r => r.eligibilityEstimate === 'Eligible').length}
              </div>
              <div className="text-sm text-gray-600 mt-1">Fully Eligible</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
              <div className="text-3xl font-bold text-yellow-600">
                {recommendations.filter(r => r.eligibilityEstimate === 'Partially Eligible').length}
              </div>
              <div className="text-sm text-gray-600 mt-1">Partially Eligible</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <div className="text-3xl font-bold text-orange-600">
                {recommendations.reduce((sum, r) => sum + (r.gaps?.totalGaps || 0), 0)}
              </div>
              <div className="text-sm text-gray-600 mt-1">Total Gaps</div>
            </div>
          </div>
        )}

        {recommendations.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">No Recommendations Yet</h2>
            <p className="text-gray-600 mb-6">
              We couldn't find jobs matching your profile. Try uploading a more detailed CV or check back later.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/upload-cv"
                className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
              >
                Update CV
              </Link>
              <Link
                to="/jobs"
                className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
              >
                Browse All Jobs
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {recommendations.map((rec, index) => (
              <div
                key={rec.job._id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-3xl font-bold text-gray-400">#{index + 1}</span>
                        <Link
                          to={`/jobs/${rec.job._id}`}
                          className="text-2xl font-bold text-gray-900 hover:text-indigo-600 transition"
                        >
                          {rec.job.title}
                        </Link>
                      </div>
                      <p className="text-xl text-gray-700 font-semibold mb-2">{rec.job.company}</p>
                      <div className="flex flex-wrap items-center gap-3 text-gray-600">
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          {rec.job.location}
                        </span>
                        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                          {rec.job.jobType}
                        </span>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                          {rec.job.workMode}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end space-y-3 ml-6">
                      <div className={`px-4 py-2 rounded-lg font-bold text-2xl ${getMatchColor(rec.matchScore)}`}>
                        {rec.matchScore}%
                      </div>
                      <div className="text-2xl">
                        {getEligibilityIcon(rec.eligibilityEstimate)}
                      </div>
                    </div>
                  </div>

                  {/* Job Description Preview */}
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {rec.job.description}
                  </p>

                  {/* Required Skills Preview */}
                  {rec.job.requirements?.mandatorySkills && rec.job.requirements.mandatorySkills.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Required Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {rec.job.requirements.mandatorySkills.slice(0, 5).map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                        {rec.job.requirements.mandatorySkills.length > 5 && (
                          <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                            +{rec.job.requirements.mandatorySkills.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Eligibility Status */}
                  <div className={`p-4 rounded-lg mb-4 ${
                    rec.eligibilityEstimate === 'Eligible'
                      ? 'bg-green-50 border-2 border-green-200'
                      : rec.eligibilityEstimate === 'Partially Eligible'
                      ? 'bg-yellow-50 border-2 border-yellow-200'
                      : 'bg-red-50 border-2 border-red-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-900">
                        {rec.eligibilityEstimate}
                      </span>
                      <span className="text-sm text-gray-600">
                        {rec.eligibilityEstimate === 'Eligible' && '✓ You meet the requirements'}
                        {rec.eligibilityEstimate === 'Partially Eligible' && 'Some skills need improvement'}
                        {rec.eligibilityEstimate === 'Not Eligible' && 'Build more skills first'}
                      </span>
                    </div>
                  </div>

                  {/* Missing Skills & Certificates Section */}
                  {rec.gaps && rec.gaps.totalGaps > 0 && (
                    <div className="mb-4">
                      <button
                        onClick={() => toggleExpand(rec.job._id)}
                        className="w-full flex items-center justify-between p-4 bg-orange-50 border-2 border-orange-200 rounded-lg hover:bg-orange-100 transition"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">⚠️</span>
                          <div className="text-left">
                            <div className="font-bold text-orange-900">
                              {rec.gaps.totalGaps} Gap{rec.gaps.totalGaps > 1 ? 's' : ''} Found
                            </div>
                            <div className="text-sm text-orange-700">
                              Click to see what you need to improve
                            </div>
                          </div>
                        </div>
                        <svg
                          className={`w-6 h-6 text-orange-600 transition-transform ${expandedJobs[rec.job._id] ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {expandedJobs[rec.job._id] && (
                        <div className="mt-3 space-y-4 p-4 bg-white border-2 border-orange-100 rounded-lg">
                          {/* Missing Mandatory Skills */}
                          {rec.gaps.missingMandatorySkills && rec.gaps.missingMandatorySkills.length > 0 && (
                            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                              <div className="flex items-center mb-3">
                                <span className="text-xl mr-2">🔴</span>
                                <h4 className="font-bold text-red-900 text-lg">
                                  Missing Mandatory Skills ({rec.gaps.missingMandatorySkills.length})
                                </h4>
                              </div>
                              <p className="text-sm text-red-800 mb-3">
                                These are REQUIRED for this job. You must learn these skills.
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {rec.gaps.missingMandatorySkills.map((skill, idx) => (
                                  <span
                                    key={idx}
                                    className="px-4 py-2 bg-red-200 text-red-900 rounded-lg font-semibold text-sm border-2 border-red-300"
                                  >
                                    ❌ {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Missing Preferred Skills */}
                          {rec.gaps.missingPreferredSkills && rec.gaps.missingPreferredSkills.length > 0 && (
                            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
                              <div className="flex items-center mb-3">
                                <span className="text-xl mr-2">🟡</span>
                                <h4 className="font-bold text-yellow-900 text-lg">
                                  Missing Preferred Skills ({rec.gaps.missingPreferredSkills.length})
                                </h4>
                              </div>
                              <p className="text-sm text-yellow-800 mb-3">
                                These are NICE TO HAVE. Learning these will give you a competitive advantage.
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {rec.gaps.missingPreferredSkills.map((skill, idx) => (
                                  <span
                                    key={idx}
                                    className="px-4 py-2 bg-yellow-200 text-yellow-900 rounded-lg font-semibold text-sm border-2 border-yellow-300"
                                  >
                                    ⚠️ {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Missing Certifications */}
                          {rec.gaps.missingCertifications && rec.gaps.missingCertifications.length > 0 && (
                            <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded-lg">
                              <div className="flex items-center mb-3">
                                <span className="text-xl mr-2">🎓</span>
                                <h4 className="font-bold text-purple-900 text-lg">
                                  Missing Certifications ({rec.gaps.missingCertifications.length})
                                </h4>
                              </div>
                              <p className="text-sm text-purple-800 mb-3">
                                These certifications will strengthen your application.
                              </p>
                              <div className="space-y-2">
                                {rec.gaps.missingCertifications.map((cert, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-center justify-between p-3 bg-purple-200 rounded-lg border-2 border-purple-300"
                                  >
                                    <span className="font-semibold text-purple-900">
                                      📜 {cert.name}
                                    </span>
                                    {cert.required && (
                                      <span className="px-3 py-1 bg-red-500 text-white text-xs rounded-full font-bold">
                                        REQUIRED
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Experience Gap */}
                          {rec.gaps.experienceGap > 0 && (
                            <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
                              <div className="flex items-center mb-2">
                                <span className="text-xl mr-2">💼</span>
                                <h4 className="font-bold text-blue-900 text-lg">
                                  Experience Gap
                                </h4>
                              </div>
                              <p className="text-sm text-blue-800">
                                This job requires <strong>{rec.job.requirements?.minExperience} years</strong> of experience.
                                You need <strong>{rec.gaps.experienceGap} more year{rec.gaps.experienceGap > 1 ? 's' : ''}</strong> to meet this requirement.
                              </p>
                              <div className="mt-3 p-3 bg-blue-100 rounded-lg">
                                <p className="text-xs text-blue-900 font-semibold">
                                  💡 TIP: Focus on building projects and freelance work to gain experience faster!
                                </p>
                              </div>
                            </div>
                          )}

                          {/* AI Guidance Link */}
                          <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-bold text-indigo-900 mb-1">
                                  🤖 Get Detailed AI Guidance
                                </h4>
                                <p className="text-sm text-indigo-700">
                                  Get personalized learning paths, resources, and 30-day plans
                                </p>
                              </div>
                              <Link
                                to={`/jobs/${rec.job._id}`}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold whitespace-nowrap"
                              >
                                Analyze Now →
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Salary */}
                  {rec.job.salary && (
                    <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-sm text-green-800 font-semibold">
                        💰 ${rec.job.salary.min?.toLocaleString()} - ${rec.job.salary.max?.toLocaleString()} / {rec.job.salary.period}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-4">
                    <Link
                      to={`/jobs/${rec.job._id}`}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition shadow-md"
                    >
                      View Details & Analyze
                    </Link>
                    {rec.matchScore < 70 && (
                      <div className="text-sm text-gray-500">
                        💡 Improve match before applying
                      </div>
                    )}
                  </div>
                </div>

                {/* Match Score Bar */}
                <div className="bg-gray-100 p-2">
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                    <span>Match Score</span>
                    <span>{rec.matchScore}%</span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        rec.matchScore >= 70
                          ? 'bg-green-600'
                          : rec.matchScore >= 50
                          ? 'bg-yellow-600'
                          : 'bg-red-600'
                      }`}
                      style={{ width: `${rec.matchScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">💡 How to Use This Page</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border-2 border-red-200">
              <h3 className="font-bold text-red-900 mb-2 flex items-center">
                <span className="text-2xl mr-2">🔴</span>
                Mandatory Skills (CRITICAL)
              </h3>
              <p className="text-sm text-red-800">
                These are REQUIRED by the employer. You MUST learn these skills before applying. Focus on these first!
              </p>
            </div>
            
            <div className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border-2 border-yellow-200">
              <h3 className="font-bold text-yellow-900 mb-2 flex items-center">
                <span className="text-2xl mr-2">🟡</span>
                Preferred Skills (MEDIUM)
              </h3>
              <p className="text-sm text-yellow-800">
                These are NICE TO HAVE. Learn these after mandatory skills to stand out from other candidates.
              </p>
            </div>
            
            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-2 border-purple-200">
              <h3 className="font-bold text-purple-900 mb-2 flex items-center">
                <span className="text-2xl mr-2">🎓</span>
                Certifications
              </h3>
              <p className="text-sm text-purple-800">
                Industry certifications that prove your expertise. Some may be REQUIRED, others optional but helpful.
              </p>
            </div>
            
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2 flex items-center">
                <span className="text-2xl mr-2">💼</span>
                Experience Gap
              </h3>
              <p className="text-sm text-blue-800">
                Years of experience needed. Build projects and do freelance work to close this gap faster!
              </p>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-2 border-indigo-200">
            <h3 className="font-bold text-indigo-900 mb-3 text-lg">🚀 Next Steps:</h3>
            <ol className="space-y-2 text-sm text-indigo-800">
              <li className="flex items-start">
                <span className="font-bold mr-2">1.</span>
                <span>Click "⚠️ Gaps Found" on any job to see what you're missing</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">2.</span>
                <span>Click "Analyze Now" to get detailed AI guidance with learning paths and resources</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">3.</span>
                <span>Focus on mandatory skills first, then preferred skills</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">4.</span>
                <span>Update your CV as you learn new skills to get better matches</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
