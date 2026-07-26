import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialUsers, initialCourses, initialMaterials, initialAssignments, initialSubmissions, initialQuizzes, initialQuizAttempts, initialCertificates, initialDiscussions, initialLiveClasses } from './mockData';

const useStore = create(
  persist(
    (set, get) => ({
  // --- Auth State ---
  user: null, // { id, name, email, role }
  login: (email, password) => {
    const users = get().users;
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      const { password: _password, ...userWithoutPassword } = foundUser;
      set({ user: userWithoutPassword });
      return true;
    }
    return false;
  },
  logout: () => set({ user: null }),
  register: (name, email, password, role) => {
    const newUser = { id: `u${Date.now()}`, name, email, password, role };
    set(state => ({ users: [...state.users, newUser], user: { id: newUser.id, name, email, role } }));
    return true;
  },
  updateProfile: (id, data) => set(state => {
    const updatedUsers = state.users.map(u => u.id === id ? { ...u, ...data } : u);
    const updatedUser = state.user?.id === id ? { ...state.user, ...data } : state.user;
    return { users: updatedUsers, user: updatedUser };
  }),

  // --- Data State ---
  users: initialUsers,
  courses: initialCourses,
  materials: initialMaterials,
  assignments: initialAssignments,
  submissions: initialSubmissions,
  quizzes: initialQuizzes,
  quizAttempts: initialQuizAttempts,
  certificates: initialCertificates,
  discussions: initialDiscussions,
  liveClasses: initialLiveClasses,
  notifications: [],

  // --- Notification Actions ---
  addNotification: (userId, title, message, type) => set(state => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    return { notifications: [newNotif, ...state.notifications] };
  }),
  markNotificationAsRead: (id) => set(state => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
  })),
  markAllNotificationsAsRead: (userId) => set(state => ({
    notifications: state.notifications.map(n => n.userId === userId ? { ...n, isRead: true } : n)
  })),

  // --- Course Actions ---
  addCourse: (courseData) => set(state => ({
    courses: [...state.courses, { ...courseData, id: `c${Date.now()}`, enrolledStudentIds: [] }]
  })),
  updateCourse: (id, courseData) => set(state => ({
    courses: state.courses.map(c => c.id === id ? { ...c, ...courseData } : c)
  })),
  deleteCourse: (id) => set(state => ({
    courses: state.courses.filter(c => c.id !== id),
    // Also cleanup materials and assignments related to this course
    materials: state.materials.filter(m => m.courseId !== id),
    assignments: state.assignments.filter(a => a.courseId !== id),
    quizzes: state.quizzes.filter(q => q.courseId !== id)
  })),
  enrollInCourse: (courseId, studentId) => set(state => ({
    courses: state.courses.map(c => 
      c.id === courseId && !c.enrolledStudentIds.includes(studentId)
        ? { ...c, enrolledStudentIds: [...c.enrolledStudentIds, studentId] }
        : c
    )
  })),

  // --- Material Actions ---
  addMaterial: (material) => set(state => ({
    materials: [...state.materials, { ...material, id: `m${Date.now()}` }]
  })),
  deleteMaterial: (id) => set(state => ({
    materials: state.materials.filter(m => m.id !== id)
  })),

  // --- Assignment Actions ---
  addAssignment: (assignment) => set(state => ({
    assignments: [...state.assignments, { ...assignment, id: `a${Date.now()}` }]
  })),
  updateAssignment: (id, assignmentData) => set(state => ({
    assignments: state.assignments.map(a => a.id === id ? { ...a, ...assignmentData } : a)
  })),
  deleteAssignment: (id) => set(state => ({
    assignments: state.assignments.filter(a => a.id !== id),
    submissions: state.submissions.filter(s => s.assignmentId !== id)
  })),

  // --- Submission Actions ---
  submitAssignment: (assignmentId, studentId, fileName) => set(state => {
    // Check if submission already exists
    const existingIndex = state.submissions.findIndex(s => s.assignmentId === assignmentId && s.studentId === studentId);
    const newSubmission = {
      id: existingIndex >= 0 ? state.submissions[existingIndex].id : `s${Date.now()}`,
      assignmentId,
      studentId,
      fileName,
      status: 'Submitted',
      grade: null,
      feedback: null,
      submittedAt: new Date().toISOString()
    };
    
    if (existingIndex >= 0) {
      const newSubmissions = [...state.submissions];
      newSubmissions[existingIndex] = newSubmission;
      return { submissions: newSubmissions };
    } else {
      return { submissions: [...state.submissions, newSubmission] };
    }
  }),
  gradeSubmission: (submissionId, grade, feedback) => set(state => ({
    submissions: state.submissions.map(s => 
      s.id === submissionId ? { ...s, grade, feedback, status: 'Graded' } : s
    )
  })),

  // --- Quiz Actions ---
  addQuiz: (quizData) => set(state => ({
    quizzes: [...state.quizzes, { ...quizData, id: `q${Date.now()}` }]
  })),
  updateQuiz: (id, quizData) => set(state => ({
    quizzes: state.quizzes.map(q => q.id === id ? { ...q, ...quizData } : q)
  })),
  deleteQuiz: (id) => set(state => ({
    quizzes: state.quizzes.filter(q => q.id !== id),
    quizAttempts: state.quizAttempts.filter(qa => qa.quizId !== id)
  })),
  submitQuizAttempt: (quizId, studentId, score, answers, timeTaken) => set(state => {
    const attempt = {
      id: `qa${Date.now()}`,
      quizId,
      studentId,
      score,
      answers,
      timeTaken,
      submittedAt: new Date().toISOString()
    };
    
    // Trigger notification
    const quiz = state.quizzes.find(q => q.id === quizId);
    if (quiz) {
      setTimeout(() => {
        useStore.getState().addNotification(
          studentId,
          'Quiz Graded',
          `You scored ${score}% on "${quiz.title}".`,
          'grade'
        );
      }, 0);
    }
    
    return { quizAttempts: [...state.quizAttempts, attempt] };
  }),

  // --- Certificate Actions ---
  generateCertificate: (studentId, courseId) => set(state => {
    // Prevent duplicates
    if (state.certificates.some(c => c.studentId === studentId && c.courseId === courseId)) {
      return state;
    }
    const newCert = {
      id: `cert-${Date.now()}`,
      studentId,
      courseId,
      issuedAt: new Date().toISOString()
    };
    
    // Trigger notification
    const course = state.courses.find(c => c.id === courseId);
    if (course) {
      setTimeout(() => {
        useStore.getState().addNotification(
          studentId,
          'Certificate Earned!',
          `Congratulations! You earned a certificate for "${course.title}".`,
          'award'
        );
      }, 0);
    }

    return { certificates: [...state.certificates, newCert] };
  }),

  // --- Discussion Actions ---
  addDiscussion: (courseId, authorId, title, body) => set(state => {
    const newDiscussion = {
      id: `d${Date.now()}`,
      courseId,
      authorId,
      title,
      body,
      createdAt: new Date().toISOString(),
      replies: []
    };
    return { discussions: [newDiscussion, ...state.discussions] };
  }),
  addReply: (discussionId, authorId, body) => set(state => {
    const newReply = {
      id: `r${Date.now()}`,
      authorId,
      body,
      createdAt: new Date().toISOString()
    };
    return {
      discussions: state.discussions.map(d => 
        d.id === discussionId 
          ? { ...d, replies: [...d.replies, newReply] } 
          : d
      )
    };
  }),
  deleteDiscussion: (id) => set(state => ({
    discussions: state.discussions.filter(d => d.id !== id)
  })),

  // --- Live Class Actions ---
  scheduleLiveClass: (courseId, title, description, scheduledFor, duration, meetingLink) => set(state => {
    const newClass = {
      id: `lc${Date.now()}`,
      courseId,
      title,
      description,
      scheduledFor,
      duration,
      meetingLink,
      status: 'scheduled'
    };
    return { liveClasses: [...state.liveClasses, newClass] };
  }),
  updateLiveClassStatus: (id, status) => set(state => ({
    liveClasses: state.liveClasses.map(lc => 
      lc.id === id ? { ...lc, status } : lc
    )
  })),
  deleteLiveClass: (id) => set(state => ({
    liveClasses: state.liveClasses.filter(lc => lc.id !== id)
  }))
    })
  ),
  {
    name: 'lms-storage',
  }
);

export default useStore;
