# Scalable Web App with Authentication & Dashboard

A full-stack web application built with **React, Node.js, Express, and MongoDB**, featuring JWT-based authentication, protected routes, and a task management dashboard.

This project was developed as part of an internship assignment to demonstrate frontend–backend integration, security best practices, and scalable project structure.

---

## 🚀 Features

### 🔐 Authentication
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes (dashboard accessible only when logged in)
- Logout functionality

### 📋 Dashboard
- Create, read, update, and delete tasks
- Mark tasks as completed / pending
- Search tasks by title
- Filter tasks (All / Completed / Pending)
- Dark mode toggle 🌙
- Responsive UI with modern design

### 👤 User Profile
- Fetch logged-in user profile (name & email)
- User-specific tasks (data isolation)

---

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Axios
- React Router
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (JSON Web Tokens)
- bcrypt

---

## 📂 Project Structure

```text
scalable-web-app/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── index.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│
└── README.md



Setup Instructions:
Backend Setup

cd backend
npm install
npm run dev

-> Create a .env file in backend/:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


🔌 API Endpoints
Auth
POST /api/auth/register – Register user

POST /api/auth/login – Login user

GET /api/auth/profile – Get logged-in user profile

Tasks (Protected)
GET /api/tasks – Fetch all tasks

POST /api/tasks – Create task

PUT /api/tasks/:id – Update task (toggle completed)

DELETE /api/tasks/:id – Delete task




🔌 API Endpoints
Auth
POST /api/auth/register – Register user

POST /api/auth/login – Login user

GET /api/auth/profile – Get logged-in user profile

Tasks (Protected)
GET /api/tasks – Fetch all tasks

POST /api/tasks – Create task

PUT /api/tasks/:id – Update task (toggle completed)

DELETE /api/tasks/:id – Delete task


📈 Scalability Notes

To scale this application for production:

Use refresh tokens & HTTP-only cookies

Add role-based access control

Move API logic into service layers

Add pagination for tasks

Deploy backend behind a reverse proxy (Nginx)

Use cloud database & CI/CD pipeline


