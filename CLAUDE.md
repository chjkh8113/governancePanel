# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack application with a Go backend (using Gin framework), React frontend (with Vite, TypeScript, and Tailwind CSS), and PostgreSQL database. The project follows clean architecture principles with clear separation between frontend, backend, shared types, and infrastructure.

## Development Commands

### Frontend (React + Vite + TypeScript)
- `cd frontend && npm run dev` - Start development server on http://localhost:3000
- `cd frontend && npm run build` - Build for production (runs TypeScript compilation + Vite build)
- `cd frontend && npm run lint` - Lint TypeScript/React code with ESLint
- `cd frontend && npm test` - Run tests with Vitest
- `cd frontend && npm run test:coverage` - Run tests with coverage report

### Backend (Go + Gin)
- `cd backend && go run main.go` - Start development server on http://localhost:8080
- `cd backend && go build` - Build the application
- `cd backend && go test ./...` - Run all tests
- `cd backend && go mod tidy` - Clean up Go modules

### Full Stack Development
- `docker-compose up -d` - Start all services (PostgreSQL, backend, frontend) in containers
- `docker-compose down` - Stop all services
- `docker-compose logs [service]` - View logs for specific service

## Architecture & Key Patterns

### Backend (Go Clean Architecture)
- **Domain Layer**: `internal/domain/` - Business entities (e.g., `user.go`)
- **Repository Layer**: `internal/repository/` - Data access with GORM
- **Service Layer**: `internal/service/` - Business logic
- **Handler Layer**: `internal/handler/` - HTTP handlers using Gin
- **Configuration**: `internal/config/` - Environment and database configuration

### Frontend (React + TypeScript)
- **Components**: `src/components/` - Reusable React components
- **Pages**: `src/pages/` - Route-level components
- **Services**: `src/services/` - API calls using Axios
- **Types**: `src/types/` - TypeScript type definitions
- **Hooks**: `src/hooks/` - Custom React hooks

### Shared Resources
- **API Specification**: `shared/openapi.yaml` - Complete OpenAPI 3.0 spec for the API
- **Types**: `shared/types.ts` - Shared TypeScript types between frontend and backend

### Infrastructure
- **Docker**: Each service has its own Dockerfile
- **Kubernetes**: Deployment configs in `infrastructure/` directory
- **Database**: PostgreSQL with migrations in `backend/migrations/`

## Database & Environment

- Local development uses PostgreSQL via docker-compose
- Database URL format: `postgres://user:password@postgres:5432/appdb?sslmode=disable`
- Backend loads environment variables from `.env` file (optional)
- Frontend uses `VITE_API_URL` environment variable for API endpoint

## API Structure

All API endpoints are prefixed with `/api`:
- `GET /api/health` - Health check
- `GET /api/users` - List all users
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

CORS is configured to allow all origins in development.

## Testing

- Frontend uses Vitest with React Testing Library and jsdom
- Test setup file: `src/test/setup.ts`
- Backend uses Go's built-in testing framework
- Integration tests should use the docker-compose setup for database testing

### Important: Always Run Tests Before Pushing
- **Frontend tests**: `cd frontend && npm test -- --run`
- **Backend tests**: `cd backend && go test ./...`
- **Lint check**: `cd frontend && npm run lint`
- When implementing i18n, ensure test mocks are updated in `src/test/setup.ts`

### GitHub Actions Troubleshooting
**Important**: If GitHub Actions fails but tests pass locally, check for:
1. **ESLint warnings**: The CI uses `--max-warnings 0`, so ANY warning will fail the build
2. **TypeScript strict types**: Avoid using `any` type, even in test files
3. **Common fixes**:
   - Replace `any` with `Record<string, unknown>` or appropriate types
   - Prefix unused parameters with underscore (e.g., `_options`)
   - Run `npm run lint` locally to catch issues before pushing

**Lesson learned**: What may appear as "environment-specific" CI failures are often strict linting/type checking rules that aren't immediately obvious locally.