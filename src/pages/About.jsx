import React from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import PublicFooter from '../components/PublicFooter';
import {
  BookOpen,
  Users,
  Award,
  CheckCircle,
  ShieldCheck,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

const About = () => {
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

      {/* Page Header / Banner */}
      <section
        className="relative w-full overflow-hidden py-16 sm:py-24 text-white flex items-center justify-center"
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

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4"
            style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.35)' }}
          >
            About EduFlow LMS
          </h1>
          <p
            className="text-base sm:text-lg md:text-xl text-indigo-100/95 max-w-2xl mx-auto leading-relaxed"
            style={{ textShadow: '0 1px 6px rgba(0, 0, 0, 0.3)' }}
          >
            Bridging educators and learners worldwide with a powerful, intuitive platform designed to make online education seamless and accessible.
          </p>
        </div>
      </section>

      {/* Mission / Story Section */}
      <section className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 md:p-14 rounded-2xl shadow-sm border border-gray-100 space-y-6 text-gray-700 leading-relaxed text-base sm:text-lg">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Our Mission</h2>
          <p>
            EduFlow LMS was founded with a singular purpose: to remove the friction between teaching and learning. Traditional educational platforms often suffer from cluttered interfaces, disjointed tools, and complex workflows that distract from what truly matters—the educational experience. We set out to create a unified system where educators and students can thrive together.
          </p>
          <p>
            Our platform bridges the gap by bringing course management, assignment tracking, interactive quizzes, and grading into a single, cohesive environment. Whether you are an individual instructor managing a classroom or a student tracking your academic milestones, EduFlow provides the clarity and responsiveness needed for modern learning.
          </p>
          <p>
            By emphasizing clean design, real-time feedback loops, and robust progress dashboards, we empower teachers to spend less time on administration and more time mentoring students. For learners, EduFlow offers a transparent, engaging path to acquiring new skills and achieving academic success.
          </p>
        </div>
      </section>

      {/* Why EduFlow Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Why Choose EduFlow?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            We combine institutional reliability with a modern user experience that educators and students love using every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl w-fit mb-5">
                <Users size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Built for Both Roles</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Seamlessly tailored experiences for both teachers and students within a single unified account system.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl w-fit mb-5">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure & Reliable</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Enterprise-grade data protection and consistent uptime ensure your educational materials are always accessible.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-amber-50 text-amber-600 rounded-xl w-fit mb-5">
                <CheckCircle size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Real-Time Feedback Loop</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Instant assignment grading, interactive quizzes, and constructive feedback keep learners engaged.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <div className="p-4 bg-blue-50 text-blue-600 rounded-xl w-fit mb-5">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Scalable for Institutions</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Designed to support individual classrooms as well as scaling institutions of any size effortlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Impact Strip */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stat Card 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Learners</p>
              <p className="text-3xl font-extrabold text-gray-900">10,000+</p>
              <p className="text-xs text-blue-600 font-medium mt-1">Active students worldwide</p>
            </div>
            <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
              <Users size={28} />
            </div>
          </div>

          {/* Stat Card 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Courses</p>
              <p className="text-3xl font-extrabold text-gray-900">500+</p>
              <p className="text-xs text-indigo-600 font-medium mt-1">Published subjects</p>
            </div>
            <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl">
              <BookOpen size={28} />
            </div>
          </div>

          {/* Stat Card 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Global Reach</p>
              <p className="text-3xl font-extrabold text-gray-900">120+</p>
              <p className="text-xs text-emerald-600 font-medium mt-1">Countries represented</p>
            </div>
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
              <Award size={28} />
            </div>
          </div>

          {/* Stat Card 4 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Satisfaction</p>
              <p className="text-3xl font-extrabold text-amber-600">99%</p>
              <p className="text-xs text-amber-600 font-medium mt-1">Trusted by educators</p>
            </div>
            <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
              <CheckCircle size={28} />
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Footer Band */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-600 text-white rounded-3xl p-8 sm:p-12 md:p-16 text-center shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to get started?
            </h2>
            <p className="text-indigo-100 text-base sm:text-lg">
              Join thousands of educators and learners transforming education with EduFlow LMS today.
            </p>
            <div className="pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white text-indigo-600 hover:bg-indigo-50 font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <span>Create your account</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default About;
