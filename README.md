<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
=======
# eduflow-lms
A full-stack Learning Management System (LMS) with role-based access for Teachers and Students — supporting course creation, assignment management, secure file uploads, grading &amp; feedback, and real-time dashboards. Built with React, Node.js, Express, and MongoDB.

# EduFlow LMS 📚

A full-stack **Learning Management System (LMS)** that connects Teachers and Students in one unified platform — enabling course creation, assignment management, secure file handling, grading, and real-time progress tracking, all through a clean, responsive interface.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

---

## 🚀 Overview

EduFlow LMS is designed around two core roles — **Teacher** and **Student** — each with a tailored experience and permission set. Teachers can build and manage course catalogs, publish assignments, and grade student submissions. Students can enroll in courses, access learning materials, submit assignments, and track their grades and feedback — all from a personalized dashboard.

---

## ✨ Features

### 👩‍🏫 Teacher
- Create, edit, and delete courses (title, description, category, thumbnail)
- Upload and manage course materials
- Create and manage assignments with due dates
- Review student submissions and assign grades with written feedback
- Dashboard overview: total courses, enrolled students, assignments, and a live grading queue

### 🎓 Student
- Browse and enroll in available courses
- Access enrolled course content and materials
- Submit assignments with secure file uploads
- Track submission status (Not Submitted / Submitted / Late / Graded)
- View grades and instructor feedback on a personal dashboard

### 🔐 Authentication & Security
- JWT-based authentication (access + refresh tokens)
- Role-based route protection (frontend + backend)
- Secure password handling and validation
- Show/hide password toggle on all auth and profile forms

### 🔎 Discovery & Usability
- Search courses by keyword
- Filter by category and sort options
- Paginated course catalog for scalability
- Fully responsive UI — optimized for mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Layer            | Technology                          |
|-------------------|--------------------------------------|
| Frontend          | React (Vite), React Router, Axios   |
| Styling           | Tailwind CSS                         |
| Backend           | Node.js, Express.js                  |
| Database          | MongoDB (Mongoose ODM)               |
| Authentication    | JWT (JSON Web Tokens)                |
| File Uploads      | Multer                               |
| State Management  | React Context API                    |

---

## 📂 Project Structure

```
eduflow-lms/
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Route-level pages (Login, Dashboard, Courses, etc.)
│   │   ├── context/       # Auth & app-wide state
│   │   └── ...
├── server/                # Express backend
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API route handlers
│   ├── middleware/        # Auth & role-check middleware
│   ├── uploads/           # Uploaded files (materials, submissions)
│   └── ...
├── .gitignore
├── README.md
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/eduflow-lms.git
   cd eduflow-lms
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd server
   npm install

   # Frontend
   cd ../client
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file inside `server/`:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   JWT_REFRESH_SECRET=your_refresh_secret
   ```

4. **Run the app**
   ```bash
   # Start backend (from /server)
   npm run dev

   # Start frontend (from /client)
   npm run dev
   ```

5. Open the app at `http://localhost:5173`

---

## 📸 Screenshots

*(Add screenshots of your Login, Dashboard, Course Catalog, and Grading pages here to showcase the UI.)*

---

## 🗺️ Roadmap

- [ ] Email notifications for grading and due dates
- [ ] Course completion certificates
- [ ] Discussion forums per course
- [ ] Analytics export (CSV/PDF reports)

---

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change, then submit a pull request.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👤 Author

Built by Appalaraju Muradanda — feel free to reach out or connect on https://www.linkedin.com/in/appalaraju-muradanda-1bb437369/.
>>>>>>> b614736eb4ce0a7303f0fb89d22709e98579ee1a
