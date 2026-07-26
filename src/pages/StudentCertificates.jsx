import React, { useMemo } from 'react';
import useStore from '../store/useStore';
import CertificateTemplate from '../components/CertificateTemplate';
import { Award } from 'lucide-react';

const StudentCertificates = () => {
  const user = useStore(state => state.user);
  const certificates = useStore(state => state.certificates);
  const courses = useStore(state => state.courses);
  const users = useStore(state => state.users);

  const myCertificates = useMemo(() => certificates.filter(c => c.studentId === user.id), [certificates, user.id]);

  return (
    <div className="max-w-7xl mx-auto py-6 pb-24 h-full overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">My Certificates</h1>
        <p className="text-gray-600">View and download your earned course completion certificates.</p>
      </div>

      {myCertificates.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-16 text-center">
          <Award size={64} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No certificates yet</h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Complete a course to earn your first certificate! 100% completion unlocks your printable award.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {myCertificates.map(cert => {
            const course = courses.find(c => c.id === cert.courseId);
            const instructor = users.find(u => u.id === course?.instructorId);
            
            if (!course || !instructor) return null;

            return (
              <div key={cert.id} className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200">
                <div className="mb-6">
                   <h2 className="text-xl font-bold text-gray-900">{course.title}</h2>
                   <p className="text-sm text-gray-500">Issued on {new Date(cert.issuedAt).toLocaleDateString()}</p>
                </div>
                <CertificateTemplate 
                  studentName={user.name}
                  courseTitle={course.title}
                  instructorName={instructor.name}
                  issueDate={cert.issuedAt}
                  certificateId={cert.id}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudentCertificates;
