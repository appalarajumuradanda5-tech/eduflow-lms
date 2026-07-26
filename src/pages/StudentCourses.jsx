import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { BookOpen } from 'lucide-react';

const StudentCourses = () => {
  const user = useStore(state => state.user);
  const courses = useStore(state => state.courses);
  
  const enrolledCourses = useMemo(() => courses.filter(course => 
    course.enrolledStudentIds?.includes(user.id)
  ), [courses, user.id]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">My Learning</h1>
        <p className="text-gray-500 text-sm mt-1">Continue where you left off</p>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No enrolled courses</h3>
          <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
          <Link 
            to="/student/catalog"
            className="text-indigo-600 font-medium hover:underline inline-block"
          >
            Browse Course Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {enrolledCourses.map(course => (
            <div key={course.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
              <div className="h-40 bg-gray-200 relative overflow-hidden">
                <img 
                  src={course.thumbnailUrl} 
                  alt={course.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=No+Thumbnail'; }}
                />
              </div>
              
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-900 mb-1 line-clamp-1" title={course.title}>{course.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{course.category}</p>
                
                {/* Simulated Progress Bar */}
                <div className="mt-auto">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mb-4">
                    <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                  
                  <Link 
                    to={`/student/courses/${course.id}`}
                    className="block w-full py-2 bg-indigo-50 text-indigo-700 text-center rounded-lg font-medium hover:bg-indigo-100 transition-colors"
                  >
                    Go to Course
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentCourses;
