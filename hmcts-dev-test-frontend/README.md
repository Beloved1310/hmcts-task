# Task Management Frontend

A React frontend application for creating and managing tasks for caseworkers.

## Features

- Create tasks with title, description (optional), status, and due date
- Form validation (client-side and server-side)
- Success confirmation message with task details
- Modern UI using GOV.UK Design System components

## Prerequisites

- Node.js (v18 or higher)
- Backend API running on port 4000

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm start
```

The application will open at http://localhost:3000

### Production Build
```bash
npm run build
```

## Usage

1. Fill in the task form:
   - **Title** (required): Task title (max 255 characters)
   - **Description** (optional): Task description (max 1000 characters)
   - **Status** (required): Select from pending, in-progress, completed, or cancelled
   - **Due Date** (required): Select a future date and time

2. Click "Create Task" to submit the form

3. On successful creation, a confirmation message will appear with the created task details

## Testing

Run tests:
```bash
npm test
```

## Project Structure

```
src/
  ├── components/      # React components
  │   └── TaskForm.tsx # Main task creation form
  ├── App.tsx          # Main app component
  ├── index.tsx        # App entry point
  └── index.css        # Global styles
```

