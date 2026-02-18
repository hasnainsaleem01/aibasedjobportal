import React, { useState, useEffect } from 'react';
import { applicationAPI, cvAPI } from '../services/api';

const ApplyModal = ({ isOpen, onClose, job, onApplicationSubmit }) => {
  const [cvList, setCvList] = useState([]);
  const [selectedCV, setSelectedCV] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingCVs, setLoadingCVs] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchUserCVs();
    }
  }, [isOpen]);

  const fetchUserCVs = async () => {
    setLoadingCVs(true);
    try {
      const response = await cvAPI.getCurrent();
      // Backend returns { success: true, data: cv }
      if (response.data.success && response.data.data) {
        setCvList([response.data.data]);
        setSelectedCV(response.data.data._id);
      } else {
        setCvList([]);
      }
    } catch (err) {
      console.error('Error fetching CVs:', err);
      // If 404, user has no CV
      if (err.response?.status === 404) {
        setCvList([]);
      } else {
        setError('Failed to load your CV. Please upload a CV first.');
      }
    } finally {
      setLoadingCVs(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedCV) {
      setError('Please select a CV');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await applicationAPI.apply(job._id, {
        cvId: selectedCV,
        coverLetter: coverLetter.trim(),
      });

      if (onApplicationSubmit) {
        onApplicationSubmit(response.data);
      }

      // Reset form
      setCoverLetter('');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-t-xl">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">Apply for Position</h2>
              <p className="text-indigo-100 mt-1">{job?.title} at {job?.company}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start space-x-2">
              <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* CV Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Your CV <span className="text-red-500">*</span>
            </label>
            {loadingCVs ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              </div>
            ) : cvList.length === 0 ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-yellow-800">No CV Found</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      You need to upload your CV before applying. Please go to{' '}
                      <a href="/upload-cv" className="underline font-semibold">CV Upload</a> page first.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <select
                value={selectedCV}
                onChange={(e) => setSelectedCV(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              >
                <option value="">Choose a CV</option>
                {cvList.map((cv) => (
                  <option key={cv._id} value={cv._id}>
                    {cv.fileName} (Uploaded: {new Date(cv.uploadDate).toLocaleDateString()})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Cover Letter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Cover Letter (Optional)
            </label>
            <textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              rows="8"
              maxLength="2000"
              placeholder="Tell the employer why you're a great fit for this position..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
            <div className="text-right text-sm text-gray-500 mt-1">
              {coverLetter.length}/2000 characters
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Application Tips
            </h4>
            <ul className="text-sm text-blue-800 space-y-1 ml-7">
              <li>• Make sure your CV is up-to-date</li>
              <li>• Customize your cover letter for this position</li>
              <li>• Highlight relevant skills and experience</li>
              <li>• Proofread before submitting</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || cvList.length === 0}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Submit Application</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyModal;
