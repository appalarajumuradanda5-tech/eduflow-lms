import React from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { CheckCircle, XCircle, Clock, ChevronLeft, Award } from 'lucide-react';

const QuizResults = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const quizzes = useStore(state => state.quizzes);
  const quizAttempts = useStore(state => state.quizAttempts);
  const user = useStore(state => state.user);

  const quiz = quizzes.find(q => q.id === quizId);
  const attempt = quizAttempts.find(qa => qa.quizId === quizId && qa.studentId === user.id);

  if (!quiz || !attempt) {
    return <Navigate to="/student/courses" replace />;
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  const isPassing = attempt.score >= 70; // 70% passing threshold for UI color purposes

  return (
    <div className="max-w-3xl mx-auto py-6 pb-24 h-full overflow-y-auto">
      <button 
        onClick={() => navigate(`/student/courses/${quiz.courseId}`)}
        className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:underline mb-6"
      >
        <ChevronLeft size={16} />
        Back to Course
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6 text-center">
        <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6 ${isPassing ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
          <Award size={48} />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Quiz Completed!</h1>
        <p className="text-gray-500 mb-8">{quiz.title}</p>
        
        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
            <p className="text-sm text-gray-500 font-medium mb-1">Your Score</p>
            <p className={`text-3xl font-extrabold ${isPassing ? 'text-green-600' : 'text-red-600'}`}>
              {attempt.score}%
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
            <p className="text-sm text-gray-500 font-medium mb-1">Time Taken</p>
            <p className="text-xl font-bold text-gray-900 flex items-center justify-center gap-1 mt-1">
              <Clock size={20} className="text-gray-400" />
              {formatTime(attempt.timeTaken)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Detailed Breakdown</h2>
        
        <div className="space-y-8">
          {quiz.questions.map((question, index) => {
            const studentAnswerIdx = attempt.answers[question.id];
            const isCorrect = studentAnswerIdx === question.correctOptionIndex;
            
            return (
              <div key={question.id} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                <div className="flex items-start gap-3 mb-4">
                  {isCorrect ? (
                    <CheckCircle className="text-green-500 mt-1 shrink-0" size={24} />
                  ) : (
                    <XCircle className="text-red-500 mt-1 shrink-0" size={24} />
                  )}
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">Question {index + 1}</h3>
                    <p className="text-lg font-medium text-gray-900">{question.text}</p>
                  </div>
                </div>
                
                <div className="space-y-2 pl-9">
                  {question.options.map((option, optIndex) => {
                    const isStudentChoice = studentAnswerIdx === optIndex;
                    const isActualCorrect = question.correctOptionIndex === optIndex;
                    
                    let bgColor = 'bg-gray-50 border-gray-200 text-gray-600';
                    let icon = null;
                    
                    if (isActualCorrect) {
                      bgColor = 'bg-green-50 border-green-200 text-green-900 font-medium';
                      icon = <CheckCircle size={16} className="text-green-600" />;
                    } else if (isStudentChoice && !isActualCorrect) {
                      bgColor = 'bg-red-50 border-red-200 text-red-900 font-medium';
                      icon = <XCircle size={16} className="text-red-600" />;
                    }
                    
                    return (
                      <div 
                        key={optIndex}
                        className={`flex items-center justify-between p-3 rounded-lg border ${bgColor}`}
                      >
                        <span className="flex items-center gap-2">
                           {isStudentChoice && <span className="w-2 h-2 rounded-full bg-current shrink-0" />}
                           {option}
                        </span>
                        {icon}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
