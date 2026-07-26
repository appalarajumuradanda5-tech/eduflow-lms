import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import { MessageSquare, MessageCircle, Clock, Trash2, Plus, ArrowLeft, Send } from 'lucide-react';

const DiscussionTab = ({ courseId, isTeacher }) => {
  const allDiscussions = useStore(state => state.discussions);
  const discussions = useMemo(() => 
    allDiscussions.filter(d => d.courseId === courseId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)), 
    [allDiscussions, courseId]
  );
  
  const user = useStore(state => state.user);
  const users = useStore(state => state.users);
  const addDiscussion = useStore(state => state.addDiscussion);
  const addReply = useStore(state => state.addReply);
  const deleteDiscussion = useStore(state => state.deleteDiscussion);

  const [activeDiscussionId, setActiveDiscussionId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [replyBody, setReplyBody] = useState('');

  const activeDiscussion = discussions.find(d => d.id === activeDiscussionId);

  const getUser = (id) => users.find(u => u.id === id) || { name: 'Unknown User' };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    addDiscussion(courseId, user.id, newTitle, newBody);
    setIsCreating(false);
    setNewTitle('');
    setNewBody('');
  };

  const handleReply = (e) => {
    e.preventDefault();
    if (!replyBody.trim()) return;
    addReply(activeDiscussionId, user.id, replyBody);
    setReplyBody('');
  };

  const timeAgo = (dateString) => {
    const hours = Math.floor((new Date() - new Date(dateString)) / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  // --- Create View ---
  if (isCreating) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
          <button 
            onClick={() => setIsCreating(false)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-lg font-bold text-gray-900">Start a New Discussion</h2>
        </div>
        <form onSubmit={handleCreate} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Discussion Title</label>
            <input 
              type="text" 
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="E.g., Question about Module 1"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
            <textarea 
              required
              rows="5"
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow resize-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button 
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 text-gray-600 font-semibold hover:bg-gray-50 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Post Discussion
            </button>
          </div>
        </form>
      </div>
    );
  }

  // --- Thread View ---
  if (activeDiscussion) {
    const author = getUser(activeDiscussion.authorId);
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col max-h-[800px]">
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-gray-100 flex items-start gap-4 bg-gray-50/50">
          <button 
            onClick={() => setActiveDiscussionId(null)}
            className="p-2 shrink-0 mt-1 text-gray-500 hover:bg-gray-200 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-gray-900 leading-tight mb-2">{activeDiscussion.title}</h2>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">
                {author.name.charAt(0)}
              </div>
              <div className="text-sm">
                <span className="font-semibold text-gray-900">{author.name}</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-500">{new Date(activeDiscussion.createdAt).toLocaleDateString()} at {new Date(activeDiscussion.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
              </div>
            </div>
          </div>
          {isTeacher && (
            <button 
              onClick={() => {
                deleteDiscussion(activeDiscussion.id);
                setActiveDiscussionId(null);
              }}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete Thread"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>

        {/* OP Body */}
        <div className="p-6 text-gray-700 leading-relaxed border-b border-gray-100">
          {activeDiscussion.body}
        </div>

        {/* Replies Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 space-y-6">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
            {activeDiscussion.replies.length} Replies
          </h3>
          
          {activeDiscussion.replies.map(reply => {
            const replyAuthor = getUser(reply.authorId);
            const isInstructor = replyAuthor.role === 'teacher';
            return (
              <div key={reply.id} className={`flex gap-4 ${isInstructor ? 'pl-4 border-l-2 border-indigo-500' : ''}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${isInstructor ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-200 text-gray-700'}`}>
                  {replyAuthor.name.charAt(0)}
                </div>
                <div className="flex-1 bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900 text-sm">{replyAuthor.name}</span>
                      {isInstructor && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Instructor</span>}
                    </div>
                    <span className="text-xs text-gray-400">{timeAgo(reply.createdAt)}</span>
                  </div>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap">{reply.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reply Form */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <form onSubmit={handleReply} className="flex items-end gap-3 max-w-4xl mx-auto">
            <div className="flex-1">
              <textarea 
                required
                rows="2"
                value={replyBody}
                onChange={(e) => setReplyBody(e.target.value)}
                placeholder="Write a reply..."
                className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none transition-shadow resize-none text-sm"
              />
            </div>
            <button 
              type="submit"
              className="p-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-colors shrink-0 mb-1 shadow-sm flex items-center justify-center"
            >
              <Send size={20} className="ml-1" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- List View ---
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Course Discussions</h2>
          <p className="text-sm text-gray-500">Ask questions and collaborate with your peers.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm font-semibold"
        >
          <Plus size={18} />
          New Thread
        </button>
      </div>

      {discussions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
          <MessageCircle size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-1">No discussions yet</h3>
          <p className="text-gray-500 text-sm mb-6">Be the first to start a conversation in this course!</p>
          <button 
            onClick={() => setIsCreating(true)}
            className="px-5 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition-colors"
          >
            Start Discussion
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
          {discussions.map(discussion => {
            const author = getUser(discussion.authorId);
            return (
              <div 
                key={discussion.id}
                onClick={() => setActiveDiscussionId(discussion.id)}
                className="p-5 hover:bg-indigo-50/30 transition-colors cursor-pointer flex flex-col md:flex-row md:items-center gap-4 group"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-indigo-700 transition-colors line-clamp-1">{discussion.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-1 mb-2">{discussion.body}</p>
                  <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center text-[10px] font-bold">
                        {author.name.charAt(0)}
                      </div>
                      {author.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {timeAgo(discussion.createdAt)}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 shrink-0 md:pl-6 md:border-l border-gray-100">
                  <div className="flex items-center gap-2 text-gray-500">
                    <MessageSquare size={18} className={discussion.replies.length > 0 ? 'text-indigo-500' : 'text-gray-300'} />
                    <span className="font-semibold text-sm">{discussion.replies.length}</span>
                  </div>
                  {isTeacher && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteDiscussion(discussion.id);
                      }}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DiscussionTab;
