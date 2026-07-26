import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import useStore from '../store/useStore';
import ErrorBoundary from '../components/ErrorBoundary';
import NotificationBell from '../components/NotificationBell';
import { BookOpen, LogOut, LayoutDashboard, Library, FileText, Menu, X, Award, UserCircle } from 'lucide-react';

const DashboardLayout = () => {
  const user = useStore(state => state.user);
  const logout = useStore(state => state.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = user?.role === 'teacher' 
    ? [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'My Courses', path: '/teacher/courses', icon: <BookOpen size={20} /> },
        { name: 'Assignments', path: '/teacher/assignments', icon: <FileText size={20} /> }
      ]
    : [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Course Catalog', path: '/student/catalog', icon: <Library size={20} /> },
        { name: 'My Learning', path: '/student/courses', icon: <BookOpen size={20} /> },
        { name: 'My Grades', path: '/student/grades', icon: <FileText size={20} /> },
        { name: 'My Certificates', path: '/student/certificates', icon: <Award size={20} /> }
      ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 bg-white w-64 shadow-xl z-30 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between p-6 border-b">
            <Link to="/dashboard" className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
              <BookOpen size={28} />
              LMS Pro
            </Link>
            <button className="md:hidden text-gray-500" onClick={() => setIsSidebarOpen(false)}>
              <X size={24} />
            </button>
          </div>

          <div className="p-4 border-b">
            <p className="text-sm text-gray-500">Welcome back,</p>
            <p className="font-semibold text-gray-800 truncate">{user?.name}</p>
            <span className="inline-block mt-1 px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full capitalize">
              {user?.role}
            </span>
          </div>

          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      {link.icon}
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t space-y-2">
            <Link 
              to="/profile"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center gap-3 w-full px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <UserCircle size={20} />
              My Profile
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              Log Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header Row for mobile menu, notifications, etc. */}
        <header className="bg-white shadow-sm z-10 p-4 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="text-gray-600 focus:outline-none md:hidden"
            >
              <Menu size={24} />
            </button>
            <h1 className="ml-4 font-semibold text-gray-800 md:hidden">LMS Pro</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <NotificationBell />
            {/* Can add avatar/profile quick link here for desktop later if needed */}
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-8 relative">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
