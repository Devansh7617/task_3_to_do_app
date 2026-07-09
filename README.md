# MERN To-Do List App — Task 3 (Full CRUD)

A full-stack MERN To-Do List application supporting complete **CRUD** operations — Create, Read, Update, Delete — built for the Maincrafts Technology MERN Internship, Task 3.

This builds on Task 2 by adding **Edit**, **Delete**, and **Mark as Completed** features.

## 📁 Project Structure
```
mern-todo-app-task3/
├── backend/         # Express + MongoDB (Mongoose) API
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/        # React app (built with Vite)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── TaskItem.jsx
        └── index.css
```

## ✅ What it does
- **Create**: Add a new task via input + "Add Task" button.
- **Read**: Fetch and display all tasks from MongoDB on load.
- **Update**: Edit a task's text inline, and toggle a checkbox to mark it completed (completed tasks show with strikethrough).
- **Delete**: Remove a task permanently.

### API Routes (Express)
| Method | Route          | Purpose                          |
|--------|----------------|-----------------------------------|
| POST   | `/add`         | Add a new task                    |
| GET    | `/tasks`       | Get all tasks                     |
| PUT    | `/update/:id`  | Update task text and/or completed status |
| DELETE | `/delete/:id`  | Delete a task by ID               |

---

## 🚀 Setup Instructions

### 1. Get a MongoDB Atlas connection string
1. Sign up / log in at https://www.mongodb.com/cloud/atlas
2. Create a free cluster.
3. Click **Connect → Drivers**, copy the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/todoDB?retryWrites=true&w=majority
   ```
4. Replace `<username>` and `<password>` with your database user credentials.
5. Under **Network Access**, allow your IP (or `0.0.0.0/0` for testing).

### 2. Backend setup
```bash
cd backend
npm install
```
Create a `.env` file in `backend/` (copy `.env.example`) and paste your connection string:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/todoDB?retryWrites=true&w=majority
PORT=5000
```
Start the backend:
```bash
npm start
```
You should see:
```
✅ MongoDB Connected
Server running on port 5000
```

### 3. Frontend setup
Open a **new terminal**:
```bash
cd frontend
npm install
npm run dev
```
Vite will start the app, usually at **http://localhost:5173**

### 4. Try it out
- Add a task, then try:
  - ✅ Checking the checkbox → marks it completed (strikethrough)
  - ✏️ Clicking **Edit** → edit the text inline, then **Save** (or press Enter) / **Cancel** (or press Escape)
  - 🗑️ Clicking **Delete** → removes it immediately from the list and the database

---

## 🔧 Testing the API directly (optional, via Postman)
- `GET    http://localhost:5000/tasks`
- `POST   http://localhost:5000/add` — body: `{ "text": "Buy groceries" }`
- `PUT    http://localhost:5000/update/<task_id>` — body: `{ "text": "Buy milk" }` or `{ "completed": true }`
- `DELETE http://localhost:5000/delete/<task_id>`

---

## 🧠 How it works (the CRUD flow)
1. **Add**: React sends `POST /add` → Express saves a new `Task` doc in MongoDB → returns it → React adds it to state.
2. **Edit**: Clicking Edit switches that task into an editable input (local state in `TaskItem`). Saving sends `PUT /update/:id` with the new text → Express updates the doc via `findByIdAndUpdate` → React replaces that task in state with the updated version.
3. **Complete**: Toggling the checkbox sends `PUT /update/:id` with `{ completed: true/false }` → same update flow, just a different field.
4. **Delete**: Clicking Delete sends `DELETE /delete/:id` → Express removes the doc via `findByIdAndDelete` → React filters that task out of state.

## 📌 Notes
- `node_modules` folders are **not included** — run `npm install` in both `backend/` and `frontend/` after unzipping.
- Never commit your real `.env` file with credentials to GitHub — only `.env.example` is included here.
