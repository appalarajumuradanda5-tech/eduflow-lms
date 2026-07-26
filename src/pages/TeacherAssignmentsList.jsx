import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import useDebounce from '../hooks/useDebounce';
import Pagination from '../components/Pagination';
import { Search, FileText, ChevronRight, Clock, CheckCircle } from 'lucide-react';

const TeacherAssignmentsList = () => {
  const user = useStore(state => state.user);
  
  const allCourses = useStore(state => state.courses);
  const myCourses = useMemo(() => allCourses.filter(c => c.instructorId === user.id), [allCourses, user.id]);
  
  const allAssignments = useStore(state => state.assignments);
  const assignments = useMemo(() => allAssignments.filter(a => myCourses.some(c => c.id === a.courseId)), [allAssignments, myCourses]);
  
  const allSubmissions = useStore(state => state.submissions);
  const submissions = useMemo(() => allSubmissions.filter(s => assignments.some(a => a.id === s.assignmentId)), [allSubmissions, assignments]);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  const assignmentData = useMemo(() => {
    return assignments.map(assignment => {
      const course = myCourses.find(c => c.id === assignment.courseId);
      const assignmentSubs = submissions.filter(s => s.assignmentId === assignment.id);
      
      const ungradedCount = assignmentSubs.filter(s => s.status === 'Submitted' || s.status === 'Late').length;
      const gradedCount = assignmentSubs.filter(s => s.status === 'Graded').length;
      
      return {
        ...assignment,
        courseTitle: course?.title || 'Unknown Course',
        ungradedCount,
        gradedCount,
        totalSubmissions: assignmentSubs.length,
      };
    });
  }, [assignments, myCourses, submissions]);

  const filteredAssignments = useMemo(() => {
    return assignmentData.filter(item => {
      return item.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || 
             item.courseTitle.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
    });
  }, [assignmentData, debouncedSearchTerm]);

  const totalPages = Math.ceil(filteredAssignments.length / itemsPerPage);
  const paginatedAssignments = filteredAssignments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assignments Hub</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and grade all assignments across your courses</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search assignments or courses..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedAssignments.map(assignment => (
          <div key={assignment.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full line-clamp-1">
                  {assignment.courseTitle}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{assignment.title}</h3>
              
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <Clock size={14} className={new Date(assignment.dueDate) < new Date() ? 'text-red-500' : 'text-amber-500'} />
                <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center justify-center p-2 bg-amber-50 rounded-xl border border-amber-100">
                <span className="text-xl font-bold text-amber-600">{assignment.ungradedCount}</span>
                <span className="text-[10px] uppercase text-amber-700 font-semibold text-center mt-1 tracking-wider">Needs Grading</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2 bg-emerald-50 rounded-xl border border-emerald-100">
                <span className="text-xl font-bold text-emerald-600">{assignment.gradedCount}</span>
                <span className="text-[10px] uppercase text-emerald-700 font-semibold text-center mt-1 tracking-wider">Graded</span>
              </div>
            </div>

            <Link 
              to={`/teacher/assignments/${assignment.id}`}
              className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white font-semibold rounded-xl transition-colors border border-indigo-100 text-sm"
            >
              Grade Submissions <ChevronRight size={16} />
            </Link>
          </div>
        ))}

        {paginatedAssignments.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
            <FileText className="mx-auto text-gray-300 mb-4" size={48} />
            <h3 className="text-lg font-semibold text-gray-700">No assignments found</h3>
            <p className="text-gray-500 mt-2 text-sm">You haven't created any assignments matching this search.</p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      )}
    </div>
  );
};

export default TeacherAssignmentsList;
