import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { ChevronLeft, Plus, Trash2, Save, AlertCircle } from 'lucide-react';

const TeacherQuizBuilder = () => {
  const { courseId, quizId } = useParams();
  const navigate = useNavigate();
  const quizzes = useStore(state => state.quizzes);
  const addQuiz = useStore(state => state.addQuiz);
  const updateQuiz = useStore(state => state.updateQuiz);

  const isEditing = !!quizId;
  const initialQuiz = isEditing ? quizzes.find(q => q.id === quizId) : null;

  const [title, setTitle] = useState('');
  const [timeLimit, setTimeLimit] = useState(15);
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialQuiz) {
      setTitle(initialQuiz.title);
      setTimeLimit(initialQuiz.timeLimit);
      setQuestions(initialQuiz.questions || []);
    } else {
      // Add one default question to start
      addQuestion();
    }
  }, [initialQuiz]);

  const addQuestion = () => {
    setQuestions([...questions, {
      id: `new-${Date.now()}`,
      text: '',
      options: ['', ''],
      correctOptionIndex: 0
    }]);
  };

  const removeQuestion = (index) => {
    const newQuestions = [...questions];
    newQuestions.splice(index, 1);
    setQuestions(newQuestions);
  };

  const updateQuestionText = (index, text) => {
    const newQuestions = [...questions];
    newQuestions[index].text = text;
    setQuestions(newQuestions);
  };

  const addOption = (questionIndex) => {
    const newQuestions = [...questions];
    if (newQuestions[questionIndex].options.length < 4) {
      newQuestions[questionIndex].options.push('');
      setQuestions(newQuestions);
    }
  };

  const removeOption = (questionIndex, optionIndex) => {
    const newQuestions = [...questions];
    if (newQuestions[questionIndex].options.length > 2) {
      newQuestions[questionIndex].options.splice(optionIndex, 1);
      // Adjust correctOptionIndex if necessary
      if (newQuestions[questionIndex].correctOptionIndex >= newQuestions[questionIndex].options.length) {
        newQuestions[questionIndex].correctOptionIndex = newQuestions[questionIndex].options.length - 1;
      }
      setQuestions(newQuestions);
    }
  };

  const updateOptionText = (questionIndex, optionIndex, text) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].options[optionIndex] = text;
    setQuestions(newQuestions);
  };

  const setCorrectOption = (questionIndex, optionIndex) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].correctOptionIndex = optionIndex;
    setQuestions(newQuestions);
  };

  const handleSave = () => {
    setError('');
    if (!title.trim()) {
      setError('Quiz title is required.');
      return;
    }
    if (questions.length === 0) {
      setError('At least one question is required.');
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.text.trim()) {
        setError(`Question ${i + 1} text is required.`);
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].trim()) {
          setError(`Option ${j + 1} for Question ${i + 1} is required.`);
          return;
        }
      }
    }

    const quizData = {
      courseId: isEditing ? initialQuiz.courseId : courseId,
      title,
      timeLimit: parseInt(timeLimit, 10),
      questions: questions.map((q, idx) => ({
        id: q.id.startsWith('new-') ? `q-${Date.now()}-${idx}` : q.id,
        text: q.text,
        options: [...q.options],
        correctOptionIndex: q.correctOptionIndex
      }))
    };

    if (isEditing) {
      updateQuiz(quizId, quizData);
      navigate(`/teacher/courses/${initialQuiz.courseId}`);
    } else {
      addQuiz(quizData);
      navigate(`/teacher/courses/${courseId}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 pb-24 h-full overflow-y-auto">
      <button 
        onClick={() => navigate(isEditing ? `/teacher/courses/${initialQuiz.courseId}` : `/teacher/courses/${courseId}`)} 
        className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:underline mb-6"
      >
        <ChevronLeft size={16} />
        Back to Course
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">
          {isEditing ? 'Edit Quiz' : 'Create New Quiz'}
        </h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 text-sm font-medium">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-2">Quiz Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Midterm Exam"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Time Limit (mins)</label>
            <input
              type="number"
              min="1"
              value={timeLimit}
              onChange={(e) => setTimeLimit(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <h2 className="text-xl font-bold text-gray-900">Questions</h2>
          </div>

          {questions.map((question, qIndex) => (
            <div key={question.id} className="bg-gray-50 border border-gray-200 rounded-xl p-5 relative">
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => removeQuestion(qIndex)}
                  className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                  title="Remove Question"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              
              <h3 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">Question {qIndex + 1}</h3>
              
              <div className="mb-4">
                <textarea
                  value={question.text}
                  onChange={(e) => updateQuestionText(qIndex, e.target.value)}
                  placeholder="Enter question text here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none resize-y min-h-[100px]"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-bold text-gray-700">Options (Select the correct one)</label>
                {question.options.map((option, oIndex) => (
                  <div key={oIndex} className="flex items-center gap-3">
                    <input
                      type="radio"
                      name={`correct-${qIndex}`}
                      checked={question.correctOptionIndex === oIndex}
                      onChange={() => setCorrectOption(qIndex, oIndex)}
                      className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => updateOptionText(qIndex, oIndex, e.target.value)}
                      placeholder={`Option ${oIndex + 1}`}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm"
                    />
                    {question.options.length > 2 && (
                      <button
                        onClick={() => removeOption(qIndex, oIndex)}
                        className="text-gray-400 hover:text-red-500 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
                
                {question.options.length < 4 && (
                  <button
                    onClick={() => addOption(qIndex)}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 mt-2"
                  >
                    <Plus size={14} /> Add Option
                  </button>
                )}
              </div>
            </div>
          ))}

          <button
            onClick={addQuestion}
            className="w-full py-4 border-2 border-dashed border-gray-300 text-gray-500 hover:text-indigo-600 hover:border-indigo-400 hover:bg-indigo-50 font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            <Plus size={20} />
            Add Another Question
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 md:left-64 bg-white border-t border-gray-200 p-4 px-6 md:px-8 flex justify-end gap-3 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => navigate(isEditing ? `/teacher/courses/${initialQuiz.courseId}` : `/teacher/courses/${courseId}`)}
          className="px-5 py-2.5 text-gray-700 bg-gray-100 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-5 py-2.5 text-white bg-indigo-600 font-semibold rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Save size={18} />
          {isEditing ? 'Save Changes' : 'Create Quiz'}
        </button>
      </div>
    </div>
  );
};

export default TeacherQuizBuilder;
