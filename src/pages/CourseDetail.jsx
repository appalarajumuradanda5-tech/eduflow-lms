import React, { useState, useMemo } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import useStore from '../store/useStore';
import MaterialTab from '../components/MaterialTab';
import AssignmentTab from '../components/AssignmentTab';
import QuizTab from '../components/QuizTab';
import DiscussionTab from '../components/DiscussionTab';
import LiveClassesTab from '../components/LiveClassesTab';
import { ChevronLeft, Users, UserCheck } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams();
  const user = useStore(state => state.user);
  const courses = useStore(state => state.courses);
  const users = useStore(state => state.users);
  
  const course = courses.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState('materials');

  if (!course) {
    return <Navigate to="/dashboard" replace />;
  }

  // Security check: If student, they must be enrolled to view detail
  if (user.role === 'student' && !course.enrolledStudentIds?.includes(user.id)) {
    return <Navigate to="/student/catalog" replace />;
  }

  // Security check: If teacher, they must own the course to edit/view details
  if (user.role === 'teacher' && course.instructorId !== user.id) {
    return <Navigate to="/teacher/courses" replace />;
  }

  const isTeacher = user.role === 'teacher';
  const backLink = isTeacher ? '/teacher/courses' : '/student/courses';

  // Retrieve full student object details for enrolled students
  const enrolledStudents = useMemo(() => users.filter(u => course.enrolledStudentIds?.includes(u.id)), [users, course.enrolledStudentIds]);

  return (
    <div className="max-w-7xl mx-auto flex flex-col h-full space-y-6">
      {/* Header */}
      <div>
        <Link to={backLink} className="inline-flex items-center text-xs font-semibold text-indigo-600 hover:underline mb-3">
          <ChevronLeft size={16} />
          Back to Courses
        </Link>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">{course.title}</h1>
            <p className="text-gray-600 text-sm max-w-3xl leading-relaxed">{course.description}</p>
          </div>
          <span className="bg-indigo-50 text-indigo-700 text-xs font-extrabold px-3 py-1.5 rounded-xl border border-indigo-100 shrink-0">
            {course.category}
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 flex-shrink-0">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('materials')}
            className={`whitespace-nowrap pb-3 px-1 border-b-2 font-bold text-sm transition-colors ${activeTab === 'materials' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Course Materials
          </button>
          <button
            onClick={() => setActiveTab('assignments')}
            className={`whitespace-nowrap pb-3 px-1 border-b-2 font-bold text-sm transition-colors ${activeTab === 'assignments' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Assignments
          </button>
          <button
            onClick={() => setActiveTab('quizzes')}
            className={`whitespace-nowrap pb-3 px-1 border-b-2 font-bold text-sm transition-colors ${activeTab === 'quizzes' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Quizzes
          </button>
          <button
            onClick={() => setActiveTab('discussions')}
            className={`whitespace-nowrap pb-3 px-1 border-b-2 font-bold text-sm transition-colors ${activeTab === 'discussions' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Discussions
          </button>
          <button
            onClick={() => setActiveTab('live')}
            className={`whitespace-nowrap pb-3 px-1 border-b-2 font-bold text-sm transition-colors ${activeTab === 'live' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            Live Classes
          </button>
          {isTeacher && (
            <button
              onClick={() => setActiveTab('students')}
              className={`whitespace-nowrap pb-3 px-1 border-b-2 font-bold text-sm transition-colors ${activeTab === 'students' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Enrolled Students ({enrolledStudents.length})
            </button>
          )}
        </nav>
      </div>

      {/* Tab Content Area */}
      <div className="flex-1 overflow-y-auto pb-8">
        {activeTab === 'materials' && <MaterialTab courseId={course.id} isTeacher={isTeacher} />}
        {activeTab === 'assignments' && <AssignmentTab courseId={course.id} isTeacher={isTeacher} />}
        {activeTab === 'quizzes' && <QuizTab courseId={course.id} isTeacher={isTeacher} />}
        {activeTab === 'discussions' && <DiscussionTab courseId={course.id} isTeacher={isTeacher} />}
        {activeTab === 'live' && <LiveClassesTab courseId={course.id} isTeacher={isTeacher} />}
        {activeTab === 'students' && isTeacher && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="text-indigo-600" size={20} />
              <h3 className="text-base font-extrabold text-gray-900">Enrolled Students Roster</h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">Students currently registered for this course.</p>
            {enrolledStudents.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {enrolledStudents.map(student => (
                  <li key={student.id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.email}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <UserCheck size={12} /> Active Student
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 italic text-xs">No students enrolled in this course yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;
