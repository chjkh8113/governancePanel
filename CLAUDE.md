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

### Production Deployment
- `docker-compose -f docker-compose.prod.yml up -d` - Start production services
- `./scripts/deploy-prod.sh` - Automated production deployment script

## 🚨 CRITICAL: Self-Hosted Runner Testing Requirement

**MANDATORY TESTING PROTOCOL**: Before making ANY changes to CI/CD workflows, Docker configurations, or deployment scripts, you MUST test them using the self-hosted GitHub runner to simulate production environment conditions.

### Self-Hosted Runner Testing Rules:
1. **CI/CD Changes**: Any modifications to `.github/workflows/` files MUST be tested on the self-hosted runner first
2. **Docker Changes**: Any changes to `Dockerfile`, `Dockerfile.dev`, `docker-compose.yml`, or `docker-compose.prod.yml` MUST be validated on the runner
3. **Deployment Scripts**: Any changes to `scripts/deploy-prod.sh` or deployment configurations MUST be tested
4. **Package Dependencies**: Major package updates or new dependencies MUST be tested for compatibility

### Testing Process:
1. Create a test branch for CI/Docker changes
2. Push to trigger self-hosted runner workflow
3. Verify successful build and deployment simulation
4. Only after successful runner tests, merge to main branch
5. Document any runner-specific issues or fixes needed

### Self-Hosted Runner Environment:
- **OS**: Ubuntu Server
- **Docker**: Production-like configuration
- **Network**: Similar to production environment constraints
- **Hardware**: Representative of production resources

This ensures production deployments will succeed and prevents environment-specific failures.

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
3. **Test timeouts**: Tests may hang in CI due to different environment behavior
4. **Common fixes**:
   - Replace `any` with `Record<string, unknown>` or appropriate types
   - Prefix unused parameters with underscore (e.g., `_options`)
   - Run `npm run lint` locally to catch issues before pushing
   - Add timeouts to CI workflow steps: `timeout-minutes: 10`
   - Add test timeouts in vite.config.ts: `testTimeout: 30000`
   - Add specific timeouts to waitFor calls: `waitFor(..., { timeout: 5000 })`

**Lessons learned**: 
- What may appear as "environment-specific" CI failures are often strict linting/type checking rules that aren't immediately obvious locally.
- Tests that work locally may hang in CI due to async operations or component rendering issues. Always add appropriate timeouts.
- Missing data-testid attributes can cause test failures. Ensure all components have proper test identifiers.

## Lessons Learned from Issue #65 Implementation

### 1. Missing Routes and Components
**Issue**: `/main-menu/services` page was not loading despite being referenced in navigation.
**Root Cause**: Route was defined in sidebar navigation but missing from App.tsx routing configuration.
**Solution**: Always verify that new routes are:
- Created as components in `src/pages/`
- Imported in App.tsx
- Added to the Routes configuration
**Prevention**: When adding navigation items, immediately create the corresponding route and component.

### 2. TypeScript Type Mismatches
**Issue**: Multiple TypeScript errors with undefined property access and type mismatches.
**Common Problems**:
- Properties marked as optional in interfaces but accessed without null checks
- Test data not matching interface definitions (e.g., CustomerValueMetric vs CustomerMetrics)
- Mixed string/number types in sorting logic
**Solutions**:
- Always use optional chaining (`?.`) for optional properties
- Use nullish coalescing (`??`) to provide fallback values
- Type assertions when TypeScript can't infer the correct type
- Keep test data synchronized with interface changes

### 3. React Import Optimization
**Issue**: Unused React imports causing ESLint errors.
**Pattern**: Modern React (17+) doesn't require explicit React import for JSX.
**Solution**: Remove `import React from 'react'` unless using React.FC, React.Fragment, etc.
**Check**: Use grep to find components still using React directly before removing imports.

### 4. Test Async Handling
**Issue**: Tests failing due to not waiting for async data loading.
**Solution**: Always wait for data to appear in DOM before testing functionality:
```typescript
await waitFor(() => {
  expect(screen.getByText('Expected Data')).toBeInTheDocument()
})
```
**Best Practice**: Separate data loading waits from functionality tests for clarity.

### 5. ESLint Strictness in CI
**Issue**: CI pipeline failing on warnings that don't fail locally.
**Key Points**:
- CI uses `--max-warnings 0` - ANY warning fails the build
- Unused parameters must be prefixed with underscore
- No `any` types allowed, even in tests
**Prevention**: Always run `npm run lint` locally before committing.

### 6. Component Composition Pattern
**Success**: Breaking down the Top Customers Dashboard into 8 focused components made it:
- Easier to test each piece independently
- More maintainable and reusable
- Better for performance (can optimize individual components)
**Pattern**: Large dashboards should be composed of smaller, focused components.

### 7. i18n Implementation
**Pattern**: All user-facing strings should use translation keys.
**Structure**: Organize translations by feature/component for maintainability.
**Testing**: Mock i18n in tests to return keys as values for predictable assertions.

## Merge Conflict Resolution Patterns

### 1. Route Conflicts
**Issue**: Multiple PRs may add routes to the same path.
**Example**: Both PR #62 (Services Dashboard) and PR #65 (Top Customers) initially tried to use `/main-menu/services`.
**Solution**: 
- Analyze which component should handle the route based on feature requirements
- Create unique paths when both features are needed
- In this case: ServicesDashboard kept `/main-menu/services`, TopCustomersDashboard uses `/main-menu/top-customers`

### 2. Translation File Conflicts
**Pattern**: Common when multiple features add translations simultaneously.
**Resolution Strategy**:
- Always merge both sets of translations
- Maintain proper JSON structure and nesting
- Keep translations organized by feature (e.g., topCustomers, services, sales)
- Validate JSON syntax after merge

### 3. Component Version Conflicts
**Issue**: Same component implemented differently in different branches.
**Example**: SalesDashboard had simple version in one branch, full-featured in another.
**Resolution**: 
- Generally keep the more advanced/complete version
- Ensure all imports and dependencies are available
- Test that the chosen version works with both feature sets

## Production Deployment Lessons Learned

### Ubuntu Server Docker Issues (Resolved)
**Issues Encountered**: Production server deployment failures with Docker Compose
**Root Causes**:
- Docker Compose version field obsolescence warnings
- npm ci command syntax errors (`--only=production=false`)
- Node.js 18 incompatibility with newer packages requiring Node 20+
- Network connectivity issues during npm install (ECONNRESET errors)

**Solutions Applied**:
- Removed obsolete `version` field from all docker-compose files  
- Fixed npm syntax: `--only=production=false` → `--include=dev`
- Upgraded Node.js from 18-alpine to 20-alpine in all Dockerfiles
- Added npm retry configuration for network resilience:
  ```bash
  npm config set fetch-retry-mintimeout 20000
  npm config set fetch-retry-maxtimeout 120000  
  npm config set fetch-retries 3
  ```
- Added `--no-audit --no-fund` flags for faster installs

**Prevention**: Always test Docker changes on self-hosted runner before production deployment.

### Self-Hosted Runner Integration
**Requirement**: All CI/CD and Docker changes MUST be tested on the self-hosted GitHub runner first.
**Rationale**: The runner environment closely matches production Ubuntu server conditions.
**Process**: Create test branch → Push to trigger runner → Verify success → Merge to main.