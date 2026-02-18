import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { cvAPI } from '../services/api';

const CVUpload = () => {
  const [cvFile, setCvFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [currentCV, setCurrentCV] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadCurrentCV();
  }, []);

  const loadCurrentCV = async () => {
    try {
      const response = await cvAPI.getCurrent();
      console.log('Current CV response:', response.data);
      // Backend returns { success, data: cv }
      if (response.data.success && response.data.data) {
        setCurrentCV(response.data.data);
      }
    } catch (error) {
      console.log('No CV uploaded yet', error);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload PDF or Word document only');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB
      alert('File size must be less than 10MB');
      return;
    }

    setCvFile(file);
  };

  const handleUpload = async () => {
    if (!cvFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('cv', cvFile);

    try {
      const response = await cvAPI.upload(formData);
      console.log('CV upload response:', response.data);
      
      // Backend returns { success, data: cv }
      // CV is automatically parsed during upload
      if (response.data.success && response.data.data) {
        const uploadedCV = response.data.data;
        setUploadSuccess(true);
        setCurrentCV(uploadedCV);
        setCvFile(null);
        
        // Reload CV data after a short delay to get updated parsing status
        setTimeout(() => {
          loadCurrentCV();
        }, 2000);
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      console.error('CV upload error:', error);
      alert(error.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = () => {
    if (!currentCV || !currentCV.parsedData) return;
    
    setEditData({
      technicalSkills: currentCV.parsedData.technicalSkills?.map(s => s.name).join(', ') || '',
      softSkills: currentCV.parsedData.softSkills?.join(', ') || '',
      totalYearsOfExperience: currentCV.parsedData.totalYearsOfExperience || 0,
      education: currentCV.parsedData.education || [],
      certifications: currentCV.parsedData.certifications?.map(c => c.name).join(', ') || '',
    });
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!currentCV || !editData) return;

    setSaving(true);
    try {
      // Convert edited data back to proper format
      const updatedParsedData = {
        technicalSkills: editData.technicalSkills
          .split(',')
          .map(skill => ({ name: skill.trim(), proficiency: 'Intermediate' }))
          .filter(s => s.name),
        softSkills: editData.softSkills
          .split(',')
          .map(skill => skill.trim())
          .filter(s => s),
        totalYearsOfExperience: parseInt(editData.totalYearsOfExperience) || 0,
        education: editData.education,
        certifications: editData.certifications
          .split(',')
          .map(cert => ({ name: cert.trim() }))
          .filter(c => c.name),
        // Keep existing data that we're not editing
        experience: currentCV.parsedData.experience || [],
        summary: currentCV.parsedData.summary || '',
        contact: currentCV.parsedData.contact || {},
      };

      await cvAPI.update(currentCV._id, { parsedData: updatedParsedData });
      await loadCurrentCV();
      setIsEditing(false);
      setEditData(null);
      alert('CV updated successfully!');
    } catch (error) {
      console.error('Failed to update CV:', error);
      alert(error.response?.data?.message || 'Failed to update CV');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!currentCV) return;
    
    if (!confirm('Are you sure you want to delete your CV? This action cannot be undone.')) {
      return;
    }

    try {
      await cvAPI.delete(currentCV._id);
      setCurrentCV(null);
      alert('CV deleted successfully');
    } catch (error) {
      console.error('Failed to delete CV:', error);
      alert(error.response?.data?.message || 'Failed to delete CV');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Upload Your CV</h2>
          <p className="text-gray-600 mb-8">
            Our AI will analyze your CV and extract your skills, qualifications, and experience
          </p>

          {currentCV && (
            <div className="mb-6 p-6 bg-green-50 border-2 border-green-200 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-green-800 font-bold text-lg">
                    ✓ Current CV: {currentCV.fileName}
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    Uploaded on {new Date(currentCV.uploadDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {currentCV.isParsed && (
                    <span className="px-3 py-1 bg-green-600 text-white rounded-full text-sm font-medium">
                      Analyzed ✓
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {currentCV.isParsed && (
                <div className="flex space-x-3 mb-4">
                  <button
                    onClick={handleEdit}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium flex items-center"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit CV Data
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium flex items-center"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete CV
                  </button>
                </div>
              )}

              {/* Edit Mode */}
              {isEditing && editData ? (
                <div className="mt-4 p-6 bg-white rounded-lg border-2 border-indigo-300">
                  <h4 className="font-bold text-gray-800 mb-4 text-lg">Edit CV Information</h4>
                  
                  <div className="space-y-4">
                    {/* Technical Skills */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Technical Skills (comma-separated)
                      </label>
                      <textarea
                        value={editData.technicalSkills}
                        onChange={(e) => setEditData({ ...editData, technicalSkills: e.target.value })}
                        rows="3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="React, JavaScript, Python, etc."
                      />
                    </div>

                    {/* Soft Skills */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Soft Skills (comma-separated)
                      </label>
                      <textarea
                        value={editData.softSkills}
                        onChange={(e) => setEditData({ ...editData, softSkills: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="Communication, Leadership, Teamwork, etc."
                      />
                    </div>

                    {/* Years of Experience */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Total Years of Experience
                      </label>
                      <input
                        type="number"
                        value={editData.totalYearsOfExperience}
                        onChange={(e) => setEditData({ ...editData, totalYearsOfExperience: e.target.value })}
                        min="0"
                        max="50"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    {/* Certifications */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Certifications (comma-separated)
                      </label>
                      <textarea
                        value={editData.certifications}
                        onChange={(e) => setEditData({ ...editData, certifications: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="AWS Certified, Google Analytics, etc."
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3 mt-6">
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                    >
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      disabled={saving}
                      className="px-6 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                /* Show Parsed Data */
                currentCV.isParsed && currentCV.parsedData && (
                  <div className="mt-4 pt-4 border-t border-green-300">
                    <h4 className="font-semibold text-gray-800 mb-3">📊 Extracted Information:</h4>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Technical Skills */}
                    {currentCV.parsedData.technicalSkills && currentCV.parsedData.technicalSkills.length > 0 && (
                      <div className="bg-white p-4 rounded-lg">
                        <h5 className="font-semibold text-gray-700 mb-2 flex items-center">
                          <span className="mr-2">💻</span>
                          Technical Skills ({currentCV.parsedData.technicalSkills.length})
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {currentCV.parsedData.technicalSkills.slice(0, 10).map((skill, idx) => (
                            <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                              {skill.name}
                            </span>
                          ))}
                          {currentCV.parsedData.technicalSkills.length > 10 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm">
                              +{currentCV.parsedData.technicalSkills.length - 10} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Soft Skills */}
                    {currentCV.parsedData.softSkills && currentCV.parsedData.softSkills.length > 0 && (
                      <div className="bg-white p-4 rounded-lg">
                        <h5 className="font-semibold text-gray-700 mb-2 flex items-center">
                          <span className="mr-2">🤝</span>
                          Soft Skills ({currentCV.parsedData.softSkills.length})
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {currentCV.parsedData.softSkills.slice(0, 8).map((skill, idx) => (
                            <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">
                              {skill}
                            </span>
                          ))}
                          {currentCV.parsedData.softSkills.length > 8 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm">
                              +{currentCV.parsedData.softSkills.length - 8} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Experience */}
                    <div className="bg-white p-4 rounded-lg">
                      <h5 className="font-semibold text-gray-700 mb-2 flex items-center">
                        <span className="mr-2">💼</span>
                        Experience
                      </h5>
                      <p className="text-2xl font-bold text-indigo-600">
                        {currentCV.parsedData.totalYearsOfExperience || 0} years
                      </p>
                      {currentCV.parsedData.experience && currentCV.parsedData.experience.length > 0 && (
                        <p className="text-sm text-gray-600 mt-1">
                          {currentCV.parsedData.experience.length} position(s) found
                        </p>
                      )}
                    </div>

                    {/* Education */}
                    {currentCV.parsedData.education && currentCV.parsedData.education.length > 0 && (
                      <div className="bg-white p-4 rounded-lg">
                        <h5 className="font-semibold text-gray-700 mb-2 flex items-center">
                          <span className="mr-2">🎓</span>
                          Education ({currentCV.parsedData.education.length})
                        </h5>
                        {currentCV.parsedData.education.slice(0, 2).map((edu, idx) => (
                          <p key={idx} className="text-sm text-gray-600">
                            {edu.degree} {edu.field && `in ${edu.field}`}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Certifications */}
                    {currentCV.parsedData.certifications && currentCV.parsedData.certifications.length > 0 && (
                      <div className="bg-white p-4 rounded-lg">
                        <h5 className="font-semibold text-gray-700 mb-2 flex items-center">
                          <span className="mr-2">🏆</span>
                          Certifications ({currentCV.parsedData.certifications.length})
                        </h5>
                        {currentCV.parsedData.certifications.slice(0, 2).map((cert, idx) => (
                          <p key={idx} className="text-sm text-gray-600">
                            {cert.name}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex space-x-3">
                    <Link
                      to="/recommendations"
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                    >
                      View Job Recommendations
                    </Link>
                    <Link
                      to="/jobs"
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm font-medium"
                    >
                      Browse All Jobs
                    </Link>
                  </div>
                </div>
                )
              )}

              {!currentCV.isParsed && (
                <div className="mt-4 p-3 bg-yellow-100 rounded text-sm text-yellow-800">
                  ⏳ Your CV is being analyzed. This may take a few moments...
                </div>
              )}
            </div>
          )}

          <div
            className={`relative border-3 border-dashed rounded-lg p-12 text-center transition ${
              dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {cvFile ? (
              <div>
                <p className="text-lg font-medium text-green-600 mb-2">✓ {cvFile.name}</p>
                <p className="text-sm text-gray-500">{(cvFile.size / 1024).toFixed(2)} KB</p>
              </div>
            ) : (
              <div>
                <p className="text-lg font-medium text-gray-700 mb-2">
                  Drag and drop your CV here, or click to browse
                </p>
                <p className="text-sm text-gray-500">PDF, DOC, DOCX up to 10MB</p>
              </div>
            )}

            <input
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />
          </div>

          {cvFile && (
            <div className="mt-6 flex space-x-4">
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {uploading ? 'Uploading & Analyzing...' : 'Upload & Analyze'}
              </button>
              <button
                onClick={() => setCvFile(null)}
                className="px-6 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Clear
              </button>
            </div>
          )}

          {uploadSuccess && (
            <div className="mt-6 p-4 bg-green-100 border-2 border-green-400 rounded-lg">
              <p className="text-green-800 font-semibold mb-2">
                ✓ CV uploaded and analyzed successfully!
              </p>
              <p className="text-green-700 text-sm">
                Scroll up to see the extracted information from your CV. You can now browse jobs and get personalized recommendations.
              </p>
            </div>
          )}

          <div className="mt-8 border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What happens next?</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-indigo-600 mr-3">1.</span>
                <span className="text-gray-700">AI analyzes and extracts information from your CV</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-3">2.</span>
                <span className="text-gray-700">Your skills and qualifications are identified</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-3">3.</span>
                <span className="text-gray-700">Jobs are matched based on your profile</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-3">4.</span>
                <span className="text-gray-700">You receive personalized improvement recommendations</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVUpload;
