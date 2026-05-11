# MERN JWT Authentication System

A complete JWT authentication system built with React frontend and Node.js/Express/MongoDB backend.

## 🚀 Features

- ✅ User registration and login
- ✅ JWT token-based authentication
- ✅ Protected dashboard routes
- ✅ localStorage token management
- ✅ Session persistence across browser refreshes
- ✅ Form validation and error handling
- ✅ Loading states and user feedback
- ✅ Responsive UI design
- ✅ CORS configuration
- ✅ Password hashing with bcrypt
- ✅ Input validation and sanitization

## 🛠 Tech Stack

### Frontend

- **React 18** with Vite
- **React Router DOM** for routing
- **Fetch API** for HTTP requests
- **localStorage** for token storage
- **CSS** for styling

### Backend

- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **bcryptjs** for password hashing
- **jsonwebtoken** for JWT tokens
- **dotenv** for environment variables
- **cors** for cross-origin requests

## 📁 Project Structure

```
mern-auth-system/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx          # Navigation component
│   │   ├── pages/
│   │   │   ├── Register.jsx        # Registration page
│   │   │   ├── Login.jsx           # Login page
│   │   │   └── Dashboard.jsx       # Protected dashboard
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # App entry point
│   │   └── index.css               # Global styles
│   ├── vite.config.js              # Vite configuration
│   └── package.json                # Frontend dependencies
├── server/                          # Node.js backend
│   ├── config/
│   │   └── database.js             # MongoDB connection
│   ├── controllers/
│   │   ├── userController.js       # User registration logic
│   │   └── authController.js       # Authentication logic
│   ├── models/
│   │   └── User.js                 # User mongoose model
│   ├── routes/
│   │   ├── userRoutes.js           # User routes
│   │   └── authRoutes.js           # Auth routes
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT verification middleware
│   ├── .env                        # Environment variables
│   ├── server.js                   # Express server
│   └── package.json                # Backend dependencies
└── README.md                       # Project documentation
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**

   ```bash
   cd server
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Environment Configuration:**
   - Copy `.env` file and update values:

   ```bash
   cp .env .env.local
   ```

   - Update the following variables:

   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mern_auth
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:3000
   ```

4. **Start MongoDB:**
   - Make sure MongoDB is running locally or update `MONGODB_URI` for cloud instance

5. **Start backend server:**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**

   ```bash
   cd ../client
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

## 🌐 API Endpoints

### Authentication Routes

#### Register User

```http
POST /api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**

```json
{
  "success": true,
  "message": "User registered successfully"
}
```

**Response (Error):**

```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

#### Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2023-09-01T10:00:00.000Z"
  }
}
```

**Response (Error):**

```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

#### Health Check

```http
GET /api/health
```

**Response:**

```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2023-09-01T10:00:00.000Z"
}
```

## 🔐 Authentication Flow

1. **User Registration:**
   - Client sends POST to `/api/users/register`
   - Server validates input, hashes password with bcrypt
   - User saved to MongoDB
   - Success response sent

2. **User Login:**
   - Client sends POST to `/api/auth/login`
   - Server finds user, compares password hash
   - JWT token generated with userId payload
   - Token and user data returned to client

3. **Token Storage:**
   - JWT token stored in localStorage as `token`
   - User data stored in localStorage as `user` (JSON string)

4. **Protected Routes:**
   - Client includes `Authorization: Bearer <token>` header
   - Server middleware verifies JWT token
   - Decoded userId available in `req.user`

5. **Session Persistence:**
   - On page refresh, check localStorage for token
   - If valid token exists, keep user logged in
   - If token expired/invalid, redirect to login

## 💾 localStorage Data Structure

After successful login:

```javascript
// JWT Token
localStorage.getItem("token");
// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

// User Data
localStorage.getItem("user");
// "{"id":"64f1a2b3c4d5e6f7g8h9i0j1","name":"John Doe","email":"john@example.com","createdAt":"2023-09-01T10:00:00.000Z"}"
```

## 🚀 Deployment

### Backend Deployment

1. Set `NODE_ENV=production` in environment
2. Update `MONGODB_URI` to production database
3. Set strong `JWT_SECRET`
4. Deploy to services like Heroku, Railway, or Vercel

### Frontend Deployment

1. Build production bundle: `npm run build`
2. Update `vite.config.js` proxy for production API URL
3. Deploy to services like Vercel, Netlify, or GitHub Pages

## 🧪 Testing the Application

1. **Start both servers** (backend on 5000, frontend on 3000)
2. **Register a new user** at `http://localhost:3000/register`
3. **Login** with credentials at `http://localhost:3000/login`
4. **Access dashboard** at `http://localhost:3000/dashboard`
5. **Test persistence** by refreshing the page
6. **Logout** and verify redirect to login

