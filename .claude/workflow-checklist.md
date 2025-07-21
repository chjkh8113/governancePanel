# Development Workflow Checklist

This checklist should be followed before every commit to prevent common GitHub Actions failures.

## Automated Pre-Commit Steps

Run `scripts/validate-code.sh` to automatically check:

1. **TypeScript Quality**
   - ✅ No `any` type usage
   - ✅ No redundant type annotations
   - ✅ ESLint passes
   - ✅ TypeScript compilation succeeds

2. **Test Quality** 
   - ✅ **All tests pass with `npm test -- --run`** (CRITICAL STEP)
   - ✅ No duplicate text conflicts
   - ✅ i18n/context mocking properly configured

3. **Code Patterns**
   - ✅ Switch case blocks properly scoped
   - ✅ React imports present when needed

## Manual Review Steps

### Before Writing Components:
- [ ] Search for similar component names/titles in codebase
- [ ] Define TypeScript interfaces before implementation
- [ ] Plan external dependency mocking strategy
- [ ] Consider error/loading/empty states

### Before Writing Tests:
- [ ] Check if text content appears in multiple components
- [ ] Use `getAllByText()` for potentially duplicate text
- [ ] Use `getByRole()` or data-testid for unique identification
- [ ] Mock external libraries (recharts, d3, etc.)
- [ ] Add necessary polyfills (ResizeObserver)

### Before Committing:
- [ ] **CRITICAL: Check for untracked files with `git status`** 
- [ ] **CRITICAL: Add missing component files if any are imported but untracked**
- [ ] Run validation script: `scripts/validate-code.sh`
- [ ] **CRITICAL: Run `npm test -- --run` and verify all tests pass**
- [ ] Run `npm run build` and verify build succeeds
- [ ] Check GitHub Actions requirements pass locally
- [ ] Verify no TypeScript compilation errors
- [ ] Confirm all tests pass without warnings
- [ ] Check all context hooks have matching providers or are mocked

## Common Error Prevention Commands

```bash
# Check for any type usage
grep -r ": any" src/ --include="*.ts" --include="*.tsx"

# Find redundant type annotations
grep -rE ": (number|string|boolean) = " src/ --include="*.ts" --include="*.tsx"

# Check for duplicate text content
grep -r "Revenue Analytics\|Key Performance\|Business Dashboard" src/

# Verify React imports in test files
grep -L "import.*React" src/test/*.tsx

# Check switch statement case blocks  
grep -A 3 -B 1 "case.*:" src/ --include="*.ts" --include="*.tsx"

# CRITICAL: Run tests before committing
cd frontend && npm test -- --run

# Check context hook dependencies
grep -r "useDirection\|useLanguage" src/components/ src/pages/
grep -r "DirectionContext\|LanguageContext" src/contexts/

# Verify build works
cd frontend && npm run build
```

## GitHub Actions Failure Recovery

If GitHub Actions fails:

1. **Check logs** for specific error messages
2. **Identify error pattern** from our known list
3. **Apply targeted fix** based on error type
4. **Update documentation** if new pattern discovered
5. **Test locally** before pushing again

## Success Criteria

Before marking a task complete, ensure:
- ✅ Local validation passes
- ✅ GitHub Actions passes 
- ✅ No new error patterns introduced
- ✅ Documentation updated if needed

Remember: Prevention is better than fixing. Always run checks before committing!

## Most Recent Error Pattern: Missing Files in Git Repository

**Root Cause**: Component files were imported in code but not committed to git repository.

**Error in CI**: `Error: Failed to load url ../components/TaskLocationsMap. Does the file exist?`

**Local vs CI**: Tests passed locally because files existed in working directory, but failed in CI because files weren't in git.

**Prevention**: 
1. ALWAYS run `git status` before committing
2. Check for untracked files that contain imports  
3. Add missing files: `git add frontend/src/components/*.tsx`
4. Test after adding: `npm test -- --run`

**This specific error pattern is the #1 cause of CI failures and is 100% preventable.**