# FurniHub - E-Commerce Auth Application

A full-stack, luxury e-commerce authentication portal for **FurniHub** built with **Spring Boot (Java 21)** REST backend and a **React (Vite)** frontend featuring a warm cream design system, split-screen brand showcase, and Google Sign Up integration.

---

## 🚀 Key Features

- **Google Sign Up & Sign In**: One-click Google authentication with interactive OAuth simulation modal on both registration and login pages.
- **Split-Screen Brand Showcase**: Thoughtfully styled left-side showcase highlighting FurniHub's artisanal furniture craftsmanship, 100-night trial, and white-glove delivery.
- **Warm Cream Design System**: Clean luxury aesthetics with warm cream background (`#f8f5f0`), espresso typography, teak accents, and subtle glassmorphic elements.
- **Full User Authentication**: Register with Full Name, Email, Mobile Number (10 digits), and strong Password.
- **JWT & Session Security**: Secure stateless token authentication with Spring Security and session tracking.
- **OTP Password Recovery**: Forgot password flow with 2-Factor OTP verification and password update capability.
- **Privilege Member Lounge**: Interactive member dashboard with profile details, order history mockups, security management, and member perks.

---

## 📸 Application Screenshots

### 🔑 Sign In Screen
![Sign In Screen](docs/screenshots/login.png)

### 📝 User Registration Screen
![User Registration Screen](docs/screenshots/register.png)

### 📊 Authenticated Member Lounge
![User Dashboard Screen](docs/screenshots/dashboard.png)

---

## 📁 Project Structure

```
Register-Login-project/
├── backend/            # Spring Boot REST API
│   ├── src/
│   │   └── main/java/com/ecommerce/auth/
│   └── pom.xml
├── frontend/           # React + Vite E-Commerce Portal
│   ├── public/images/  # Luxury furniture showcase assets
│   ├── src/
│   │   ├── components/ # Navbar, Footer, ProtectedRoute
│   │   ├── pages/      # Login, Register, ForgotPassword, Dashboard
│   │   └── index.css   # Cream design system & layout styles
│   └── vite.config.js
├── docs/screenshots/   # Updated application UI screenshots
└── README.md
```

---

## 🛠️ Prerequisites

- **Java JDK 17+** (JDK 21 recommended)
- **Apache Maven 3.8+**
- **Node.js 18+ & npm**

---

## 💻 Running Locally

### 1. Start Backend Server (Spring Boot)

```powershell
cd backend
$env:JAVA_HOME="C:\Program Files\Java\jdk-21.0.11"
mvn spring-boot:run
```
*Runs API server at `http://localhost:8080` with H2 In-Memory Database.*

### 2. Start Frontend Server (React + Vite)

```powershell
cd frontend
npm install
cmd /c npm run dev
```
*Runs frontend application at `http://localhost:5173` with proxy set to `http://localhost:8080`.*

---

Developed by **Codestrikers**
