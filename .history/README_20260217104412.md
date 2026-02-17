# 🔐 ZephyraTech Login System

A modern, full-stack authentication system with Express.js backend and React.js frontend using JWT-based security.

## 📋 Features

- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **Express.js Backend** - RESTful API with proper error handling
- ✅ **React.js Frontend** - Modern UI with form validation
- ✅ **Protected Routes** - Route protection on frontend
- ✅ **Form Validation** - Email and password validation
- ✅ **Responsive Design** - Works on all devices
- ✅ **Error Handling** - Comprehensive error messages
- ✅ **User Profile** - Authenticated user information

## 🏗️ Project Structure

```
ZephyraTech/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   └── auth.js
│   ├── users.js
│   ├── server.js
│   ├── .env
│   ├── .gitignore
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   ├── utils/
│   │   │   └── validation.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── .gitignore
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

**API Endpoints:**
- `POST /api/auth/login` - Login with email and password
- `GET /api/auth/profile` - Get authenticated user profile (requires token)
- `POST /api/auth/logout` - Logout endpoint
- `POST /api/auth/verify` - Verify token validity

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🔑 Test Credentials

### User Account
- **Email:** user@example.com
- **Password:** password123

### Admin Account
- **Email:** admin@example.com
- **Password:** admin123

## 🔐 Authentication Flow

1. **Login Page** - User enters email and password
2. **Form Validation** - Client-side validation of inputs
3. **API Request** - POST request to `/api/auth/login`
4. **Backend Verification** - Password checked against hashed value
5. **JWT Generation** - Server generates JWT token
6. **Token Storage** - Token stored in localStorage
7. **Dashboard Access** - User redirected to protected dashboard
8. **Protected Routes** - Subsequent requests include JWT in Authorization header

## 🛡️ Security Features

- **Password Hashing** - Passwords hashed with bcryptjs
- **JWT Tokens** - Secure token-based authentication
- **Token Expiration** - Tokens expire after 24 hours
- **CORS Protection** - Configure allowed origins
- **Protected Routes** - Frontend route protection
- **Input Validation** - Email and password validation
- **Error Messages** - Generic error messages prevent information leakage

## 📁 API Request/Response Examples

### Login Request
```javascript
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Login Response (Success)
```json
{
  "status": "success",
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

### Login Response (Error)
```json
{
  "error": "Invalid email or password",
  "status": "error"
}
```

## 🎨 Tech Stack

**Backend:**
- Express.js - Web framework
- jsonwebtoken - JWT generation and verification
- bcryptjs - Password hashing
- cors - Cross-origin resource sharing
- dotenv - Environment variables

**Frontend:**
- React 18 - UI library
- React Router v6 - Routing
- Context API - State management
- CSS3 - Styling

## ⚙️ Environment Variables

### Backend (.env)
```
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
NODE_ENV=development
```

## 📝 Available Scripts

### Backend
```bash
npm start      # Start the server
npm run dev    # Start with file watching
```

### Frontend
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```

## 🐛 Troubleshooting

### CORS Error
- Ensure both servers are running
- Check that frontend URL matches CORS origin in backend

### Login Failing
- Verify backend is running on port 5000
- Check network tab in browser DevTools
- Use provided test credentials

### Token Not Persisting
- Check browser localStorage
- Verify token is being saved on login
- Check console for errors

## 📦 Production Deployment

1. **Backend:**
   - Use environment variables for sensitive data
   - Enable HTTPS
   - Set secure CORS origins
   - Use a real database instead of JSON
   - Implement rate limiting

2. **Frontend:**
   - Run `npm run build`
   - Deploy to hosting service (Netlify, Vercel, etc.)
   - Configure API endpoints for production

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [JWT Handbook](https://auth0.com/resources/ebooks/jwt-handbook)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

## 📄 License

This project is open source and available for educational purposes.

## ✅ Submission Checklist

- [x] Backend with Express.js
- [x] JWT Authentication implemented
- [x] Frontend with React.js
- [x] Responsive Login UI
- [x] Form validation and error handling
- [x] Protected routes
- [x] User profile display
- [x] Logout functionality
- [x] Well-structured code
- [x] Git repository ready

---

**Created for ZephyraTech Solutions (Pvt) Ltd**
