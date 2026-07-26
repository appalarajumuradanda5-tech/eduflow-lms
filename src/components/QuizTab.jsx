import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { HelpCircle, Plus, Clock, Edit2, Trash2, CheckCircle } from 'lucide-react';

const QuizTab = ({ courseId, isTeacher }) => {
  const allQuizzes = useStore(state => state.quizzes);
  const quizzes = useMemo(() => allQuizzes.filter(q => q.courseId === courseId), [allQuizzes, courseId]);
  const deleteQuiz = useStore(state => state.deleteQuiz);
  const quizAttempts = useStore(state => state.quizAttempts);
  const user = useStore(state => state.user);
  const navigate = useNavigate();

  const handleEdit = (e, quizId) => {
    e.stopPropagation();
    navigate(`/teacher/quizzes/${quizId}`);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Delete this quiz? All student attempts will be lost.')) {
      deleteQuiz(id);
    }
  };

  const handleCardClick = (quiz) => {
    if (isTeacher) {
      navigate(`/teacher/quizzes/${quiz.id}`);
    } else {
      const attempt = quizAttempts.find(qa => qa.quizId === quiz.id && qa.studentId === user.id);
      if (attempt) {
        navigate(`/student/quizzes/${quiz.id}/results`);
      } else {
        navigate(`/student/quizzes/${quiz.id}/take`);
      }
    }
  };

  return (
    <div>
      {isTeacher && (
        <div className="mb-6 flex justify-end">
          <button 
            onClick={() => navigate(`/teacher/courses/${courseId}/quizzes/new`)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus size={18} />
            Create Quiz
          </button>
        </div>
      )}

      {quizzes.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <HelpCircle size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No quizzes</h3>
          <p className="text-gray-500">
            {isTeacher ? 'Create a quiz to test your students.' : 'No quizzes have been posted yet.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {quizzes.map(quiz => {
            const attempt = !isTeacher ? quizAttempts.find(qa => qa.quizId === quiz.id && qa.studentId === user.id) : null;
            
            return (
              <div 
                key={quiz.id} 
                onClick={() => handleCardClick(quiz)}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <HelpCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{quiz.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">{quiz.questions.length} Questions</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                      <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 text-blue-700">
                        <Clock size={14} />
                        Time limit: {quiz.timeLimit} mins
                      </span>
                      {!isTeacher && attempt && (
                        <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-green-50 text-green-700">
                          <CheckCircle size={14} />
                          Score: {attempt.score}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                {isTeacher && (
                  <div className="flex items-center gap-2 md:pl-4 md:border-l border-gray-100">
                    <button 
                      onClick={(e) => handleEdit(e, quiz.id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={(e) => handleDelete(e, quiz.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                )}
                {!isTeacher && (
                  <div className="flex items-center gap-2 md:pl-4 md:border-l border-gray-100">
                     {attempt ? (
                        <span className="text-sm font-semibold text-indigo-600">View Results</span>
                     ) : (
                        <span className="text-sm font-semibold text-indigo-600">Take Quiz</span>
                     )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default QuizTab;
