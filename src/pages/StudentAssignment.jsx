import React, { useState, useRef } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { ChevronLeft, UploadCloud, Clock, CheckCircle, FileText } from 'lucide-react';

const StudentAssignment = () => {
  const { id } = useParams();
  const user = useStore(state => state.user);
  const assignments = useStore(state => state.assignments);
  const submissions = useStore(state => state.submissions);
  const courses = useStore(state => state.courses);
  const submitAssignment = useStore(state => state.submitAssignment);
  
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const assignment = assignments.find(a => a.id === id);
  if (!assignment) return <Navigate to="/dashboard" replace />;
  
  const course = courses.find(c => c.id === assignment.courseId);
  const existingSubmission = submissions.find(s => s.assignmentId === id && s.studentId === user.id);


  const isOverdue = new Date(assignment.dueDate) < new Date();
  const canSubmit = !isOverdue || assignment.allowLate;

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!canSubmit) {
      alert("This assignment is overdue and late submissions are not allowed.");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadProgress(0);
            submitAssignment(id, user.id, file.name);
          }, 500);
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
    });
  };

  const getStatusBadge = () => {
    if (!existingSubmission) {
      return isOverdue ? <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">Missing</span> : null;
    }
    
    switch(existingSubmission.status) {
      case 'Submitted':
        return <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1"><CheckCircle size={14}/> Submitted</span>;
      case 'Late':
        return <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">Submitted Late</span>;
      case 'Graded':
        const passed = existingSubmission.grade >= 50; // assuming out of 100
        return <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${passed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <CheckCircle size={14}/> Graded: {existingSubmission.grade}/100
        </span>;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Link to={`/student/courses/${course?.id}`} className="inline-flex items-center text-sm text-indigo-600 hover:underline mb-6">
        <ChevronLeft size={16} />
        Back to Course
      </Link>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="p-6 md:p-8 border-b border-gray-100">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{assignment.title}</h1>
              <p className="text-gray-500">{course?.title}</p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-2">
              <span className={`flex items-center gap-1 font-medium ${isOverdue ? 'text-red-600' : 'text-gray-600'}`}>
                <Clock size={18} />
                Due {formatDate(assignment.dueDate)}
              </span>
              {getStatusBadge()}
            </div>
          </div>
          
          <div className="prose max-w-none text-gray-700 mt-6 pt-6 border-t border-gray-100">
            <h3 className="text-lg font-semibold mb-2">Instructions</h3>
            <p className="whitespace-pre-wrap">{assignment.instructions}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Work</h3>
        
        {existingSubmission && (
          <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white shadow-sm rounded-md text-indigo-600">
                <FileText size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900">{existingSubmission.fileName}</p>
                <p className="text-xs text-gray-500">Submitted on {formatDate(existingSubmission.submittedAt)}</p>
              </div>
            </div>
            
            {existingSubmission.status === 'Graded' && (
              <div className="bg-white p-3 rounded-md shadow-sm border border-gray-200 min-w-[200px]">
                <p className="text-sm font-semibold text-gray-700 mb-1">Instructor Feedback:</p>
                <p className="text-sm text-gray-600 italic">"{existingSubmission.feedback || 'No written feedback provided.'}"</p>
              </div>
            )}
          </div>
        )}

        {(canSubmit && existingSubmission?.status !== 'Graded') && (
          <div>
            <div 
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${!isUploading ? 'border-gray-300 hover:bg-gray-50 cursor-pointer' : 'border-indigo-300 bg-indigo-50'}`}
              onClick={() => !isUploading && fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileUpload}
              />
              {isUploading ? (
                <div>
                  <p className="text-indigo-600 font-medium mb-3">Uploading... {uploadProgress}%</p>
                  <div className="w-full bg-indigo-200 rounded-full h-2 max-w-xs mx-auto">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-200" 
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <UploadCloud size={40} className="text-gray-400 mb-3" />
                  <p className="text-gray-700 font-medium mb-1">
                    {existingSubmission ? 'Upload a new version' : 'Click or drag file to submit your work'}
                  </p>
                  <p className="text-sm text-gray-500">PDF, ZIP, DOCX up to 50MB</p>
                </div>
              )}
            </div>
          </div>
        )}
        
        {(!canSubmit && !existingSubmission) && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-100">
            This assignment is overdue and no longer accepting submissions.
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentAssignment;
