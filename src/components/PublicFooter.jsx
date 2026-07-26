import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const PublicFooter = () => {
  return (
    <footer className="bg-slate-900 text-indigo-100 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start justify-between">
          {/* Logo + Tagline */}
          <div className="space-y-4 md:col-span-2 max-w-sm">
            <Link to="/" className="flex items-center gap-2.5 text-white font-bold text-2xl tracking-tight">
              <div className="p-2 bg-indigo-600 rounded-xl">
                <BookOpen size={24} className="text-white" />
              </div>
              <span>EduFlow LMS</span>
            </Link>
            <p className="text-sm text-indigo-200/80 leading-relaxed">
              Empowering learners and educators worldwide with a unified, modern platform designed to make online education seamless, accessible, and engaging.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/" className="text-indigo-200/80 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-indigo-200/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-indigo-200/80 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-indigo-200/80 hover:text-white transition-colors">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-indigo-200/70">
          © 2026 EduFlow LMS. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
