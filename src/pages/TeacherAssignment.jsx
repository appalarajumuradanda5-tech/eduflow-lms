import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import useStore from '../store/useStore';
import useDebounce from '../hooks/useDebounce';
import Pagination from '../components/Pagination';
import { ChevronLeft, Search, FileText, CheckCircle, Clock, Download, Award } from 'lucide-react';

const TeacherAssignment = () => {
  const { id } = useParams();
  const user = useStore(state => state.user);
  const assignments = useStore(state => state.assignments);
  const submissions = useStore(state => state.submissions);
  const courses = useStore(state => state.courses);
  const users = useStore(state => state.users);
  const gradeSubmission = useStore(state => state.gradeSubmission);

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, graded, ungraded
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  // Grading form state
  const [gradeInput, setGradeInput] = useState('');
  const [feedbackInput, setFeedbackInput] = useState('');

  // Debounced search
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  // Reset to page 1 on filter/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, filter]);

  const assignment = assignments.find(a => a.id === id);
  if (!assignment) return <Navigate to="/teacher/courses" replace />;
  
  const course = courses.find(c => c.id === assignment.courseId);
  if (!course || course.instructorId !== user.id) return <Navigate to="/teacher/courses" replace />;

  const enrolledStudents = useMemo(() => users.filter(u => course.enrolledStudentIds?.includes(u.id)), [users, course.enrolledStudentIds]);
  const assignmentSubmissions = useMemo(() => submissions.filter(s => s.assignmentId === id), [submissions, id]);

  // Merge students with their submissions and apply filters
  const studentData = useMemo(() => {
    let data = enrolledStudents.map(student => {
      const sub = assignmentSubmissions.find(s => s.studentId === student.id);
      return {
        ...student,
        submission: sub || null,
        status: sub ? sub.status : 'Missing'
      };
    });

    return data.filter(student => {
      const matchesSearch = 
        student.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(debouncedSearchTerm.toLowerCase());

      if (!matchesSearch) return false;
      
      if (filter === 'graded') return student.status === 'Graded';
      if (filter === 'ungraded') return student.status === 'Submitted' || student.status === 'Late';
      return true; // all
    });
  }, [enrolledStudents, assignmentSubmissions, debouncedSearchTerm, filter]);

  // Pagination calculation
  const totalPages = Math.ceil(studentData.length / itemsPerPage);
  const paginatedStudents = studentData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
    if (student.submission && student.submission.status === 'Graded') {
      setGradeInput(student.submission.grade || '');
      setFeedbackInput(student.submission.feedback || '');
    } else {
      setGradeInput('');
      setFeedbackInput('');
    }
  };

  const handleGradeSubmit = (e) => {
    e.preventDefault();
    if (selectedStudent?.submission) {
      gradeSubmission(selectedStudent.submission.id, Number(gradeInput), feedbackInput);
      // Update local state to reflect immediately
      setSelectedStudent(prev => ({
        ...prev,
        submission: {
          ...prev.submission,
          grade: Number(gradeInput),
          feedback: feedbackInput,
          status: 'Graded'
        },
        status: 'Graded'
      }));
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
    });
  };

  return (
    <div className="flex flex-col h-full -mx-4 md:-mx-8 -mt-4 md:-mt-8">
      {/* Header Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link to={`/teacher/courses/${course.id}`} className="inline-flex items-center text-xs font-semibold text-indigo-600 hover:underline mb-1">
            <ChevronLeft size={16} />
            Back to {course.title}
          </Link>
          <h1 className="text-xl font-bold text-gray-900">{assignment.title}</h1>
          <p className="text-gray-500 text-xs">Submissions Inbox & Grading Portal</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-gray-500">
            Due: {formatDate(assignment.dueDate)}
          </span>
        </div>
      </div>

      {/* Main Inbox split view */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Sidebar - Student List */}
        <div className="w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
          <div className="p-4 border-b border-gray-100 space-y-3">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search students..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-600 outline-none"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={14} />
            </div>
            
            <div className="flex gap-1.5">
              <button 
                onClick={() => setFilter('all')}
                className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilter('ungraded')}
                className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${filter === 'ungraded' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                Needs Grading
              </button>
              <button 
                onClick={() => setFilter('graded')}
                className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${filter === 'graded' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                Graded
              </button>
            </div>
          </div>

          {/* Paginated student list */}
          <div className="flex-1 overflow-y-auto">
            <ul className="divide-y divide-gray-100">
              {paginatedStudents.map(student => (
                <li 
                  key={student.id} 
                  onClick={() => handleSelectStudent(student)}
                  className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${selectedStudent?.id === student.id ? 'bg-indigo-50 border-l-4 border-indigo-600' : 'border-l-4 border-transparent'}`}
                >
                  <div className="flex justify-between items-start">
                    <p className="font-semibold text-gray-900 text-sm">{student.name}</p>
                    {student.status === 'Missing' && <span className="text-rose-600 font-bold text-[10px] uppercase bg-rose-50 px-2 py-0.5 rounded">Missing</span>}
                    {(student.status === 'Submitted' || student.status === 'Late') && <span className="text-amber-700 font-bold text-[10px] uppercase bg-amber-50 px-2 py-0.5 rounded">Pending</span>}
                    {student.status === 'Graded' && <span className="text-emerald-700 font-bold text-[10px] uppercase bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1"><CheckCircle size={10}/> {student.submission?.grade}%</span>}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{student.email}</p>
                </li>
              ))}
              {paginatedStudents.length === 0 && (
                <li className="p-8 text-center text-gray-400 text-xs italic">
                  No students match filters.
                </li>
              )}
            </ul>
          </div>

          {/* Subscriptions pagination */}
          <div className="p-2 border-t border-gray-100">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={studentData.length}
              itemsPerPage={itemsPerPage}
              itemLabel="students"
            />
          </div>
        </div>

        {/* Right Side - Grading Workspace */}
        <div className="flex-1 bg-gray-50 p-6 overflow-y-auto">
          {selectedStudent ? (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-100">
                  <div>
                    <h2 className="text-xl font-extrabold text-gray-900">{selectedStudent.name}</h2>
                    <p className="text-xs text-gray-500">{selectedStudent.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    selectedStudent.status === 'Missing' ? 'bg-rose-100 text-rose-800' : 
                    selectedStudent.status === 'Graded' ? 'bg-emerald-100 text-emerald-800' : 
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {selectedStudent.status}
                  </span>
                </div>

                {selectedStudent.submission ? (
                  <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white text-indigo-600 rounded-xl shadow-sm">
                        <FileText size={22} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{selectedStudent.submission.fileName}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                          <Clock size={12} /> Submitted {formatDate(selectedStudent.submission.submittedAt)}
                        </p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1 px-3 py-2 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 transition-colors">
                      <Download size={14} /> Download
                    </button>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-400 text-xs italic bg-gray-50 rounded-xl">
                    No work submitted yet for this assignment.
                  </div>
                )}
              </div>

              {selectedStudent.submission && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-base font-extrabold text-gray-900 mb-4 flex items-center gap-2">
                    <Award className="text-indigo-600" size={20} />
                    Grade & Instructor Feedback
                  </h3>
                  <form onSubmit={handleGradeSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Score (Out of 100)
                      </label>
                      <input 
                        type="number" 
                        min="0" max="100"
                        required
                        value={gradeInput}
                        onChange={(e) => setGradeInput(e.target.value)}
                        className="w-full sm:w-40 px-3 py-2 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-indigo-600 outline-none"
                        placeholder="e.g. 92"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Feedback Comments
                      </label>
                      <textarea 
                        required
                        value={feedbackInput}
                        onChange={(e) => setFeedbackInput(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-600 outline-none h-28 resize-none"
                        placeholder="Provide detailed feedback for the student..."
                      />
                    </div>

                    <button 
                      type="submit"
                      className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                      Save & Publish Grade
                    </button>
                  </form>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 text-sm italic">
              Select a student from the inbox panel to view and grade their work.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherAssignment;
