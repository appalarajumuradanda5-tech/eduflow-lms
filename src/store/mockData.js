export const initialUsers = [
  { id: 'u1', name: 'Admin Teacher', email: 'teacher@lms.com', role: 'teacher', password: 'password' },
  { id: 'u2', name: 'John Student', email: 'student@lms.com', role: 'student', password: 'password' },
  { id: 'u3', name: 'Sarah Miller', email: 'sarah@lms.com', role: 'student', password: 'password' },
  { id: 'u4', name: 'Alex Johnson', email: 'alex@lms.com', role: 'student', password: 'password' },
  { id: 'u5', name: 'Emily Davis', email: 'emily@lms.com', role: 'student', password: 'password' },
  { id: 'u6', name: 'Michael Brown', email: 'michael@lms.com', role: 'student', password: 'password' }
];

export const initialCourses = [
  {
    id: 'c1',
    title: 'Introduction to React & Modern Frontend',
    description: 'Master component-driven development, hooks, state management, and modern React patterns.',
    category: 'Programming',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u2', 'u3', 'u4', 'u5']
  },
  {
    id: 'c2',
    title: 'Advanced UI/UX & TailwindCSS Design',
    description: 'Learn modern web design systems, UI typography, micro-interactions, and responsive layouts.',
    category: 'Design',
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u2', 'u4', 'u6']
  },
  {
    id: 'c3',
    title: 'Fullstack Node.js & Express API Architecture',
    description: 'Build scalable backend services, JWT authentication systems, REST APIs, and database integrations.',
    category: 'Programming',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u2', 'u3', 'u5', 'u6']
  },
  {
    id: 'c4',
    title: 'Digital Marketing & Growth Hacking',
    description: 'Implement multi-channel digital marketing campaigns, audience targeting, and funnel conversion strategy.',
    category: 'Marketing',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u2', 'u3']
  },
  {
    id: 'c5',
    title: 'Business Analytics & Data-Driven SQL',
    description: 'Turn raw datasets into business strategy insights using SQL queries, aggregation, and dash reporting.',
    category: 'Business',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u4', 'u5', 'u6']
  },
  {
    id: 'c6',
    title: 'Python Data Science Masterclass',
    description: 'Learn Pandas, NumPy, Data Visualization, and statistical analysis with Python Jupyter notebooks.',
    category: 'Programming',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u2', 'u5']
  },
  {
    id: 'c7',
    title: 'Motion Design & Prototype Systems',
    description: 'Create fluid UI micro-animations and interactive prototypes in Figma, Lottie, and After Effects.',
    category: 'Design',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u3', 'u6']
  },
  {
    id: 'c8',
    title: 'Financial Modeling & Valuation for Startups',
    description: 'Build comprehensive financial models, cash flow forecasts, unit economics, and pitch deck metrics.',
    category: 'Business',
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u2', 'u4']
  },
  {
    id: 'c9',
    title: 'Agile & Scrum Project Leadership',
    description: 'Lead engineering sprints, manage user stories, optimize velocity, and master Scrum leadership.',
    category: 'Business',
    thumbnailUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u3', 'u5']
  },
  {
    id: 'c10',
    title: 'SEO & Organic Growth Strategy',
    description: 'Master technical SEO audits, keyword strategy, backlink building, and Google Search Console performance.',
    category: 'Marketing',
    thumbnailUrl: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80',
    instructorId: 'u1',
    enrolledStudentIds: ['u2', 'u6']
  }
];

