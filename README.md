📝 Todo List Application

A full-stack Todo List application built using **HTML, CSS, Bootstrap, JavaScript, Node.js, Express.js, and MySQL**. This project demonstrates complete CRUD (Create, Read, Update, Delete) operations by connecting a frontend interface with a backend REST API and a MySQL database.

---

 🚀 Features

- ➕ Add new tasks
- 📋 View all tasks stored in the database
- ✏️ Edit existing tasks
- 🗑️ Delete tasks
- 💾 Persistent data storage using MySQL
- 🌐 RESTful API communication using Fetch API
- ⚡ Dynamic rendering without page navigation

---

 🛠️ Tech Stack

# Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript (ES6)

# Backend
- Node.js
- Express.js
- CORS

# Database
- MySQL

---

## 📂 Project Structure

```
project-1
│
├── backend
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│
├── frontend
│   └── todolist.html
│
└── README.md
```

---

## 📚 Concepts Implemented

- REST APIs
- CRUD Operations
- Express Routing
- Middleware
- Fetch API
- Async/Await
- JSON Data Exchange
- MySQL Database Connectivity
- SQL Queries
- Client-Server Architecture

---

## 🗄️ Database Setup

Create a MySQL database and execute the following SQL commands:

```sql
CREATE DATABASE todolist;

USE todolist;

CREATE TABLE items(
    id INT AUTO_INCREMENT PRIMARY KEY,
    itemname VARCHAR(100),
    completed BOOLEAN DEFAULT FALSE
);
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/project-1.git
```

### 2. Navigate to the backend

```bash
cd backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MySQL

Open `server.js` and update the following credentials:

```javascript
const db = mysql.createConnection({
    host: "localhost",
    user: "YOUR_USERNAME",
    password: "YOUR_PASSWORD",
    database: "todolist"
});
```

### 5. Start the backend server

```bash
nodemon server.js
```

or

```bash
node server.js
```

### 6. Run the frontend

Open

```
frontend/todolist.html
```

using Live Server in VS Code or open it directly in your browser.

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/` | Retrieve all tasks |
| POST | `/add-items` | Add a new task |
| PUT | `/edit-items` | Update an existing task |
| DELETE | `/delete-items` | Delete a task |


---

## 🎯 Learning Outcomes

This project helped in understanding:

- Frontend and Backend Integration
- REST API Development
- Database Operations using MySQL
- Express.js Middleware
- Asynchronous JavaScript (Async/Await)
- Client-Server Communication
- CRUD Application Development



If you found this project helpful, consider giving it a ⭐ on GitHub.
