# Task Management System

A full-stack task management system for caseworkers, built with Node.js backend and React frontend.

## Project Structure

```
hmcts-task/
├── hmcts-dev-test-backend/     # Node.js/Express backend API
│   ├── src/
│   │   ├── config/            # Database, Redis, and logger configuration
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # Business logic layer
│   │   ├── repositories/      # Data access layer
│   │   ├── models/            # Domain models
│   │   ├── routes/            # API route definitions
│   │   ├── middleware/        # Validation and error handling
│   │   ├── errors/            # Custom error classes
│   │   ├── scripts/           # Database setup scripts
│   │   └── __tests__/         # Unit tests
│   └── migrations/            # Database migrations
│
├── hmcts-dev-test-frontend/   # React frontend application
│   ├── src/
│   │   ├── components/        # React components (TaskForm, Modal, etc.)
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # API service layer
│   │   ├── utils/             # Utility functions
│   │   ├── types/             # TypeScript type definitions
│   │   ├── constants/         # Application constants
│   │   └── __tests__/         # Unit tests
│   └── public/                # Static assets
│
├── ARCHITECTURE.md            # Software architecture documentation
├── SETUP_GUIDE.md             # Detailed setup instructions
└── CODE_REVIEW.md             # Code review documentation
```

## Features

- ✅ Create tasks with title, description (optional), status, and due date
- ✅ PostgreSQL database for persistent storage
- ✅ Redis caching for improved performance
- ✅ Input validation and error handling (client-side and server-side)
- ✅ API documentation with Swagger
- ✅ Comprehensive unit tests (backend and frontend)
- ✅ React frontend with success confirmation modal
- ✅ Layered architecture with clean separation of concerns
- ✅ Repository pattern for data access
- ✅ Custom error handling middleware
- ✅ Structured logging with Winston
- ✅ TypeScript for type safety
- ✅ Custom React hooks for form management
- ✅ Tailwind CSS for styling

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- Redis (v6 or higher)
- npm or yarn

## Quick Start

### 1. Backend Setup

```bash
cd hmcts-dev-test-backend
npm install

# Create .env file (copy from .env.example if available)
# Create .env file with your database and Redis credentials
# See Environment Variables section below for required variables

# Create PostgreSQL database
createdb task_management

# Start Redis
redis-server

# Run database initialization (if needed)
npm run setup:db

# Run backend
npm run dev
```

The backend will start on http://localhost:4000
API documentation: http://localhost:4000/api-docs

### 2. Frontend Setup

```bash
cd hmcts-dev-test-frontend
npm install

# Run frontend
npm start
```

The frontend will start on http://localhost:3000

## API Endpoints

### POST /api/tasks

Create a new task.

**Request:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation",
  "status": "pending",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Write comprehensive documentation",
    "status": "pending",
    "dueDate": "2024-12-31T23:59:59Z",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

**Status Values:**
- `pending`
- `in-progress`
- `completed`
- `cancelled`

## Testing

### Backend Tests
```bash
cd hmcts-dev-test-backend
npm test
npm run test:coverage
```

### Frontend Tests
```bash
cd hmcts-dev-test-frontend
npm test
```

## Environment Variables

### Backend (.env)
```env
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_management
DB_USER=postgres
DB_PASSWORD=your_postgres_password
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
```

**Note:** Update `DB_PASSWORD` with your actual PostgreSQL password.

## Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL (with pg library)
- **Cache:** Redis
- **Testing:** Jest + Supertest
- **Documentation:** Swagger/OpenAPI
- **Logging:** Winston
- **Validation:** express-validator
- **Error Handling:** Custom error middleware

### Frontend
- **Framework:** React 18
- **Language:** TypeScript
- **HTTP Client:** Axios
- **Styling:** Tailwind CSS
- **Testing:** Jest + React Testing Library
- **Build Tool:** Create React App

## Development

### Backend Development
```bash
cd hmcts-dev-test-backend
npm run dev  # Starts with hot reload (ts-node-dev)
```

### Frontend Development
```bash
cd hmcts-dev-test-frontend
npm start  # Starts React development server
```

## Production Build

### Backend
```bash
cd hmcts-dev-test-backend
npm run build  # Compiles TypeScript to JavaScript
npm start      # Runs the compiled code from dist/
```

### Frontend
```bash
cd hmcts-dev-test-frontend
npm run build  # Creates optimized production build in build/
# Serve the build/ folder with a static server (nginx, Apache, etc.)
```

