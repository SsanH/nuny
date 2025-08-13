# Gmail Replica - Complete Full-Stack Application

A complete Gmail replica built with Node.js backend and React frontend, featuring real-time email functionality, user authentication, and modern web technologies.

## 🏗️ Architecture Overview

This project consists of two main components:

1. **Backend Server** (`/server`) - Node.js with Express, multi-threaded architecture
2. **Frontend Web App** (`/web`) - React with TypeScript, responsive Gmail-like UI

## 🚀 Features

### Backend Features (Exercise 3)
- **Multi-threaded Server**: Uses Node.js cluster module for handling multiple clients
- **RESTful API**: Complete REST API following HTTP standards
- **User Management**: Registration, authentication, and user profiles
- **Email System**: Send, receive, search, and manage emails
- **Labels/Categories**: Create and manage email labels
- **Blacklist Integration**: URL blacklisting with Exercise 2 server integration
- **In-Memory Storage**: Fast in-memory data storage (resets on restart)

### Frontend Features (Exercise 4)
- **Gmail-like Interface**: Modern, responsive UI inspired by Gmail
- **User Authentication**: Login and registration with form validation
- **Real-time Email**: Send, receive, and manage emails in real-time
- **Search Functionality**: Full-text search across email content
- **Dark/Light Theme**: Toggle between dark and light modes
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Protected Routes**: JWT-based authentication and route protection

## 📁 Project Structure

```
gmail/
├── server/                 # Backend Node.js Application
│   ├── server.js          # Main server file with clustering
│   ├── package.json       # Backend dependencies
│   ├── models/            # Data models (User, Mail, Label)
│   ├── controllers/       # Business logic controllers
│   ├── services/          # Service layer (DataService, BlacklistService)
│   ├── routes/            # API routes
│   └── Dockerfile         # Backend Docker configuration
├── web/                   # Frontend React Application
│   ├── public/            # Static files
│   ├── src/               # React source code
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts (Auth, Theme)
│   │   ├── App.tsx        # Main App component
│   │   └── index.tsx      # App entry point
│   ├── package.json       # Frontend dependencies
│   ├── Dockerfile         # Frontend Docker configuration
│   └── nginx.conf         # Nginx configuration for production
├── docker-compose.yml     # Docker Compose configuration
└── README.md              # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Docker and Docker Compose (for containerized setup)

### Option 1: Docker Compose (Recommended)

1. **Clone and navigate to the project:**
   ```bash
   git clone <repository-url>
   cd gmail
   ```

2. **Build and start all services:**
   ```bash
   docker-compose up --build
   ```

3. **Access the application:**
   - Frontend: http://localhost
   - Backend API: http://localhost:3000
   - Health check: http://localhost:3000/health

### Option 2: Manual Setup

#### Backend Setup
```bash
cd server
npm install
npm start
```

#### Frontend Setup
```bash
cd web
npm install
npm start
```

The backend will run on port 3000, and the frontend will run on port 3001.

## 🎯 Usage Guide

### 1. Registration & Login

1. **Access the application** at http://localhost
2. **Create an account:**
   - Click "Create account"
   - Fill in all required fields (username, email, name, password)
   - Optionally upload a profile picture
   - Password must be at least 8 characters with uppercase, lowercase, and numbers
3. **Login:**
   - Use your username and password
   - You'll be redirected to the inbox

### 2. Email Management

#### Sending Emails
1. Click the "Compose" button
2. Enter recipient email (must be a registered user)
3. Add subject and message body
4. Optionally add labels
5. Click "Send"

#### Managing Emails
- **View emails**: Click on any email in the inbox
- **Star emails**: Click the star icon
- **Delete emails**: Click the trash icon
- **Mark as read/unread**: Emails are automatically marked as read when opened
- **Search emails**: Use the search bar to find emails by content

#### Email Views
- **Inbox**: All received emails
- **Sent**: All sent emails
- **Starred**: All starred emails

### 3. Search Functionality
- Use the search bar in the header
- Search works across email subjects and body content
- Results are highlighted with the search term

### 4. Theme Toggle
- Click the theme toggle button in the header
- Switch between light and dark modes
- Preference is saved in browser storage

## 🔧 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/users
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePass123",
  "email": "john@example.com",
  "name": "John Doe",
  "profilePicture": "data:image/jpeg;base64,..."
}
```

#### Login
```http
POST /api/tokens
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePass123"
}
```

### Email Endpoints

#### Get Emails (Inbox)
```http
GET /api/mails
user-id: <user-id>
```

#### Send Email
```http
POST /api/mails
Content-Type: application/json
user-id: <user-id>

{
  "toUserId": "<recipient-user-id>",
  "subject": "Email Subject",
  "body": "Email content here",
  "labels": ["work", "important"]
}
```

