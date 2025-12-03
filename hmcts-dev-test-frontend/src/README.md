# Task Management Frontend

A React-based frontend application for managing tasks, built with TypeScript, Tailwind CSS, and modern React patterns.

## Project Structure

```
src/
├── components/          # React components (UI only)
│   ├── Modal.tsx
│   ├── TaskDetails.tsx
│   ├── TaskForm.tsx
│   └── ValidationErrors.tsx
├── constants/          # Application constants
│   └── taskConstants.ts
├── hooks/              # Custom React hooks (business logic)
│   └── useTaskForm.ts
├── services/           # API service layer
│   └── api.ts
├── types/              # TypeScript type definitions
│   ├── modal.ts
│   └── task.ts
└── utils/              # Utility functions
    ├── taskUtils.ts
    └── validation.ts
```

## Architecture

The application follows a clean architecture pattern with clear separation of concerns:

- **Components**: Pure UI components focused on rendering
- **Hooks**: Business logic and state management
- **Services**: API communication layer
- **Utils**: Reusable utility functions
- **Types**: TypeScript type definitions
- **Constants**: Application-wide constants

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## Test Coverage

- ✅ Utility functions (validation, taskUtils)
- ✅ Components (Modal, TaskDetails, ValidationErrors, TaskForm)
- ✅ Custom hooks (useTaskForm)
- ✅ API services

## Development

```bash
# Start development server
npm start

# Build for production
npm run build
```

