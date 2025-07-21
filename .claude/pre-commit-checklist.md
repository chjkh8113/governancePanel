# Pre-Commit Checklist

## Automated Checks (Run `scripts/validate-code.sh`)

- [ ] No `any` type usage in TypeScript files
- [ ] No redundant type annotations on primitives 
- [ ] ESLint passes with 0 warnings and 0 errors
- [ ] TypeScript compilation successful
- [ ] All tests pass

## Manual Review Checklist

### Code Quality
- [ ] Switch statements with lexical declarations use proper block scoping `{ }`
- [ ] React imports present when using React types
- [ ] Proper error handling and loading states implemented
- [ ] Components have TypeScript interfaces defined

### Testing
- [ ] Tests use specific selectors (avoid `getByText` for common text)
- [ ] Check for duplicate text content across components before writing tests
- [ ] Use `getAllByText()` and verify count when multiple elements expected
- [ ] External dependencies (charts, etc.) properly mocked
- [ ] Test coverage maintained or improved
- [ ] No test warnings about act() or React state updates

### Documentation
- [ ] New components documented with JSDoc comments
- [ ] README updated if adding new features
- [ ] Type definitions exported for reusable components

## GitHub Actions Integration

The following checks must pass in CI:
1. **validate-docker-compose**: Docker configuration validation
2. **test-frontend**: Linting, testing, and build verification  
3. **test-backend**: Go tests and compilation
4. **build-and-push**: Docker image building (production only)

## Quick Fix Reference

### Common TypeScript Errors
```bash
# Find and fix 'any' usage
grep -r ": any" src/

# Find redundant type annotations  
grep -rE ": (number|string|boolean) = " src/

# Check switch statement case blocks
grep -A 5 -B 1 "case.*:" src/
```

### Common Test Errors
```bash
# Find multiple element conflicts
grep -r "getByText.*['\"].*['\"]" src/test/

# Check for duplicate text across components
grep -r "Revenue Analytics\|Key Performance\|Business Dashboard" src/components/ src/pages/

# Check for missing React imports
grep -L "import.*React" src/test/*.tsx
```

Run `scripts/validate-code.sh` before every commit to catch issues early!