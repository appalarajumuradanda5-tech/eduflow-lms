import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

// Teacher Pages
import TeacherCourses from './pages/TeacherCourses';
import TeacherAssignment from './pages/TeacherAssignment';
import TeacherAssignmentsList from './pages/TeacherAssignmentsList';
import TeacherQuizBuilder from './pages/TeacherQuizBuilder';

// Student Pages
import StudentCatalog from './pages/StudentCatalog';
import StudentCourses from './pages/StudentCourses';
import StudentAssignment from './pages/StudentAssignment';
import StudentGrades from './pages/StudentGrades';
import StudentQuizTaker from './pages/StudentQuizTaker';
import QuizResults from './pages/QuizResults';
import StudentCertificates from './pages/StudentCertificates';

// Shared Pages
import CourseDetail from './pages/CourseDetail';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* Teacher Routes */}
            <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
              <Route path="/teacher/courses" element={<TeacherCourses />} />
              <Route path="/teacher/courses/:id" element={<CourseDetail />} />
              <Route path="/teacher/assignments/:id" element={<TeacherAssignment />} />
              <Route path="/teacher/assignments" element={<TeacherAssignmentsList />} />
              <Route path="/teacher/courses/:courseId/quizzes/new" element={<TeacherQuizBuilder />} />
              <Route path="/teacher/quizzes/:quizId" element={<TeacherQuizBuilder />} />
            </Route>

            {/* Student Routes */}
            <Route element={<ProtectedRoute allowedRoles={['student']} />}>
              <Route path="/student/catalog" element={<StudentCatalog />} />
              <Route path="/student/courses" element={<StudentCourses />} />
              <Route path="/student/courses/:id" element={<CourseDetail />} />
              <Route path="/student/assignments/:id" element={<StudentAssignment />} />
              <Route path="/student/grades" element={<StudentGrades />} />
              <Route path="/student/quizzes/:quizId/take" element={<StudentQuizTaker />} />
              <Route path="/student/quizzes/:quizId/results" element={<QuizResults />} />
              <Route path="/student/certificates" element={<StudentCertificates />} />
            </Route>
            
          </Route>
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
