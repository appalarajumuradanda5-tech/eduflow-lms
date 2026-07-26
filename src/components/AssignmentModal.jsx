import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import useStore from '../store/useStore';

const AssignmentModal = ({ isOpen, onClose, courseId, assignmentToEdit = null }) => {
  const [title, setTitle] = useState('');
  const [instructions, setInstructions] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [allowLate, setAllowLate] = useState(false);
  
  const addAssignment = useStore(state => state.addAssignment);
  const updateAssignment = useStore(state => state.updateAssignment);

  useEffect(() => {
    if (assignmentToEdit) {
      setTitle(assignmentToEdit.title);
      setInstructions(assignmentToEdit.instructions);
      // format date for datetime-local input
      const date = new Date(assignmentToEdit.dueDate);
      const formattedDate = date.toISOString().slice(0, 16); // YYYY-MM-DDThh:mm
      setDueDate(formattedDate);
      setAllowLate(assignmentToEdit.allowLate || false);
    } else {
      setTitle('');
      setInstructions('');
      setDueDate('');
      setAllowLate(false);
    }
  }, [assignmentToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const assignmentData = {
      title,
      instructions,
      dueDate: new Date(dueDate).toISOString(),
      allowLate,
      courseId
    };

    if (assignmentToEdit) {
      updateAssignment(assignmentToEdit.id, assignmentData);
    } else {
      addAssignment(assignmentData);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">
            {assignmentToEdit ? 'Edit Assignment' : 'Create New Assignment'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assignment Title</label>
            <input 
              type="text" 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
              placeholder="e.g. Build a React component"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Instructions</label>
            <textarea 
              required
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none h-32 resize-none"
              placeholder="Detailed instructions for the students..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <input 
              type="datetime-local" 
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
            />
          </div>
          
          <div className="flex items-center gap-2 mt-2">
            <input 
              type="checkbox" 
              id="allowLate" 
              checked={allowLate}
              onChange={(e) => setAllowLate(e.target.checked)}
              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="allowLate" className="text-sm text-gray-700">
              Allow late submissions
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 border text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {assignmentToEdit ? 'Save Changes' : 'Create Assignment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignmentModal;
