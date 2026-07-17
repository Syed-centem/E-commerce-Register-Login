# FurniHub - E-Commerce Auth Application

A full-stack authentication system for an E-Commerce application built with **Spring Boot** (Java) on the backend and **React + Vite** on the frontend.

## 🚀 Features

- **User Registration & Login**: Full authentication with email/mobile number and password.
- **JWT Authentication**: Secure stateless token-based authentication.
- **Password Management**: Change password and Forgot Password (with OTP generation).
- **Session Tracking**: Track active user sessions.
- **Modern Responsive UI**: Built with React, Lucide icons, and modern CSS styling.

## 📸 Application Screenshots

### 🔑 Sign In Screen
![Sign In Screen](docs/screenshots/login.png)

### 📝 User Registration Screen
![User Registration Screen](docs/screenshots/register.png)

### 📊 Authenticated Dashboard Screen
![User Dashboard Screen](docs/screenshots/dashboard.png)

## 📁 Project Structure

```
Register-Login-project/
├── backend/            # Spring Boot REST API
│   ├── src/
│   └── pom.xml
├── frontend/           # React + Vite Frontend App
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🛠️ Prerequisites

- **Java JDK 17+**
- **Apache Maven**
- **Node.js 18+ & npm**

## 💻 Running Locally

### 1. Start Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```
*Runs at `http://localhost:8080` with H2 In-Memory Database.*

### 2. Start Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```
*Runs at `http://localhost:5173` with proxy set to `http://localhost:8080`.*

---

Developed by **Codestrikers**
