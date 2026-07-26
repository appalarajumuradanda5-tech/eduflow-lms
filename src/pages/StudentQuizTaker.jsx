import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { Clock, AlertCircle, ChevronLeft } from 'lucide-react';

const StudentQuizTaker = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const quizzes = useStore(state => state.quizzes);
  const quizAttempts = useStore(state => state.quizAttempts);
  const user = useStore(state => state.user);
  const submitQuizAttempt = useStore(state => state.submitQuizAttempt);
  const generateCertificate = useStore(state => state.generateCertificate);

  const quiz = quizzes.find(q => q.id === quizId);
  const previousAttempt = quizAttempts.find(qa => qa.quizId === quizId && qa.studentId === user.id);

  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(quiz ? quiz.timeLimit * 60 : 0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Timer effect
  useEffect(() => {
    if (!quiz || previousAttempt || isSubmitting) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz, previousAttempt, isSubmitting]);

  // Prevent back navigation during quiz if they started
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  if (!quiz) {
    return <Navigate to="/student/courses" replace />;
  }

  if (previousAttempt) {
    return <Navigate to={`/student/quizzes/${quizId}/results`} replace />;
  }

  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.correctOptionIndex) {
        correctCount++;
      }
    });
    return Math.round((correctCount / quiz.questions.length) * 100);
  };

  const handleSubmit = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    const score = calculateScore();
    const timeTaken = (quiz.timeLimit * 60) - timeLeft;
    
    submitQuizAttempt(quiz.id, user.id, score, answers, timeTaken);
    
    // Auto-generate certificate if they pass the quiz (70% threshold)
    if (score >= 70) {
      generateCertificate(user.id, quiz.courseId);
    }
    
    navigate(`/student/quizzes/${quiz.id}/results`, { replace: true });
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const isWarning = timeLeft <= 60; // Less than 1 minute

  return (
    <div className="max-w-3xl mx-auto py-6 pb-24 h-full overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 mb-2">{quiz.title}</h1>
            <p className="text-sm text-gray-500">{quiz.questions.length} Questions</p>
          </div>
          
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold ${isWarning ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-indigo-50 text-indigo-700'}`}>
            <Clock size={18} />
            <span className="tabular-nums">{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="space-y-8">
          {quiz.questions.map((question, index) => (
            <div key={question.id} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
              <h3 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Question {index + 1}</h3>
              <p className="text-lg font-medium text-gray-900 mb-4 whitespace-pre-wrap">{question.text}</p>
              
              <div className="space-y-3">
                {question.options.map((option, optIndex) => {
                  const isSelected = answers[question.id] === optIndex;
                  return (
                    <div 
                      key={optIndex}
                      onClick={() => handleSelectOption(question.id, optIndex)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-medium' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-700'}`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? 'border-indigo-600' : 'border-gray-400'}`}>
                        {isSelected && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
                      </div>
                      <span>{option}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 md:left-64 bg-white border-t border-gray-200 p-4 flex justify-between items-center z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
         <div className="text-sm font-medium text-gray-500 ml-4 hidden md:block">
            {Object.keys(answers).length} of {quiz.questions.length} answered
         </div>
        <button
          onClick={() => {
            if (Object.keys(answers).length < quiz.questions.length) {
              if (window.confirm('You have unanswered questions. Are you sure you want to submit?')) {
                handleSubmit();
              }
            } else {
              handleSubmit();
            }
          }}
          className="w-full md:w-auto px-8 py-3 text-white bg-indigo-600 font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
};

export default StudentQuizTaker;
