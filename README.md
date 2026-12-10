# Todo App – Full Stack Project

A full-stack Todo application built using React and Spring Boot. It helps users manage daily tasks, track completed activities, and monitor productivity through a GitHub-style activity calendar.

## Features

- Add new tasks
- View all tasks
- Mark tasks as completed or incomplete
- Delete tasks
- Track completed tasks
- GitHub-style activity calendar
- Daily task completion tracking
- Total tasks and completed tasks statistics
- Current activity streak

## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven

### Database
- MySQL

## Project Structure

```text
todo-project/
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── todobackend/
    ├── src/
    └── pom.xml
```

## Run the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/Muskantiwari-100/todo-backend.git
```

### 2. Start the Backend

```powershell
cd todobackend
```

Configure your MySQL database and credentials in the backend application configuration.

Run:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

### 3. Start the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos` | Get all tasks |
| POST | `/todos` | Add a new task |
| PUT | `/todos/{id}` | Update a task |
| DELETE | `/todos/{id}` | Delete a task |

## Activity Tracking

The application tracks the completion date of tasks using `completedAt`. This information is used to display activity on the GitHub-style calendar.

## Author

GitHub: https://github.com/Muskantiwari-100