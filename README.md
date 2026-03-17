# Student Task Manager

A beginner-friendly MERN stack application for managing student tasks. This project demonstrates a full-stack web application with authentication, CRUD operations, and a responsive UI.

## Features

- **User Authentication**: Secure Login and Registration using JWT.
- **Task Management**: Create, Read, Update, and Delete tasks.
- **Categories**: Organize tasks into 'Assignment', 'Exam', 'Project', or 'Personal'.
- **Smart Dashboard**:
    - **Statistics**: View Total, Completed, and Pending task counts.
    - **Search**: Real-time filtering by task title.
    - **Filters**: Filter by Category and Priority.
- **Due Date Alerts**:
    - **Yellow Highlighting**: Tasks due Today.
    - **Red Highlighting**: Overdue tasks.
- **Responsive Design**: Clean and simple UI suitable for all devices.n interface built with React and vanilla CSS.
- **Security**: Password hashing and protected API routes.

## Tech Stack

- **Frontend**: React.js, Vite, React Router, Axios, Vanilla CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Tools**: Docker (for MongoDB), Git

## Prerequisites

- Node.js (v14 or higher)
- Docker (for MongoDB) OR a running MongoDB instance

## Getting Started

### 1. Setup Database
Run MongoDB using Docker:
```bash
docker-compose up -d
```
Or ensure you have a MongoDB instance running at `mongodb://localhost:27017/taskmanager`.

### 2. Setup Backend
 Navigate to the server directory:
```bash
cd server
npm install
npm run dev
```
The server will start on `http://localhost:5001`.

### 3. Setup Frontend
Navigate to the client directory:
```bash
cd client
npm install
npm run dev
```
The client will start on `http://localhost:5173`.

### 4. Usage
1. Open `http://localhost:5173` in your browser.
2. Register a new account.
3. Login to access the dashboard.
4. Add, edit, or delete tasks.

## Folder Structure

- `client/`: React Setup
  - `src/components`: UI Components (Sidebar, TaskItem, TaskForm)
  - `src/pages`: Page Components (Login, Register, Dashboard)
  - `src/context`: Global State (AuthContext)
- `server/`: Node.js Setup
  - `controllers`: Logic for Auth and Tasks
  - `models`: Database Schemas
  - `routes`: API Routes
  - `middleware`: Auth Protection

## API Endpoints

- `POST /api/auth/register`: Register user
- `POST /api/auth/login`: Login user
- `GET /api/tasks`: Get all tasks
- `POST /api/tasks`: Create task
- `PUT /api/tasks/:id`: Update task
- `DELETE /api/tasks/:id`: Delete task