## 📝 Available Scripts

### Backend Scripts

```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
```

### Frontend Scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

## 🔒 Security Features

- **Password Hashing:** bcrypt with salt rounds
- **JWT Tokens:** Secure token-based authentication
- **Input Validation:** Server-side validation
- **CORS Protection:** Configured for specific origins
- **Error Handling:** Comprehensive error responses
- **Environment Variables:** Sensitive data protection

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For questions or issues, please open an issue on GitHub.

---

## Git Commands for Project Submission

```bash
# Initialize git repository
git init

# Add all files
git add .

# Initial commit
git commit -m "feat: Implement complete JWT authentication system

- User registration and login with JWT tokens
- Protected dashboard with authentication middleware
- React frontend with routing and form validation
- Node.js/Express backend with MongoDB
- Password hashing with bcrypt
- localStorage token management
- Session persistence and logout functionality
- Responsive UI with loading states and error handling"

# Create main branch (if needed)
git branch -M main

# Add remote repository
git remote add origin <your-repo-url>

# Push to repository
git push -u origin main
```

## PR Title Example

```
feat: Implement complete JWT authentication system
```

## PR Description Example

```
## Overview
This PR implements a complete JWT authentication system for the MERN stack application.

## Features Implemented
- ✅ User registration with input validation
- ✅ User login with JWT token generation
- ✅ Protected dashboard routes with middleware
- ✅ localStorage token storage and management
- ✅ Session persistence across browser refreshes
- ✅ Logout functionality with token cleanup
- ✅ Form validation and error handling
- ✅ Loading states and user feedback
- ✅ Responsive UI design

## Technical Details
- **Backend:** Node.js/Express with MongoDB, bcrypt for password hashing, JWT for authentication
- **Frontend:** React with Vite, React Router, Fetch API, localStorage
- **Security:** Password hashing, JWT tokens, input validation, CORS configuration

## API Endpoints
- POST /api/users/register - User registration
- POST /api/auth/login - User authentication
- GET /api/health - Server health check

## Testing
- Register new user
- Login with credentials
- Access protected dashboard
- Test session persistence
- Logout and verify cleanup

## Files Changed
- Backend: 8 files (models, controllers, routes, middleware, server)
- Frontend: 6 files (components, pages, config)
- Config: package.json, environment setup
```

## Video Explanation Script

**Introduction (0:00-0:30)**  
"Hello everyone! In this video, I'll demonstrate the complete JWT authentication system I built using the MERN stack. This project includes user registration, login, protected routes, and session management."

**Project Overview (0:30-1:00)**  
"The application consists of a React frontend and a Node.js/Express backend with MongoDB. Users can register, login, access a protected dashboard, and logout. The system uses JWT tokens for authentication and localStorage for session persistence."

**Backend Architecture (1:00-2:30)**  
"Let's start with the backend. I used Express.js with MongoDB and Mongoose. The User model has name, email, and password fields with proper validation. Passwords are hashed using bcrypt before storage.

The registration endpoint validates inputs, checks for existing users, hashes passwords, and saves to database. The login endpoint verifies credentials and returns a JWT token containing the user ID.

I implemented authentication middleware that verifies JWT tokens from the Authorization header. This protects the dashboard routes."

**Frontend Implementation (2:30-4:00)**  
"On the frontend, I built React components with Vite. The Register page has a form with validation that sends POST requests to the backend. The Login page stores the JWT token and user data in localStorage upon successful authentication.

The Dashboard component checks for valid tokens on mount and displays user information. The Navbar shows different links based on authentication status and includes a logout button that clears localStorage."

**Authentication Flow (4:00-5:00)**  
"The authentication flow works like this: Users register with name, email, and password. The backend validates and stores the user. During login, credentials are verified, and a JWT token is generated. The frontend stores this token and redirects to the dashboard.

Protected routes check for valid tokens. If the token is missing or invalid, users are redirected to login. Sessions persist across browser refreshes thanks to localStorage."

**Security Features (5:00-5:30)**  
"Security includes password hashing with bcrypt, JWT token verification, input validation, CORS configuration, and proper error handling without exposing sensitive information."

**Demo (5:30-7:00)**  
"Now let me show the application in action. I'll start both servers, register a new user, login, access the dashboard, test session persistence by refreshing, and logout."

**Conclusion (7:00-7:30)**  
"This JWT authentication system provides secure user management with modern best practices. The code is production-ready with comprehensive error handling and follows MERN stack conventions. Thank you for watching!"
