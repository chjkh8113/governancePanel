# Pre-Commit Checklist

## Automated Checks (Run `scripts/validate-code.sh`)

- [ ] No `any` type usage in TypeScript files
- [ ] No redundant type annotations on primitives 
- [ ] ESLint passes with 0 warnings and 0 errors
- [ ] TypeScript compilation successful
- [ ] **All tests pass with `npm test -- --run`** (CRITICAL: Must be run before every commit)
- [ ] Build succeeds with `npm run build`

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
- [ ] **i18n/internationalization properly mocked in test setup** (ensures consistent language)
- [ ] Context providers (Language, Direction, etc.) properly mocked for testing
- [ ] Component hook dependencies updated when refactoring contexts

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

# Verify tests pass (CRITICAL)
cd frontend && npm test -- --run

# Check for context hook usage without providers
grep -r "useDirection\|useLanguage" src/components/ src/pages/
grep -r "DirectionProvider\|LanguageProvider" src/
```

## CRITICAL: Test Failure Prevention

**ALWAYS run `npm test -- --run` before committing!** 

Common test failure causes:
- Context providers not properly mocked in tests
- Components using old hooks after context refactoring
- i18n showing different language in tests vs expectations
- Missing component dependencies in untracked files

Run `scripts/validate-code.sh` before every commit to catch issues early!