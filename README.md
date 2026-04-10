# 📝 Task Manager Application

A full-stack Task Manager app built using React (Vite) for the frontend and Node.js + Express for the backend. It demonstrates core CRUD operations, REST API integration, and clean structure.

---

## 📸 Screenshots

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/30174da6-f684-419f-adee-e753ed52d943" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/c35f84a5-6043-4b3b-87f9-b8b791a95bb6" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/4c2fe963-903f-4a4e-97c3-bef17ddc9051" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b3aba415-543f-4c89-9ce7-60fde5f63b00" />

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
