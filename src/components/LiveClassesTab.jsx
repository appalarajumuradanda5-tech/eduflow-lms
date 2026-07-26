import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import { Video, Calendar, Clock, Plus, Trash2, ArrowLeft, ExternalLink } from 'lucide-react';

const LiveClassesTab = ({ courseId, isTeacher }) => {
  const allLiveClasses = useStore(state => state.liveClasses);
  const liveClasses = useMemo(() => 
    allLiveClasses
      .filter(lc => lc.courseId === courseId)
      .sort((a, b) => new Date(a.scheduledFor) - new Date(b.scheduledFor)),
    [allLiveClasses, courseId]
  );

  const scheduleLiveClass = useStore(state => state.scheduleLiveClass);
  const deleteLiveClass = useStore(state => state.deleteLiveClass);
  const updateLiveClassStatus = useStore(state => state.updateLiveClassStatus);

  const [isScheduling, setIsScheduling] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newDuration, setNewDuration] = useState('60');
  const [newLink, setNewLink] = useState('');

  const handleSchedule = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate || !newTime || !newLink.trim()) return;
    
    const scheduledDateTime = new Date(`${newDate}T${newTime}`).toISOString();
    
    scheduleLiveClass(courseId, newTitle, newDescription, scheduledDateTime, parseInt(newDuration), newLink);
    
    setIsScheduling(false);
    setNewTitle('');
    setNewDescription('');
    setNewDate('');
    setNewTime('');
    setNewDuration('60');
    setNewLink('');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'live':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-red-700 text-xs font-bold uppercase tracking-wide border border-red-100">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            Live Now
          </span>
        );
      case 'completed':
        return (
          <span className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wide border border-gray-200">
            Completed
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide border border-blue-100">
            Upcoming
          </span>
        );
    }
  };

  // --- Schedule Form View ---
  if (isScheduling) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
          <button 
            onClick={() => setIsScheduling(false)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-lg font-bold text-gray-900">Schedule Live Class</h2>
        </div>
        <form onSubmit={handleSchedule} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Class Title</label>
            <input 
              type="text" 
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="E.g., Module 1 Review Session"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description (Optional)</label>
            <textarea 
              rows="2"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="What will this class cover?"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow resize-none text-sm"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date</label>
              <input 
                type="date" 
                required
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Time</label>
              <input 
                type="time" 
                required
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Duration (minutes)</label>
              <select
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow bg-white"
              >
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">1 hour</option>
                <option value="90">1.5 hours</option>
                <option value="120">2 hours</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Meeting Link</label>
              <input 
                type="url" 
                required
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
                placeholder="https://zoom.us/..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button 
              type="button"
              onClick={() => setIsScheduling(false)}
              className="px-4 py-2 text-gray-600 font-semibold hover:bg-gray-50 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Schedule Class
            </button>
          </div>
        </form>
      </div>
    );
  }

  // --- List View ---
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Live Classes</h2>
          <p className="text-sm text-gray-500">Join interactive sessions with your instructor.</p>
        </div>
        {isTeacher && (
          <button 
            onClick={() => setIsScheduling(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm font-semibold"
          >
            <Plus size={18} />
            Schedule Class
          </button>
        )}
      </div>

      {liveClasses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
          <Video size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-1">No scheduled classes</h3>
          <p className="text-gray-500 text-sm mb-6">
            {isTeacher ? 'Schedule a live session to interact with your students.' : 'There are no upcoming live classes for this course.'}
          </p>
          {isTeacher && (
            <button 
              onClick={() => setIsScheduling(true)}
              className="px-5 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition-colors"
            >
              Schedule Now
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {liveClasses.map(lc => (
            <div key={lc.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div>
                <div className="flex items-start justify-between mb-3">
                  {getStatusBadge(lc.status)}
                  {isTeacher && (
                    <div className="flex items-center gap-1">
                      {lc.status === 'scheduled' && (
                        <button 
                          onClick={() => updateLiveClassStatus(lc.id, 'live')}
                          className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors"
                        >
                          Start
                        </button>
                      )}
                      {lc.status === 'live' && (
                        <button 
                          onClick={() => updateLiveClassStatus(lc.id, 'completed')}
                          className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                        >
                          End
                        </button>
                      )}
                      <button 
                        onClick={() => deleteLiveClass(lc.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors ml-1"
                        title="Delete Class"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{lc.title}</h3>
                {lc.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{lc.description}</p>
                )}
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} className="text-indigo-500" />
                    <span className="font-medium">{new Date(lc.scheduledFor).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} className="text-indigo-500" />
                    <span className="font-medium">{new Date(lc.scheduledFor).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className="text-gray-400 text-xs">({lc.duration} mins)</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-gray-100">
                <a 
                  href={lc.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${
                    lc.status === 'completed' 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none'
                      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  }`}
                  onClick={(e) => {
                    if (lc.status === 'completed') e.preventDefault();
                  }}
                >
                  <ExternalLink size={18} />
                  {lc.status === 'completed' ? 'Session Ended' : 'Join Meeting'}
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LiveClassesTab;
