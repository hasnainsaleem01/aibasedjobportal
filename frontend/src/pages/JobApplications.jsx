import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { applicationAPI, cvAPI } from '../services/api';

const JobApplications = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: 'All',
    page: 1,
    limit: 20,
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
  });
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [updateStatus, setUpdateStatus] = useState('');
  const [notes, setNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, [jobId, filters]);

  const fetchApplications = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await applicationAPI.getJobApplications(jobId, filters);
      setJob(response.data.job);
      setApplications(response.data.applications);
      setPagination({
        currentPage: response.data.currentPage,
        totalPages: response.data.totalPages,
        total: response.data.total,
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, newStatus, newNotes = '') => {
    setUpdating(true);
    try {
      await applicationAPI.updateStatus(applicationId, newStatus, newNotes);
      fetchApplications();
      setSelectedApplication(null);
      setUpdateStatus('');
      setNotes('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update application status');
    } finally {
      setUpdating(false);
    }
  };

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
      alert(err.response?.data?.message || 'Failed to download CV');
    }
  };

  const openStatusModal = (application) => {
    setSelectedApplication(application);
    setUpdateStatus(application.status);
    setNotes(application.notes || '');
  };

  const getStatusBadge = (status) => {
    const styles = {
      Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Under Review': 'bg-blue-100 text-blue-800 border-blue-200',
      Shortlisted: 'bg-purple-100 text-purple-800 border-purple-200',
      Accepted: 'bg-green-100 text-green-800 border-green-200',
      Rejected: 'bg-red-100 text-red-800 border-red-200',
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  const getStatusCounts = () => {
    const counts = {
      total: applications.length,
      pending: 0,
      underReview: 0,
      shortlisted: 0,
      accepted: 0,
      rejected: 0,
    };

    applications.forEach((app) => {
      switch (app.status) {
        case 'Pending':
          counts.pending++;
          break;
        case 'Under Review':
          counts.underReview++;
          break;
        case 'Shortlisted':
          counts.shortlisted++;
          break;
        case 'Accepted':
          counts.accepted++;
          break;
        case 'Rejected':
          counts.rejected++;
          break;
      }
    });

    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/my-jobs"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-4"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to My Jobs
          </Link>
          {job && (
            <>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Applications for {job.title}</h1>
              <p className="text-gray-600">{job.company}</p>
            </>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-indigo-500">
            <div className="text-3xl font-bold text-indigo-600">{pagination.total}</div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-yellow-500">
            <div className="text-3xl font-bold text-yellow-600">{statusCounts.pending}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500">
            <div className="text-3xl font-bold text-blue-600">{statusCounts.underReview}</div>
            <div className="text-sm text-gray-600">Under Review</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-purple-500">
            <div className="text-3xl font-bold text-purple-600">{statusCounts.shortlisted}</div>
            <div className="text-sm text-gray-600">Shortlisted</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-green-500">
            <div className="text-3xl font-bold text-green-600">{statusCounts.accepted}</div>
            <div className="text-sm text-gray-600">Accepted</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-red-500">
            <div className="text-3xl font-bold text-red-600">{statusCounts.rejected}</div>
            <div className="text-sm text-gray-600">Rejected</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Filter by Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="All">All Applications</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Applications List */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
            {error}
          </div>
        ) : applications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Applications Yet</h3>
            <p className="text-gray-600">This job hasn't received any applications yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((application) => (
              <div key={application._id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Applicant Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {application.applicant?.name || 'Applicant'}
                        </h3>
                        <p className="text-gray-600">{application.applicant?.email}</p>
                        {application.applicant?.phone && (
                          <p className="text-gray-600">{application.applicant.phone}</p>
                        )}
                      </div>
                      {getStatusBadge(application.status)}
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Applied {new Date(application.appliedAt).toLocaleDateString()}
                      </span>
                      {application.reviewedAt && (
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                          Reviewed {new Date(application.reviewedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    {/* Cover Letter */}
                    {application.coverLetter && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Cover Letter:</p>
                        <p className="text-sm text-gray-600">{application.coverLetter}</p>
                      </div>
                    )}

                    {/* CV Info */}
                    {application.cvSnapshot && (
                      <div className="mt-4 space-y-3">
                        <p className="text-sm font-semibold text-gray-700 mb-3">CV Snapshot:</p>
                        
                        {/* CV Filename */}
                        <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 p-2 rounded">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="font-medium">{application.cvSnapshot.fileName}</span>
                        </div>

                        {/* Technical Skills */}
                        {application.cvSnapshot.technicalSkills?.length > 0 && (
                          <div className="bg-blue-50 p-3 rounded-lg">
                            <p className="text-xs font-semibold text-blue-900 mb-2">Technical Skills:</p>
                            <div className="flex flex-wrap gap-1">
                              {application.cvSnapshot.technicalSkills.slice(0, 8).map((skill, idx) => (
                                <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  {skill.name}
                                </span>
                              ))}
                              {application.cvSnapshot.technicalSkills.length > 8 && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  +{application.cvSnapshot.technicalSkills.length - 8} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Experience */}
                        {application.cvSnapshot.totalYearsOfExperience > 0 && (
                          <div className="bg-green-50 p-3 rounded-lg">
                            <p className="text-xs font-semibold text-green-900">
                              {application.cvSnapshot.totalYearsOfExperience} years of experience
                            </p>
                          </div>
                        )}

                        {/* View Full CV Button */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => openStatusModal(application)}
                            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                          >
                            View Full CV Details →
                          </button>
                          {application.cv && (
                            <button
                              onClick={() => handleDownloadCV(application.cv._id || application.cv, application.cvSnapshot.fileName)}
                              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                              </svg>
                              Download
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Notes */}
                    {application.notes && (
                      <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-sm font-semibold text-blue-900 mb-2">Your Notes:</p>
                        <p className="text-sm text-blue-800">{application.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 lg:w-48">
                    <button
                      onClick={() => openStatusModal(application)}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                    >
                      Update Status
                    </button>
                    
                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {application.status !== 'Shortlisted' && application.status !== 'Accepted' && (
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'Shortlisted')}
                          className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded text-xs hover:bg-purple-200 transition-colors"
                        >
                          Shortlist
                        </button>
                      )}
                      {application.status !== 'Accepted' && (
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'Accepted', 'Congratulations! You have been selected.')}
                          className="px-3 py-1.5 bg-green-100 text-green-700 rounded text-xs hover:bg-green-200 transition-colors"
                        >
                          Accept
                        </button>
                      )}
                      {application.status !== 'Rejected' && (
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'Rejected', 'Thank you for your application.')}
                          className="px-3 py-1.5 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200 transition-colors"
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
              disabled={filters.page === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-gray-700">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
            <button
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
              disabled={filters.page === pagination.totalPages}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Status Update Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-3xl w-full p-6 my-8">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">Application Details</h3>
              <button 
                onClick={() => setSelectedApplication(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Applicant Info */}
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Applicant Information</h4>
              <p className="text-sm"><span className="font-medium">Name:</span> {selectedApplication.applicant?.name}</p>
              <p className="text-sm"><span className="font-medium">Email:</span> {selectedApplication.applicant?.email}</p>
              <p className="text-sm"><span className="font-medium">Applied:</span> {new Date(selectedApplication.appliedAt).toLocaleDateString()}</p>
            </div>

            {/* CV Details */}
            {selectedApplication.cvSnapshot && (
              <div className="border-t border-b border-gray-200 py-4 mb-4 max-h-96 overflow-y-auto">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-semibold text-gray-900">CV Details (Snapshot at time of application)</h4>
                  {selectedApplication.cv && (
                    <button
                      onClick={() => handleDownloadCV(selectedApplication.cv._id || selectedApplication.cv, selectedApplication.cvSnapshot.fileName)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download CV
                    </button>
                  )}
                </div>
                
                {/* Technical Skills */}
                {selectedApplication.cvSnapshot.technicalSkills?.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Technical Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedApplication.cvSnapshot.technicalSkills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          {skill.name} {skill.proficiency && `(${skill.proficiency})`}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Soft Skills */}
                {selectedApplication.cvSnapshot.softSkills?.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Soft Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedApplication.cvSnapshot.softSkills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Experience */}
                {selectedApplication.cvSnapshot.experience?.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Work Experience:</p>
                    <div className="space-y-3">
                      {selectedApplication.cvSnapshot.experience.map((exp, idx) => (
                        <div key={idx} className="bg-gray-50 p-3 rounded">
                          <p className="font-medium text-sm">{exp.title} at {exp.company}</p>
                          {exp.location && <p className="text-xs text-gray-600">{exp.location}</p>}
                          {exp.startDate && (
                            <p className="text-xs text-gray-500">
                              {new Date(exp.startDate).toLocaleDateString()} - {exp.current ? 'Present' : exp.endDate ? new Date(exp.endDate).toLocaleDateString() : 'N/A'}
                            </p>
                          )}
                          {exp.description && <p className="text-xs text-gray-700 mt-1">{exp.description}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {selectedApplication.cvSnapshot.education?.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Education:</p>
                    <div className="space-y-2">
                      {selectedApplication.cvSnapshot.education.map((edu, idx) => (
                        <div key={idx} className="bg-gray-50 p-3 rounded">
                          <p className="font-medium text-sm">{edu.degree} in {edu.field}</p>
                          <p className="text-xs text-gray-600">{edu.institution}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Certifications */}
                {selectedApplication.cvSnapshot.certifications?.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Certifications:</p>
                    <div className="space-y-2">
                      {selectedApplication.cvSnapshot.certifications.map((cert, idx) => (
                        <div key={idx} className="bg-purple-50 p-2 rounded text-sm">
                          <p className="font-medium">{cert.name}</p>
                          {cert.issuer && <p className="text-xs text-gray-600">{cert.issuer}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Summary */}
                {selectedApplication.cvSnapshot.summary && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Professional Summary:</p>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">{selectedApplication.cvSnapshot.summary}</p>
                  </div>
                )}
              </div>
            )}

            {/* Cover Letter */}
            {selectedApplication.coverLetter && (
              <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm font-semibold text-blue-900 mb-2">Cover Letter:</p>
                <p className="text-sm text-blue-800">{selectedApplication.coverLetter}</p>
              </div>
            )}
            
            {/* Status Update Form */}
            <div className="space-y-4 border-t pt-4">
              <h4 className="font-semibold text-gray-900">Update Status</h4>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={updateStatus}
                  onChange={(e) => setUpdateStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows="4"
                  maxLength="1000"
                  placeholder="Add notes for the applicant..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => setSelectedApplication(null)}
                  disabled={updating}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleStatusUpdate(selectedApplication._id, updateStatus, notes)}
                  disabled={updating}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                >
                  {updating ? 'Updating...' : 'Update'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobApplications;
