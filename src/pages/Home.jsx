import React from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import PublicFooter from '../components/PublicFooter';
import {
  BookOpen,
  FileText,
  CheckCircle,
  TrendingUp,
  GraduationCap,
  Users,
  ArrowRight,
  Check
} from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 overflow-x-hidden">
      <PublicNavbar />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Hero Section */}
      <section
        className="relative w-full overflow-hidden py-16 sm:py-24 md:py-32 flex items-center justify-center text-white"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.85), rgba(15, 23, 42, 0.75))',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm shadow-sm">
            <GraduationCap size={16} className="text-indigo-300" />
            <span>EduFlow LMS Platform</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6"
            style={{ textShadow: '0 2px 12px rgba(0, 0, 0, 0.35)' }}
          >
            Learn Without Limits
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl text-indigo-100/95 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10"
            style={{ textShadow: '0 1px 6px rgba(0, 0, 0, 0.3)' }}
          >
            Access your courses, complete assignments, and track your learning progress anytime, anywhere on a unified modern educational platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <span>Get Started</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white/15 hover:bg-white/25 text-white font-semibold px-8 py-3.5 rounded-xl border border-white/30 backdrop-blur-md transition-all shadow-sm"
            >
              Sign In
            </Link>
          </div>

          {/* Stats Bar Row */}
          <div className="mt-14 sm:mt-20 pt-10 border-t border-white/15 grid grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">500+</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-indigo-200 font-semibold mt-1">Courses</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">10,000+</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-indigo-200 font-semibold mt-1">Learners</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">50,000+</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-indigo-200 font-semibold mt-1">Assignments Graded</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Built for modern educators and ambitious learners, our intuitive features eliminate technical barriers so you can focus on knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl w-fit mb-5">
                <BookOpen size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Create & Manage Courses</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Easily build rich course curricula, upload learning materials, and organize lectures for your students.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl w-fit mb-5">
                <FileText size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Track Assignments</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Distribute coursework, manage deadlines, and collect student submissions seamlessly in one centralized place.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-amber-50 text-amber-600 rounded-xl w-fit mb-5">
                <CheckCircle size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Real-Time Grading & Feedback</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Evaluate submissions, leave constructive comments, and return grades to learners instantly.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-blue-50 text-blue-600 rounded-xl w-fit mb-5">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Progress Dashboards</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Monitor class analytics, submission rates, and learner performance with intuitive visual charts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-24 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Get started with EduFlow in three simple steps designed to launch your learning journey without delay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative flex flex-col items-start">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-lg mb-6 shadow-md">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sign up as Student or Teacher</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Create your free account in seconds and choose your primary role to customize your dashboard experience.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative flex flex-col items-start">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-lg mb-6 shadow-md">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Enroll or Create Courses</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Teachers publish engaging courses while students explore subjects and enroll in classes effortlessly.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative flex flex-col items-start">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-lg mb-6 shadow-md">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Learn, Submit, and Track Progress</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Complete assignments, receive real-time grades and feedback, and earn certificates as you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Split Section */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Tailored For Every User
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Whether you are guiding a classroom or advancing your education, EduFlow provides the dedicated tools you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* For Teachers Card */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
                For Teachers
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Empower Your Classroom</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Create structured courses, grade submissions, manage assignments, and track learner analytics with zero friction.
              </p>
              <ul className="space-y-3 mb-8 text-sm text-gray-700 font-medium">
                <li className="flex items-center gap-3">
                  <Check size={18} className="text-indigo-600 flex-shrink-0" />
                  <span>Interactive curriculum & lecture builder</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={18} className="text-indigo-600 flex-shrink-0" />
                  <span>Automated assignment distribution & deadlines</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={18} className="text-indigo-600 flex-shrink-0" />
                  <span>Real-time grading workflows & analytics</span>
                </li>
              </ul>
            </div>

            <Link
              to="/register"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl text-center transition-colors shadow-sm"
            >
              Start Teaching
            </Link>
          </div>

          {/* For Students Card */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
                For Students
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Master New Skills</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Enroll in interactive courses, submit assignments on time, view real-time grades, and earn verified certificates.
              </p>
              <ul className="space-y-3 mb-8 text-sm text-gray-700 font-medium">
                <li className="flex items-center gap-3">
                  <Check size={18} className="text-emerald-600 flex-shrink-0" />
                  <span>Access course lectures and study materials 24/7</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={18} className="text-emerald-600 flex-shrink-0" />
                  <span>Seamless file upload for assignment submissions</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={18} className="text-emerald-600 flex-shrink-0" />
                  <span>Instant grade notifications and progress tracking</span>
                </li>
              </ul>
            </div>

            <Link
              to="/register"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl text-center transition-colors shadow-sm"
            >
              Start Learning
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default Home;