export const initialMaterials = [
  { id: 'm1', courseId: 'c1', title: 'React 19 Core Hooks Cheatsheet.pdf', type: 'application/pdf', size: 1245000, uploadDate: '2026-06-10T10:00:00Z' },
  { id: 'm2', courseId: 'c1', title: 'State Management Best Practices.docx', type: 'application/docx', size: 850000, uploadDate: '2026-06-15T14:30:00Z' },
  { id: 'm3', courseId: 'c2', title: 'Design System Typography Guide.pdf', type: 'application/pdf', size: 3400000, uploadDate: '2026-06-18T09:15:00Z' },
  { id: 'm4', courseId: 'c3', title: 'Express Middleware & Security Template.zip', type: 'application/zip', size: 5200000, uploadDate: '2026-06-20T11:45:00Z' },
  { id: 'm5', courseId: 'c4', title: 'Funnel Optimization Playbook.pdf', type: 'application/pdf', size: 1900000, uploadDate: '2026-06-22T16:00:00Z' }
];

export const initialAssignments = [
  {
    id: 'a1',
    courseId: 'c1',
    title: 'Build an Interactive Dashboard Widget',
    instructions: 'Create a responsive dashboard widget in React with custom state hooks and dark mode support.',
    dueDate: '2026-12-31T23:59:59Z',
    allowLate: true
  },
  {
    id: 'a2',
    courseId: 'c1',
    title: 'Component Library & Design Tokens',
    instructions: 'Implement reusable Button, Input, and Modal components using atomic design principles.',
    dueDate: '2026-07-01T23:59:59Z',
    allowLate: false
  },
  {
    id: 'a3',
    courseId: 'c2',
    title: 'E-Commerce Mobile App Design Wireframes',
    instructions: 'Design interactive high-fidelity wireframes in Figma for an e-commerce checkout experience.',
    dueDate: '2026-07-10T23:59:59Z',
    allowLate: true
  },
  {
    id: 'a4',
    courseId: 'c3',
    title: 'REST API Authentication & JWT Middleware',
    instructions: 'Implement secure login, registration, password hashing with bcrypt, and JWT route verification.',
    dueDate: '2026-11-30T23:59:59Z',
    allowLate: true
  },
  {
    id: 'a5',
    courseId: 'c4',
    title: 'Omnichannel Marketing Campaign Proposal',
    instructions: 'Prepare a 5-page PDF campaign proposal detailing user personas, channel allocation, and KPI targets.',
    dueDate: '2026-07-05T23:59:59Z',
    allowLate: false
  },
  {
    id: 'a6',
    courseId: 'c6',
    title: 'Data Cleaning & Exploratory Analysis Notebook',
    instructions: 'Clean messy sales dataset using Pandas and generate 5 key visualizations in Jupyter.',
    dueDate: '2026-07-15T23:59:59Z',
    allowLate: true
  }
];

export const initialSubmissions = [
  {
    id: 's1',
    assignmentId: 'a1',
    studentId: 'u2',
    fileName: 'dashboard-widget-john.zip',
    status: 'Submitted',
    grade: null,
    feedback: null,
    submittedAt: '2026-07-20T14:20:00Z'
  },
  {
    id: 's2',
    assignmentId: 'a2',
    studentId: 'u2',
    fileName: 'component-library-john.zip',
    status: 'Graded',
    grade: 95,
    feedback: 'Exceptional component structure and accessibility attributes!',
    submittedAt: '2026-06-28T18:45:00Z'
  },
  {
    id: 's3',
    assignmentId: 'a3',
    studentId: 'u2',
    fileName: 'figma-wireframes-john.pdf',
    status: 'Graded',
    grade: 88,
    feedback: 'Great spacing and visual hierarchy. Watch font scaling on smaller screens.',
    submittedAt: '2026-07-08T09:30:00Z'
  },
  {
    id: 's4',
    assignmentId: 'a5',
    studentId: 'u2',
    fileName: 'marketing-proposal-john.pdf',
    status: 'Graded',
    grade: 92,
    feedback: 'Solid CAC and LTV projections.',
    submittedAt: '2026-07-04T16:10:00Z'
  },
  {
    id: 's5',
    assignmentId: 'a2',
    studentId: 'u3',
    fileName: 'sarah-component-lib.zip',
    status: 'Submitted',
    grade: null,
    feedback: null,
    submittedAt: '2026-06-30T22:15:00Z'
  },
  {
    id: 's6',
    assignmentId: 'a3',
    studentId: 'u4',
    fileName: 'alex-design-submission.pdf',
    status: 'Late',
    grade: null,
    feedback: null,
    submittedAt: '2026-07-12T11:00:00Z'
  },
  {
    id: 's7',
    assignmentId: 'a6',
    studentId: 'u5',
    fileName: 'emily-eda-notebook.ipynb',
    status: 'Graded',
    grade: 98,
    feedback: 'Flawless analysis and beautiful chart formatting.',
    submittedAt: '2026-07-14T15:50:00Z'
  }
];

