# ⚡ MERN Stack Task Management System

A full-stack **MERN (MongoDB, Express.js, React, Node.js)** Task Management web application built for internship submission. Features complete JWT Authentication, user-isolated MongoDB models, task priority levels, due date tracking, an interactive dashboard card section, dark/light mode themes, and multi-criteria search and filtering.

---

## 🌟 Key Features

- 🔐 **JWT Authentication & Security**
  - User Registration and Login with `bcryptjs` password hashing.
  - JWT token generation and storage in `localStorage`.
  - Express `protect` middleware securing API endpoints (`401 Unauthorized` handling).
  - Auto-redirection for unauthenticated users.

- 👤 **User-Isolated Task Management**
  - MongoDB models structured with `user` / `userId` (`ObjectId` reference).
  - Users can only view, update, and delete their own tasks.

- 📊 **Summary Dashboard Cards**
  - Live metric counters displaying:
    - **Total Tasks**
    - **Completed Tasks**
    - **Pending Tasks**
    - **High Priority Tasks**

- 🏷️ **Priority Levels & Due Dates**
  - Priority selector (**Low**, **Medium**, **High**) with color-coded badges.
  - Due date picker with real-time **Overdue** status indicators.

- 🔍 **Search, Filter & Sort**
  - Real-time search by task description.
  - Filter tasks by Priority and Completion status (Active/Completed).
  - Sort by Newest, Oldest, Due Date, or Priority.

- 🌙 **Dark / Light Mode Theme Toggle**
  - Persistent theme switching with `localStorage` fallback to system preference (`prefers-color-scheme`).

- ⚡ **Auto-Connecting Database System**
  - Supports MongoDB Atlas, local MongoDB, or automatic in-memory MongoDB fallback.

---

## 🛠️ Technology Stack

### Backend
- **Node.js** & **Express.js**: RESTful API Web Server.
- **MongoDB** & **Mongoose**: Database Object Data Modeling (ODM).
- **JSON Web Tokens (jsonwebtoken)**: Secure token authentication.
- **Bcrypt.js**: Password encryption and hashing.
- **Cors** & **Dotenv**: Middleware and environment variable configuration.

### Frontend
- **React.js (v18)**: Component-based UI framework.
- **React Icons**: Modern icon library.
- **React Toastify**: Elegant toast notifications.
- **Bootstrap 5 & Custom CSS Variables**: Sleek responsive design system.

---

## 🔌 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/tasks` | Private | Fetch all tasks for the logged-in user |
| `POST` | `/api/tasks` | Private | Create a new task for the logged-in user |
| `PUT` | `/api/tasks/:id` | Private | Update a task (status, title, priority, due date) |
| `DELETE` | `/api/tasks/:id` | Private | Delete a user-owned task |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/syed-ahmedabbas/Syntecxhub-Project-Task_Management_App.git
   cd Syntecxhub-Project-Task_Management_App
   ```

2. **Setup Backend**:
   ```bash
   cd backend
   npm install
   ```

3. **Setup Backend Environment Variables (`backend/.env`)**:
   ```env
   PORT=8080
   DB_URL=mongodb://127.0.0.1:27017/task-manager
   JWT_SECRET=jwt_secret_key_12345
   ```

4. **Setup Frontend**:
   ```bash
   cd ../frontend
   npm install
   ```

---

## 🏃 Running the Application

1. **Start Backend API Server**:
   ```bash
   cd backend
   npm start
   ```
   *Runs on `http://localhost:8080`*

2. **Start Frontend React App**:
   ```bash
   cd frontend
   npm start
   ```
   *Runs on `http://localhost:3000`*

---

## 👨‍💻 Author

- **Syed Ahmed Abbas** - [GitHub Profile](https://github.com/syed-ahmedabbas)
