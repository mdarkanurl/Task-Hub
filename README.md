# Express TypeScript API

A production-ready Node.js backend application built with Express and TypeScript, featuring a clean modular architecture for managing users and tasks.

## Features

- **RESTful API** for managing users and tasks
- **TypeScript** with strict typing throughout
- **Modular Architecture** with clear separation of concerns
- **Input Validation** with comprehensive error handling
- **Consistent API Response Format** across all endpoints
- **Environment-based Configuration** for dev/prod environments
- **In-memory Data Store** with repository pattern (easily replaceable with real database)

## Project Structure

```
src/
├── config/           # Environment configuration
├── controllers/      # HTTP request handlers
├── data/            # Data access layer (repositories)
├── middleware/      # Express middleware (validation, error handling)
├── routes/          # API route definitions
├── services/        # Business logic layer
├── types/           # TypeScript type definitions
├── app.ts           # Express app configuration
└── index.ts         # Application entry point
```

## Architecture Decisions

### 1. Layered Architecture
The application follows a strict layered architecture to maintain separation of concerns:

- **Controllers**: Handle HTTP requests/responses only
- **Services**: Contain business logic and validation
- **Repositories**: Handle data access operations
- **Types**: Define interfaces and data structures

This design ensures each layer has a single responsibility and can be tested independently.

### 2. Repository Pattern
Implemented using an abstract base repository that provides common CRUD operations. This pattern:
- Abstracts data access details
- Makes it easy to swap in-memory storage for a real database
- Provides consistent data access methods across entities
- Supports pagination and filtering

### 3. Centralized Error Handling
All errors flow through a centralized error handler that:
- Converts errors to consistent API responses
- Logs detailed error information in development
- Prevents error details from leaking in production
- Handles different error types appropriately

### 4. Input Validation Middleware
Reusable validation middleware that:
- Validates request bodies against defined rules
- Provides clear error messages for validation failures
- Supports various validation types (email, string length, patterns)
- Can be easily extended for additional validation rules

### 5. Configuration Management
Environment-based configuration that:
- Separates environment-specific settings
- Provides type-safe configuration access
- Supports different environments (dev, test, prod)
- Uses environment variables for sensitive data

## API Endpoints

### Users
- `POST /api/v1/users` - Create user
- `GET /api/v1/users` - Get all users (with pagination)
- `GET /api/v1/users/:id` - Get user by ID
- `PUT /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

### Tasks
- `POST /api/v1/tasks` - Create task
- `GET /api/v1/tasks` - Get all tasks (with pagination)
- `GET /api/v1/tasks/completed` - Get tasks by completion status
- `GET /api/v1/tasks/:id` - Get task by ID
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

### Health Check
- `GET /health` - Application health status

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your preferred configuration.

3. **Build the application**
   ```bash
   npm run build
   ```

4. **Start the application**
   ```bash
   # Development mode with hot reload
   npm run dev
   
   # Production mode
   npm start
   ```

### Development

- **Development server**: `npm run dev` - Runs with ts-node-dev for hot reloading
- **Build**: `npm run build` - Compiles TypeScript to JavaScript
- **Clean**: `npm run clean` - Removes the dist directory
- **Lint**: `npm run lint` - Runs ESLint for code quality

## API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 10
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": ["Email is required", "Name must be at least 1 character"]
  }
}
```

## Data Models

### User
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Task
```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## Error Handling

The application uses a custom `AppError` class for structured error handling:

```typescript
throw new AppError(
  'User not found',
  404,
  ErrorCode.NOT_FOUND
);
```

Error codes are defined in the `ErrorCode` enum for consistency.

## Scaling to a Real Database

The repository pattern makes it easy to swap the in-memory storage for a real database:

1. **Create a new repository implementation** (e.g., `PostgresUserRepository`)
2. **Implement the same interface** as the base repository
3. **Update the dependency injection** in `src/data/index.ts`
4. **Add database connection configuration** to the config

Example:
```typescript
// src/data/repositories/postgres.user.repository.ts
export class PostgresUserRepository extends BaseRepository<User> {
  async findById(id: string): Promise<User | undefined> {
    // PostgreSQL implementation
  }
  // ... other methods
}
```

## Testing

The project structure supports comprehensive testing:

- **Unit tests**: Test individual functions and classes
- **Integration tests**: Test API endpoints
- **Repository tests**: Test data access layer

Run tests with:
```bash
npm test
```

## Security Considerations

- **Helmet**: Sets security-related HTTP headers
- **CORS**: Configured for cross-origin requests
- **Input Validation**: All user input is validated
- **Error Sanitization**: Error details are hidden in production

## Performance Considerations

- **Pagination**: Large datasets are paginated
- **JSON Limits**: Request body size is limited
- **Memory Management**: In-memory storage is efficient for demo purposes
- **Async Operations**: All I/O operations are non-blocking

## Contributing

1. Follow the existing code style and patterns
2. Add TypeScript types for all new code
3. Write tests for new functionality
4. Update documentation as needed

## License

MIT License
