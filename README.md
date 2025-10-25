# 🚀 NestJS Backend Application for Task Management with RBAC

## Project Overview

This is a **RESTful API** built on the **NestJS** framework (Node.js/TypeScript), designed for comprehensive task management.

The core features include a complete **JWT-based authentication** system and **Role-Based Access Control (RBAC)** with explicit **role inheritance logic** (e.g., `ADMIN` inherits the permissions of `MANAGER` and `USER`).

---

## ✨ Key Features

- **Full Authentication Cycle:** User registration, login, and token-based access.
- **Secure Passwords:** Password hashing using **`bcrypt`** with Salting.
- **Authorization:** Route protection enforced via **JWT (JSON Web Tokens)**.
- **Task Management (CRUD):** Functionality for creating, reading, updating, and deleting tasks.
- **RBAC with Inheritance:** Custom Guards and decorators enforce access control based on a defined hierarchy of roles (`USER` \< `MANAGER` \< `ADMIN`).
- **Data Validation:** Strict validation of incoming data using DTOs and **`class-validator`**.
- **Database:** Utilizes **TypeORM** for robust database interaction (SQLite for development).

---

## 🛠️ Technologies

| Category           | Technology                            |
| :----------------- | :------------------------------------ |
| **Framework**      | NestJS (TypeScript, Node.js)          |
| **ORM**            | TypeORM                               |
| **Database**       | SQLite (Dev), PostgreSQL/MySQL (Prod) |
| **Authentication** | Passport.js (Local Strategy)          |
| **Authorization**  | Passport.js (JWT Strategy)            |
| **Hashing**        | bcryptjs                              |
| **Configuration**  | @nestjs/config                        |

---

## ⚙️ Setup and Running Locally

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation Steps

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/vladislav2590/vvazhenin-d440a823-5d17-4414-b957-7298dea866c2.git
    cd vvazhenin-d440a823-5d17-4414-b957-7298dea866c2
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Configure Environment Variables:**
    Create a **`.env`** file in the project root and populate it with the necessary values.

### Example `.env`

```env
# General Settings
PORT=3000

# JWT Settings
# Must be long and complex
JWT_SECRET="YOUR_SUPER_SECURE_AND_LONG_SECRET_KEY"
# Token expiration time (e.g., 15m, 1h, 7d)
JWT_EXPIRATION_TIME=15m

# Database Settings (for SQLite, this is usually enough)
# DB_TYPE=sqlite
# DB_NAME=db.sqlite
```

### Running the Application

| Command             | Description                                                        |
| :------------------ | :----------------------------------------------------------------- |
| `npm run start:dev` | Starts the application in development mode with **hot-reloading**. |
| `npm run build`     | Compiles the TypeScript project to the `dist` folder.              |
| `npm run start`     | Runs the compiled application from the `dist` folder (Production). |

---

## 🔑 Authentication and Roles

### JWT Payload

Upon successful login, the generated token contains the minimal information required for identification and authorization:

```json
{
  "sub": 1, // User ID (Standard subject field)
  "username": "user_login",
  "role": "admin" // User's base role
}
```

### Role Hierarchy (RBAC Inheritance)

The custom Guards enforce access based on the following role hierarchy:

| Role     | Inherited Permissions       |
| :------- | :-------------------------- |
| `VIEWER` | `VIEWER`                    |
| `EDITOR` | `EDITOR`, `VIEWER`          |
| `ADMIN`  | `ADMIN`, `EDITOR`, `VIEWER` |

---

## 🗺️ Core API Endpoints

All endpoints are accessible via the base URL (e.g., `http://localhost:3000`).

### Authentication (`/auth`)

| Method | Endpoint      | Description                    | Protection |
| :----- | :------------ | :----------------------------- | :--------- |
| `POST` | `/auth/login` | Logs in a user. Returns a JWT. | None       |

you can use the following POST body to get access token
`{"username": "darkset", "password": "qwerty"}`

### Tasks (`/tasks`)

Protected routes require the JWT to be passed in the header: `Authorization: Bearer <token>`.

| Method   | Endpoint     | Description                     | Protection | Required Roles |
| :------- | :----------- | :------------------------------ | :--------- | :------------- |
| `GET`    | `/tasks`     | Retrieves all the tasks.        | JWT        | `VIEWER`       |
| `POST`   | `/tasks`     | Creates a new task.             | JWT        | `EDITOR`       |
| `PUT`    | `/tasks/:id` | Updates an existing task by ID. | JWT        | `EDITOR`       |
| `DELETE` | `/tasks/:id` | Deletes a task by ID.           | JWT        | `ADMIN`        |
