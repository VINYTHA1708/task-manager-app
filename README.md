# 📝 Task Manager Application

A full-stack Task Manager app built using React (Vite) for the frontend and Node.js + Express for the backend. It demonstrates core CRUD operations, REST API integration, and clean structure.

---

## 📸 Screenshots

![UI](./screenshots/ui.png)  
![Add Task](./screenshots/add-task.png)  
![Completed Task](./screenshots/completed.png)

---

## 🛠 Tech Stack

- Frontend: React 18, Vite, JavaScript, CSS
- Backend: Node.js, Express
- Storage: In-memory (per process)

---

## ⚙️ Setup & Run

### Install dependencies

Backend:
cd backend  
npm install

Frontend:
cd frontend  
npm install

---

### Run the application

Backend:
cd backend  
npm run dev  
(or npm start)

Frontend:
cd frontend  
npm run dev

---

## 🔌 API Endpoints

- GET /tasks → Get all tasks
- POST /tasks → Create task
- PATCH /tasks/:id → Update task
- DELETE /tasks/:id → Delete task

---

## ✨ Features

- Add, view, update, and delete tasks
- Mark tasks as completed/incomplete
- Basic validation
- Loading and error handling
- Filter tasks (All / Active / Completed)
- Inline editing of task title

---

## ⚖️ Assumptions & Trade-offs

- Uses in-memory storage (data resets on restart)
- No authentication (out of scope)
- Focused on functionality over UI complexity
- Optimistic UI updates for better responsiveness

---

## 🚀 Future Improvements

- Add database (MongoDB / PostgreSQL)
- Improve UI/UX
- Add authentication
- Add tests and deployment

---

## 📌 Summary

This project demonstrates a clean and practical approach to building a full-stack application with proper API design, state management, and separation of concerns within a limited scope.
