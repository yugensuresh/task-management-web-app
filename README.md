# TaskForge 🚀

A full-stack **MERN** Task Management Web Application with a premium dark glassmorphism UI.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| State | React Context + useReducer |
| Styling | Vanilla CSS (glassmorphism design system) |
| HTTP Client | Axios |

## Features

- ✅ Create tasks with title, description, priority, and due date
- ✅ View all tasks in a responsive card grid
- ✅ Edit any task in an animated modal
- ✅ Delete tasks with a confirmation dialog
- ✅ Cycle task status: Pending → In Progress → Completed
- ✅ Filter by priority (Low / Medium / High) and status
- ✅ Search tasks by title
- ✅ Overdue and "due soon" date highlights
- ✅ Live stats bar (total, pending, in-progress, completed)
- ✅ Full client-side + server-side validation

## Prerequisites

- Node.js ≥ 18
- MongoDB (local installation or Atlas)

## Getting Started

### 1. Clone the repo

```bash
git clone <repo-url>
cd TaskForge
```

### 2. Start the backend

```bash
cd server
npm install
# Edit .env if you want to use MongoDB Atlas
npm run dev       # uses nodemon for hot-reload
```

The server runs at **http://localhost:5000**

### 3. Start the frontend

```bash
cd client
npm install
npm run dev
```

The frontend runs at **http://localhost:5173**

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (supports `?status=`, `?priority=`, `?search=`) |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:id` | Get a single task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Environment Variables

Create `server/.env`:

```env
MONGO_URI=mongodb://localhost:27017/taskforge
PORT=5000
NODE_ENV=development
```

## Project Structure

```
TaskForge/
├── server/
│   ├── config/db.js          # MongoDB connection
│   ├── models/Task.js        # Mongoose schema
│   ├── routes/taskRoutes.js  # REST API
│   ├── middleware/errorHandler.js
│   └── server.js             # Express entry point
└── client/
    └── src/
        ├── api/taskApi.js    # Axios API layer
        ├── context/TaskContext.jsx  # Global state
        ├── components/       # UI components
        │   ├── Navbar.jsx
        │   ├── StatsBar.jsx
        │   ├── FilterBar.jsx
        │   ├── TaskForm.jsx
        │   ├── TaskCard.jsx
        │   └── TaskList.jsx
        └── pages/Dashboard.jsx
```
