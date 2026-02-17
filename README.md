#  ZephyraTech Login System

A full-stack login system with Express.js backend and React.js frontend using JWT authentication.

## Quick Start

### Backend
```bash
cd backend
npm install
npm start
```
Backend runs on: `http://localhost:8000`

### Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on: `http://localhost:3000`

## 🔑 Test Credentials
- **Email:** user@example.com | **Password:** password123
- **Email:** admin@example.com | **Password:** admin123

##  Features
- JWT Token Authentication
- Secure Password Hashing (bcryptjs)
- Form Validation & Error Handling
- Protected Routes & Dashboard
- Responsive Design
- REST APIs with proper security

##  Tech Stack

**Backend:** Express.js, JWT, bcryptjs, CORS

**Frontend:** React 18, React Router, Context API, CSS3

## 📁 Project Structure
```
ZephyraTech/
├── backend/
│   ├── middleware/auth.js
│   ├── routes/auth.js
│   ├── server.js
│   ├── users.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── pages/Login.js, Dashboard.js
│   │   ├── context/AuthContext.js
│   │   ├── components/ProtectedRoute.js
│   │   └── utils/validation.js
│   └── package.json
└── README.md
```

## 🔐 How It Works

1. User enters email and password on login page
2. Frontend sends credentials to backend
3. Backend verifies password and creates JWT token
4. Token is stored in browser localStorage
5. Protected pages require valid token to access
6. Token expires after 24 hours

## 📦 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile (protected) |
| POST | `/api/auth/verify` | Verify token (protected) |
| POST | `/api/auth/logout` | Logout user |

## ⚙️ Environment Variables

**Backend (.env)**
```
PORT=8000
JWT_SECRET=mySecureKey123!@#$%^&*()_+{}[]|:;"<>?,./
NODE_ENV=development
```

## All Requirements Completed

- [x] Express.js backend with JWT authentication
- [x] React.js responsive frontend
- [x] Form validation and error handling
- [x] Protected routes and dashboard
- [x] Secure password hashing
- [x] Well-structured code
- [x] Git repository ready