export const initialQuizzes = [
  {
    id: 'q1',
    courseId: 'c1',
    title: 'React Fundamentals Quiz',
    timeLimit: 10, // minutes
    questions: [
      { id: 'q1-1', text: 'What hook is used to manage local state?', options: ['useEffect', 'useState', 'useContext', 'useReducer'], correctOptionIndex: 1 },
      { id: 'q1-2', text: 'Can a React component return multiple root elements without a fragment?', options: ['Yes', 'No'], correctOptionIndex: 1 }
    ]
  },
  {
    id: 'q2',
    courseId: 'c1',
    title: 'Advanced React Patterns',
    timeLimit: 15,
    questions: [
      { id: 'q2-1', text: 'What is the primary use of useMemo?', options: ['To fetch data', 'To memoize a calculated value', 'To memoize a callback function', 'To manage side effects'], correctOptionIndex: 1 }
    ]
  }
];

export const initialQuizAttempts = [
  {
    id: 'qa1',
    quizId: 'q1',
    studentId: 'u2',
    score: 100, // percentage
    answers: { 'q1-1': 1, 'q1-2': 1 },
    timeTaken: 120, // seconds
    submittedAt: '2026-07-15T10:00:00Z'
  }
];

export const initialCertificates = [
  {
    id: 'cert1',
    studentId: 'u2',
    courseId: 'c1',
    issuedAt: '2026-07-20T10:00:00Z'
  }
];

export const initialDiscussions = [
  {
    id: 'd1',
    courseId: 'c1',
    authorId: 'u2',
    title: 'How do React Hooks work under the hood?',
    body: 'I am struggling to understand how React keeps track of state between renders using hooks. Can someone explain?',
    createdAt: '2026-07-24T10:30:00Z',
    replies: [
      {
        id: 'r1',
        authorId: 'u1',
        body: 'Great question! React hooks rely on the call order. This is why you cannot put them inside conditionals or loops. React maintains an internal array of state cells for each component instance.',
        createdAt: '2026-07-24T11:15:00Z'
      }
    ]
  },
  {
    id: 'd2',
    courseId: 'c1',
    authorId: 'u3',
    title: 'Error when importing Context',
    body: 'I am getting a "cannot read property Provider of undefined" error when trying to use my AuthContext. Help?',
    createdAt: '2026-07-25T08:20:00Z',
    replies: []
  }
];

export const initialLiveClasses = [
  {
    id: 'lc1',
    courseId: 'c1',
    title: 'React Hooks Deep Dive',
    description: 'An interactive session exploring advanced React Hooks.',
    scheduledFor: '2026-07-28T10:00:00Z',
    duration: 90,
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    status: 'scheduled'
  },
  {
    id: 'lc2',
    courseId: 'c2',
    title: 'Design Systems Q&A',
    description: 'Open Q&A session about typography and spacing.',
    scheduledFor: '2026-07-20T14:00:00Z',
    duration: 60,
    meetingLink: 'https://meet.google.com/xyz-uvwx-yz',
    status: 'completed'
  },
  {
    id: 'lc3',
    courseId: 'c1',
    title: 'Live Coding: Dashboard UI',
    description: 'Watch me build a dashboard UI from scratch in real-time.',
    scheduledFor: '2026-07-25T15:00:00Z',
    duration: 120,
    meetingLink: 'https://meet.google.com/live-code-sesh',
    status: 'live'
  }
];