#### Search Emails
```http
GET /api/mails/search/<query>
user-id: <user-id>
```

### Label Endpoints

#### Get Labels
```http
GET /api/labels
user-id: <user-id>
```

#### Create Label
```http
POST /api/labels
Content-Type: application/json
user-id: <user-id>

{
  "name": "Work",
  "color": "#ff0000"
}
```

## 🎨 UI/UX Features

### Design Elements
- **Gmail-inspired Interface**: Clean, modern design following Gmail's visual patterns
- **Responsive Layout**: Works seamlessly on all device sizes
- **Bootstrap Integration**: Professional styling with Bootstrap components
- **Bootstrap Icons**: Consistent iconography throughout the application

### User Experience
- **Form Validation**: Real-time validation with visual feedback
- **Loading States**: Spinners and loading indicators for better UX
- **Error Handling**: Clear error messages and user guidance
- **Accessibility**: Proper ARIA labels and keyboard navigation support

### Theme Support
- **Light Theme**: Clean, bright interface for daytime use
- **Dark Theme**: Eye-friendly dark interface for low-light environments
- **Persistent Preference**: Theme choice is saved across sessions

## 🔒 Security Considerations

> **⚠️ Important**: This is an educational project and does NOT implement production-level security:

- Passwords are stored in plain text
- No proper JWT token implementation
- No input sanitization for production use
- No rate limiting
- No HTTPS enforcement
- No XSS/CSRF protection

## 🐳 Docker Configuration

### Services
- **server**: Backend Node.js application (port 3000)
- **web**: Frontend React application with Nginx (port 80)

### Features
- **Multi-stage builds**: Optimized production images
- **Health checks**: Container health monitoring
- **Network isolation**: Services communicate through Docker network
- **Auto-restart**: Containers restart automatically on failure

## 🧪 Development

### Backend Development
```bash
cd server
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd web
npm start    # React development server with hot reload
```

### Building for Production
```bash
# Backend
cd server
npm run build

# Frontend
cd web
npm run build
```

## 🔍 Testing

### Manual Testing Scenarios

1. **User Registration & Login**
   - Register with valid/invalid data
   - Login with correct/incorrect credentials
   - Form validation testing

2. **Email Functionality**
   - Send emails between users
   - View sent/received emails
   - Star/unstar emails
   - Delete emails
   - Search functionality

3. **UI/UX Testing**
   - Theme switching
   - Responsive design on different screen sizes
   - Form validation feedback
   - Loading states and error handling

### API Testing
Use tools like Postman or curl to test API endpoints:

```bash
# Register a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"Test1234","email":"test@example.com","name":"Test User"}'

# Login
curl -X POST http://localhost:3000/api/tokens \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"Test1234"}'

# Get emails (replace <user-id> with actual ID)
curl -X GET http://localhost:3000/api/mails \
  -H "user-id: <user-id>"
```

## 📝 Exercise Requirements Compliance

### Exercise 3 (Backend) ✅
- ✅ Multi-threaded server with Node.js clustering
- ✅ MVC architecture with proper separation
- ✅ RESTful API with correct HTTP status codes
- ✅ User registration and authentication
- ✅ Email CRUD operations
- ✅ Label management system
- ✅ Blacklist integration (Exercise 2 server)
- ✅ Search functionality
- ✅ In-memory data storage
- ✅ Proper error handling

### Exercise 4 (Frontend) ✅
- ✅ React application with TypeScript
- ✅ Gmail-inspired UI design
- ✅ Login and registration screens with validation
- ✅ Main inbox interface with full functionality
- ✅ Email composition and viewing
- ✅ Search functionality with results display
- ✅ Dark/Light theme toggle
- ✅ Protected routes with authentication
- ✅ Real-time data integration with backend
- ✅ Bootstrap styling and responsive design
- ✅ Form validation with visual feedback
- ✅ Router implementation for SPA experience

## 🚀 Deployment

### Production Deployment with Docker
```bash
# Build and start in production mode
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Environment Variables
- `NODE_ENV`: Set to "production" for production deployment
- `PORT`: Backend server port (default: 3000)

## 🤝 Contributing

This is an educational project. If you find issues or want to suggest improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for educational purposes as part of a web development course.

## 🎓 Learning Outcomes

This project demonstrates:
- **Full-stack development** with Node.js and React
- **RESTful API design** and implementation
- **Modern React patterns** (Hooks, Context, Router)
- **Responsive web design** with Bootstrap
- **Docker containerization** and orchestration
- **Multi-threaded server architecture**
- **Authentication and authorization**
- **Real-time web application development**

---

**Note**: This Gmail replica is built for educational purposes and includes all the functionality specified in the course exercises. It demonstrates modern web development practices while maintaining the exact requirements of the assignments.