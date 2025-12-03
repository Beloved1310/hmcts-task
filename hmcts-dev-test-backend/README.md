# Task Management Backend API

A Node.js backend API for managing tasks for caseworkers, built with Express, PostgreSQL, and Redis.

## Features

- Create tasks with title, description (optional), status, and due date
- PostgreSQL database for persistent storage
- Redis caching for improved performance
- Input validation and error handling
- API documentation with Swagger
- Unit tests with Jest

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- Redis (v6 or higher)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database and Redis configuration.

3. Create the PostgreSQL database:
```bash
createdb task_management
```

4. Start Redis:
```bash
redis-server
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

The server will start on port 4000 (or the port specified in your `.env` file).

## API Documentation

Once the server is running, visit:
- Swagger UI: http://localhost:4000/api-docs

## API Endpoints

### POST /api/tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation",
  "status": "pending",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

**Response (201):**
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

Run unit tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## Project Structure

```
src/
  ├── config/          # Database and Redis configuration
  ├── controllers/     # Request handlers
  ├── middleware/      # Validation middleware
  ├── models/          # Data models
  ├── routes/          # API routes
  ├── services/        # Business logic
  ├── __tests__/       # Unit tests
  ├── app.ts           # Express app setup
  └── server.ts        # Server entry point
```

