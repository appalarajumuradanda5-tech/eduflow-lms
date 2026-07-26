import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import useDebounce from '../hooks/useDebounce';
import Pagination from '../components/Pagination';
import { CheckCircle, Clock, FileText, Award, Search, Filter, RefreshCw } from 'lucide-react';

const StudentGrades = () => {
  const user = useStore(state => state.user);
  const allSubmissions = useStore(state => state.submissions);
  const submissions = useMemo(() => allSubmissions.filter(s => s.studentId === user.id), [allSubmissions, user.id]);
  const allQuizAttempts = useStore(state => state.quizAttempts);
  const quizAttempts = useMemo(() => allQuizAttempts.filter(qa => qa.studentId === user.id), [allQuizAttempts, user.id]);
  const assignments = useStore(state => state.assignments);
  const quizzes = useStore(state => state.quizzes);
  const courses = useStore(state => state.courses);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All'); // All, Graded, Submitted, Late
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Debounced search
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  // Reset page to 1 on filter/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, selectedStatus]);

  const gradeData = useMemo(() => {
    const subs = submissions.map(sub => {
      const assignment = assignments.find(a => a.id === sub.assignmentId);
      const course = assignment ? courses.find(c => c.id === assignment.courseId) : null;
      return {
        ...sub,
        itemTitle: assignment?.title || 'Unknown Assignment',
        courseTitle: course?.title || 'Unknown Course',
        category: course?.category || 'General',
        type: 'assignment'
      };
    });
    
    const attempts = quizAttempts.map(qa => {
      const quiz = quizzes.find(q => q.id === qa.quizId);
      const course = quiz ? courses.find(c => c.id === quiz.courseId) : null;
      return {
        id: qa.id,
        assignmentId: qa.quizId, // generic ref id
        status: 'Graded',
        grade: qa.score,
        feedback: 'Auto-graded',
        submittedAt: qa.submittedAt,
        itemTitle: quiz?.title || 'Unknown Quiz',
        courseTitle: course?.title || 'Unknown Course',
        category: course?.category || 'General',
        type: 'quiz'
      };
    });

    return [...subs, ...attempts].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  }, [submissions, assignments, courses, quizAttempts, quizzes]);

  // Filter grade history
  const filteredGrades = useMemo(() => gradeData.filter(item => {
    const matchesSearch = 
      item.itemTitle.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      item.courseTitle.toLowerCase().includes(debouncedSearchTerm.toLowerCase());

    const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus;

    return matchesSearch && matchesStatus;
  }), [gradeData, debouncedSearchTerm, selectedStatus]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredGrades.length / itemsPerPage);
  const paginatedGrades = filteredGrades.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedStatus('All');
    setCurrentPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Grades & Feedback</h1>
          <p className="text-gray-500 text-sm mt-1">Review your submitted coursework grades and instructor comments.</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search assignments or courses..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-indigo-600 outline-none text-sm"
          />
          <Search className="absolute left-3.5 top-2.5 text-gray-400" size={18} />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
              <Filter size={14} /> Status:
            </span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 bg-white outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="All">All Statuses</option>
              <option value="Graded">Graded</option>
              <option value="Submitted">Submitted (Pending)</option>
              <option value="Late">Submitted Late</option>
            </select>
          </div>

          {(searchTerm || selectedStatus !== 'All') && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
            >
              <RefreshCw size={12} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Table view */}
      {filteredGrades.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
          <Award size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-1">No grade records found</h3>
          <p className="text-gray-500 text-sm mb-4">No submissions matched your search query or selected filter.</p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-indigo-50 text-indigo-600 font-semibold text-xs rounded-xl hover:bg-indigo-100 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/80 border-b border-gray-100">
                    <th className="p-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Assignment</th>
                    <th className="p-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Course</th>
                    <th className="p-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Status</th>
                    <th className="p-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Grade</th>
                    <th className="p-4 font-bold text-gray-600 text-xs uppercase tracking-wider">Feedback</th>
                    <th className="p-4 font-bold text-gray-600 text-xs uppercase tracking-wider text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedGrades.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-gray-900 text-sm flex items-center gap-2">
                          <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded uppercase">{item.type}</span>
                          {item.itemTitle}
                        </div>
                        <div className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                          <Clock size={12} />
                          Submitted {new Date(item.submittedAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="p-4 text-xs font-semibold text-gray-600">{item.courseTitle}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          item.status === 'Graded' ? 'bg-emerald-100 text-emerald-800' :
                          item.status === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {item.status === 'Graded' && <CheckCircle size={12} />}
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {item.grade !== null ? (
                          <span className="font-extrabold text-gray-900 text-base">{item.grade}<span className="text-gray-400 font-normal text-xs">/100</span></span>
                        ) : (
                          <span className="text-gray-400 italic text-xs">Pending grade</span>
                        )}
                      </td>
                      <td className="p-4 max-w-xs">
                        {item.feedback ? (
                          <p className="text-xs text-gray-600 line-clamp-2 italic" title={item.feedback}>"{item.feedback}"</p>
                        ) : (
                          <span className="text-gray-400 italic text-xs">No feedback</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <Link 
                          to={item.type === 'quiz' ? `/student/quizzes/${item.assignmentId}/results` : `/student/assignments/${item.assignmentId}`}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors inline-flex"
                          title="View Details"
                        >
                          <FileText size={18} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredGrades.length}
            itemsPerPage={itemsPerPage}
            itemLabel="grade records"
          />
        </div>
      )}
    </div>
  );
};

export default StudentGrades;
