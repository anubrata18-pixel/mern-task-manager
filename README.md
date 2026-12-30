# MERN Task Manager

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

## Features

- Create new tasks.
- View all tasks.
- Mark tasks as completed.
- Filter tasks by All, Active, and Completed.
- Delete tasks.
- Store tasks in MongoDB.
- Preserve tasks after browser refresh and backend restart.

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## Project Structure

```text
mern-task-manager/
├── client/
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB

### 1. Clone the repository

```bash
git clone https://github.com/anubrata18-pixel/mern-task-manager.git
cd mern-task-manager
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Start the backend

```bash
npm start
```

Backend URL: `http://localhost:5000`

### 4. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 5. Start the frontend

```bash
npm start
```

Frontend URL: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Database

The application uses MongoDB with Mongoose.

Default local database connection:

`mongodb://127.0.0.1:27017/mern-task-manager`

Make sure MongoDB is running before starting the backend.

## Future Improvements

- User authentication
- Better input validation
- Automated testing
- Task deadlines and priorities
- Improved responsive design

## Author

Anubrata

GitHub: https://github.com/anubrata18-pixel