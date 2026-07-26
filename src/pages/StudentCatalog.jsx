import React, { useState, useEffect, useMemo } from 'react';
import useStore from '../store/useStore';
import useDebounce from '../hooks/useDebounce';
import Pagination from '../components/Pagination';
import { Search, Library, CheckCircle2, Filter, RefreshCw } from 'lucide-react';

const StudentCatalog = () => {
  const user = useStore(state => state.user);
  const courses = useStore(state => state.courses);
  const enrollInCourse = useStore(state => state.enrollInCourse);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [enrollmentFilter, setEnrollmentFilter] = useState('All'); // All, Enrolled, NotEnrolled
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Debounce the search input by 400ms
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  // Extract categories dynamically
  const categories = useMemo(() => ['All', ...Array.from(new Set(courses.map(c => c.category)))], [courses]);

  // Reset to page 1 whenever debounced search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, selectedCategory, enrollmentFilter]);

  // Filter logic
  const filteredCourses = useMemo(() => courses.filter(course => {
    const matchesSearch = 
      course.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;

    const isEnrolled = course.enrolledStudentIds?.includes(user.id);
    let matchesEnrollment = true;
    if (enrollmentFilter === 'Enrolled') matchesEnrollment = isEnrolled;
    if (enrollmentFilter === 'NotEnrolled') matchesEnrollment = !isEnrolled;

    return matchesSearch && matchesCategory && matchesEnrollment;
  }), [courses, debouncedSearchTerm, selectedCategory, enrollmentFilter, user.id]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleEnroll = (courseId) => {
    enrollInCourse(courseId, user.id);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setEnrollmentFilter('All');
    setCurrentPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Course Catalog</h1>
          <p className="text-gray-500 text-sm mt-1">Discover new skills, enroll in courses, and track your learning journey.</p>
        </div>

        {/* Debounced Search Bar */}
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search catalog..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm shadow-sm transition-all"
          />
          <Search className="absolute left-3.5 top-3 text-gray-400" size={18} />
          {searchTerm !== debouncedSearchTerm && (
            <span className="absolute right-3 top-3 text-xs text-indigo-500 font-medium animate-pulse">
              Searching...
            </span>
          )}
        </div>
      </div>

      {/* Filter Controls Row */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1 mr-2">
            <Filter size={14} /> Category:
          </span>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 font-medium">Status:</span>
            <select
              value={enrollmentFilter}
              onChange={(e) => setEnrollmentFilter(e.target.value)}
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 bg-white outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="All">All Statuses</option>
              <option value="NotEnrolled">Available to Enroll</option>
              <option value="Enrolled">My Enrolled</option>
            </select>
          </div>

          {(searchTerm || selectedCategory !== 'All' || enrollmentFilter !== 'All') && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-semibold"
              title="Reset Filters"
            >
              <RefreshCw size={12} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
          <Library size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-1">No courses found</h3>
          <p className="text-gray-500 text-sm mb-4">No results matched your search query or selected filters.</p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-indigo-50 text-indigo-600 font-semibold text-xs rounded-xl hover:bg-indigo-100 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedCourses.map(course => {
              const isEnrolled = course.enrolledStudentIds?.includes(user.id);
              return (
                <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col group">
                  <div className="h-44 bg-gray-100 relative overflow-hidden">
                    <img 
                      src={course.thumbnailUrl} 
                      alt={course.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=No+Thumbnail'; }}
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold rounded-lg text-indigo-700 shadow-sm">
                      {course.category}
                    </span>
                  </div>
                  
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-1 text-base" title={course.title}>
                      {course.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-6 flex-1">
                      {course.description}
                    </p>
                    
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      {isEnrolled ? (
                        <button 
                          disabled
                          className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-50 text-emerald-700 rounded-xl font-bold text-xs cursor-default"
                        >
                          <CheckCircle2 size={16} />
                          Enrolled
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleEnroll(course.id)}
                          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition-colors shadow-sm"
                        >
                          Enroll Now
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredCourses.length}
            itemsPerPage={itemsPerPage}
            itemLabel="courses"
          />
        </div>
      )}
    </div>
  );
};

export default StudentCatalog;
