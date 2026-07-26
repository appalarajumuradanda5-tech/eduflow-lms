import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { 
  BookOpen, 
  Users, 
  FileText, 
  Award, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  AlertCircle,
  GraduationCap
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const TeacherDashboard = ({ user }) => {
  const allCourses = useStore(state => state.courses);
  const allAssignments = useStore(state => state.assignments);
  const allSubmissions = useStore(state => state.submissions);

  const courses = useMemo(() => allCourses.filter(c => c.instructorId === user.id), [allCourses, user.id]);
  const assignments = useMemo(() => allAssignments.filter(a => courses.some(c => c.id === a.courseId)), [allAssignments, courses]);
  const submissions = useMemo(() => allSubmissions.filter(s => assignments.some(a => a.id === s.assignmentId)), [allSubmissions, assignments]);
  
  const totalStudents = courses.reduce((acc, curr) => acc + (curr.enrolledStudentIds?.length || 0), 0);
  const ungradedSubmissions = submissions.filter(s => s.status === 'Submitted' || s.status === 'Late');
  const gradedSubmissions = submissions.filter(s => s.status === 'Graded');

  // Chart 1: Submissions per Course (Bar Chart)
  const submissionsChartData = useMemo(() => {
    return courses.map(course => {
      const courseAssignments = assignments.filter(a => a.courseId === course.id);
      const courseSubmissions = submissions.filter(s => courseAssignments.some(a => a.id === s.assignmentId));
      return {
        name: course.title.length > 18 ? course.title.substring(0, 16) + '...' : course.title,
        submissions: courseSubmissions.length,
        assignments: courseAssignments.length
      };
    });
  }, [courses, assignments, submissions]);

  // Chart 2: Submission Status Distribution (Pie Chart)
  const pieData = useMemo(() => {
    const statusCounts = {
      Graded: gradedSubmissions.length,
      Pending: submissions.filter(s => s.status === 'Submitted').length,
      Late: submissions.filter(s => s.status === 'Late').length,
    };
    return [
      { name: 'Graded', value: statusCounts.Graded, color: '#10B981' },
      { name: 'Needs Grading', value: statusCounts.Pending, color: '#6366F1' },
      { name: 'Late Submissions', value: statusCounts.Late, color: '#F59E0B' },
    ].filter(d => d.value > 0);
  }, [gradedSubmissions.length, submissions]);

  return (
    <div className="space-y-8">
      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Active Courses</p>
            <p className="text-3xl font-extrabold text-gray-900">{courses.length}</p>
            <p className="text-xs text-indigo-600 font-medium mt-1">Instructor portal</p>
          </div>
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl">
            <BookOpen size={28} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Total Enrolled</p>
            <p className="text-3xl font-extrabold text-gray-900">{totalStudents}</p>
            <p className="text-xs text-blue-600 font-medium mt-1">Across all courses</p>
          </div>
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <Users size={28} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Assignments</p>
            <p className="text-3xl font-extrabold text-gray-900">{assignments.length}</p>
            <p className="text-xs text-emerald-600 font-medium mt-1">Published coursework</p>
          </div>
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <FileText size={28} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Needs Grading</p>
            <p className="text-3xl font-extrabold text-amber-600">{ungradedSubmissions.length}</p>
            <p className="text-xs text-amber-600 font-medium mt-1">Pending review</p>
          </div>
          <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
            <Clock size={28} />
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart: Submissions per course */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Submissions Overview</h3>
              <p className="text-xs text-gray-500">Student submission volume by course</p>
            </div>
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-semibold">
              Live Data
            </span>
          </div>
          <div className="h-72">
            {submissionsChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={submissionsChartData} margin={{ top: 10, right: 20, left: -10, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6B7280', fontSize: 12 }} 
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#F3F4F6' }} 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="submissions" fill="#4F46E5" radius={[6, 6, 0, 0]} name="Submissions" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                No course data available yet.
              </div>
            )}
          </div>
        </div>

        {/* Pie Chart: Submission Breakdown */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Grading Distribution</h3>
            <p className="text-xs text-gray-500 mb-4">Breakdown of submitted work</p>
          </div>
          <div className="h-56">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                No submissions to analyze.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Items: Pending Grading List */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="text-amber-500" size={20} />
            <h3 className="text-lg font-bold text-gray-900">Submissions Requiring Action</h3>
          </div>
          <span className="text-xs font-semibold text-gray-500">
            {ungradedSubmissions.length} pending
          </span>
        </div>

        {ungradedSubmissions.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <CheckCircle className="mx-auto text-emerald-500 mb-2" size={32} />
            <p className="font-semibold text-gray-800">All submissions graded!</p>
            <p className="text-xs text-gray-500 mt-1">You are completely up to date with student grading.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ungradedSubmissions.slice(0, 6).map(sub => {
              const assignment = assignments.find(a => a.id === sub.assignmentId);
              const course = courses.find(c => c.id === assignment?.courseId);
              return (
                <div key={sub.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex flex-col justify-between hover:border-indigo-200 transition-colors">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                      {course?.category || 'Course'}
                    </span>
                    <h4 className="font-semibold text-gray-900 text-sm mt-2 line-clamp-1">{assignment?.title || 'Assignment'}</h4>
                    <p className="text-xs text-gray-500 mt-1">{course?.title}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sub.status === 'Late' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                      {sub.status}
                    </span>
                    <Link 
                      to={`/teacher/assignments/${sub.assignmentId}`}
                      className="text-xs text-indigo-600 font-bold hover:text-indigo-800 flex items-center gap-1"
                    >
                      Grade <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const StudentDashboard = ({ user }) => {
  const allCourses = useStore(state => state.courses);
  const allAssignments = useStore(state => state.assignments);
  const allSubmissions = useStore(state => state.submissions);

  const enrolledCourses = useMemo(() => allCourses.filter(c => c.enrolledStudentIds?.includes(user.id)), [allCourses, user.id]);
  const assignments = useMemo(() => allAssignments.filter(a => enrolledCourses.some(c => c.id === a.courseId)), [allAssignments, enrolledCourses]);
  const submissions = useMemo(() => allSubmissions.filter(s => s.studentId === user.id), [allSubmissions, user.id]);

  const gradedSubmissions = submissions.filter(s => s.status === 'Graded');
  const avgGrade = gradedSubmissions.length > 0 
    ? Math.round(gradedSubmissions.reduce((acc, curr) => acc + (curr.grade || 0), 0) / gradedSubmissions.length) 
    : 0;

  const pendingAssignments = assignments.filter(a => {
    const sub = submissions.find(s => s.assignmentId === a.id);
    return !sub && new Date(a.dueDate) >= new Date();
  });

  // Chart Data: Grades Trend
  const gradesChartData = useMemo(() => {
    return gradedSubmissions.map(sub => {
      const assignment = assignments.find(a => a.id === sub.assignmentId);
      return {
        name: assignment ? (assignment.title.length > 12 ? assignment.title.substring(0, 10) + '...' : assignment.title) : 'Task',
        grade: sub.grade || 0
      };
    });
  }, [gradedSubmissions, assignments]);

  return (
    <div className="space-y-8">
      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Enrolled Courses</p>
            <p className="text-3xl font-extrabold text-gray-900">{enrolledCourses.length}</p>
            <p className="text-xs text-indigo-600 font-medium mt-1">Active learning</p>
          </div>
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl">
            <BookOpen size={28} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Pending Tasks</p>
            <p className="text-3xl font-extrabold text-amber-600">{pendingAssignments.length}</p>
            <p className="text-xs text-amber-600 font-medium mt-1">Upcoming deadlines</p>
          </div>
          <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
            <Clock size={28} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Completed</p>
            <p className="text-3xl font-extrabold text-emerald-600">{submissions.length}</p>
            <p className="text-xs text-emerald-600 font-medium mt-1">Submissions sent</p>
          </div>
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle size={28} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Average Grade</p>
            <p className="text-3xl font-extrabold text-blue-600">{avgGrade}%</p>
            <p className="text-xs text-blue-600 font-medium mt-1">Overall performance</p>
          </div>
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <Award size={28} />
          </div>
        </div>
      </div>

      {/* Analytics Charts & Upcoming Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart: Grades Trend */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Academic Progress Trend</h3>
              <p className="text-xs text-gray-500">Assignment grades performance history</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              <TrendingUp size={14} /> Performance
            </div>
          </div>

          <div className="h-72">
            {gradesChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={gradesChartData} margin={{ top: 10, right: 30, left: -10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                  <Line 
                    type="monotone" 
                    dataKey="grade" 
                    stroke="#6366F1" 
                    strokeWidth={3} 
                    dot={{ r: 6, fill: '#4F46E5', strokeWidth: 2, stroke: '#FFFFFF' }} 
                    activeDot={{ r: 8 }} 
                    name="Grade (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                No graded assignments recorded yet. Submit assignments to track your progress!
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Deadlines Widget */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Upcoming Due Dates</h3>
              <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                {pendingAssignments.length} pending
              </span>
            </div>

            {pendingAssignments.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-xs italic bg-gray-50 rounded-xl">
                No upcoming assignments due. Great job staying ahead!
              </div>
            ) : (
              <ul className="space-y-3">
                {pendingAssignments
                  .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                  .slice(0, 4)
                  .map(assignment => (
                    <li key={assignment.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100 border-l-4 border-l-amber-500">
                      <p className="font-semibold text-gray-900 text-xs line-clamp-1">{assignment.title}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[11px] font-medium text-amber-700 flex items-center gap-1">
                          <Clock size={12} /> {new Date(assignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <Link 
                          to={`/student/assignments/${assignment.id}`}
                          className="text-[11px] text-indigo-600 font-bold hover:underline"
                        >
                          View Task
                        </Link>
                      </div>
                    </li>
                  ))}
              </ul>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100">
            <Link 
              to="/student/courses" 
              className="flex items-center justify-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <GraduationCap size={16} /> Go to My Courses
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const user = useStore(state => state.user);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl p-6 md:p-8 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold tracking-wide uppercase mb-2">
            {user?.role === 'teacher' ? 'Instructor Portal' : 'Student Portal'}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold">Welcome back, {user?.name}!</h1>
          <p className="text-indigo-100 text-sm mt-1">Here is your updated learning performance overview for today.</p>
        </div>
        <div className="shrink-0">
          <span className="px-4 py-2 bg-white text-indigo-700 font-bold rounded-xl text-xs shadow-sm capitalize inline-block">
            Role: {user?.role}
          </span>
        </div>
      </div>

      {/* Role Isolated Dashboard */}
      {user?.role === 'teacher' ? <TeacherDashboard user={user} /> : <StudentDashboard user={user} />}
    </div>
  );
};

export default Dashboard;
