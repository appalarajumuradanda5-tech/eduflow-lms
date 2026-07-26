import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import AssignmentModal from './AssignmentModal';
import { ClipboardList, Plus, Clock, Edit2, Trash2 } from 'lucide-react';

const AssignmentTab = ({ courseId, isTeacher }) => {
  const allAssignments = useStore(state => state.assignments);
  const assignments = useMemo(() => allAssignments.filter(a => a.courseId === courseId), [allAssignments, courseId]);
  const deleteAssignment = useStore(state => state.deleteAssignment);
  const navigate = useNavigate();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assignmentToEdit, setAssignmentToEdit] = useState(null);

  const handleEdit = (e, assignment) => {
    e.stopPropagation();
    setAssignmentToEdit(assignment);
    setIsModalOpen(true);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Delete this assignment? All student submissions will be lost.')) {
      deleteAssignment(id);
    }
  };

  const openNewModal = () => {
    setAssignmentToEdit(null);
    setIsModalOpen(true);
  };

  const handleCardClick = (assignmentId) => {
    if (isTeacher) {
      navigate(`/teacher/assignments/${assignmentId}`);
    } else {
      navigate(`/student/assignments/${assignmentId}`);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
    });
  };

  const isOverdue = (dateStr) => {
    return new Date(dateStr) < new Date();
  };

  return (
    <div>
      {isTeacher && (
        <div className="mb-6 flex justify-end">
          <button 
            onClick={openNewModal}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus size={18} />
            Create Assignment
          </button>
        </div>
      )}

      {assignments.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <ClipboardList size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No assignments</h3>
          <p className="text-gray-500">
            {isTeacher ? 'Create an assignment to test your students.' : 'No assignments have been posted yet.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {assignments.map(assignment => {
            const overdue = isOverdue(assignment.dueDate);
            return (
              <div 
                key={assignment.id} 
                onClick={() => handleCardClick(assignment.id)}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <ClipboardList size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{assignment.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-1 mb-2">{assignment.instructions}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                      <span className={`flex items-center gap-1 px-2 py-1 rounded-md ${overdue ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                        <Clock size={14} />
                        Due: {formatDate(assignment.dueDate)}
                      </span>
                      {assignment.allowLate && (
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                          Late submissions allowed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                {isTeacher && (
                  <div className="flex items-center gap-2 md:pl-4 md:border-l border-gray-100">
                    <button 
                      onClick={(e) => handleEdit(e, assignment)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={(e) => handleDelete(e, assignment.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <AssignmentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        courseId={courseId}
        assignmentToEdit={assignmentToEdit}
      />
    </div>
  );
};

export default AssignmentTab;
