# Common Error Patterns and Prevention

This document captures common patterns that have caused GitHub Actions failures and how to prevent them.

## Pattern 1: Missing Files in Git Repository

### Error Signature
```
Error: Failed to load url ../components/ComponentName (resolved id: ../components/ComponentName) in /path/to/file.tsx. Does the file exist?
```

### Root Cause
Components are imported in code but the actual component files are not committed to the git repository. This causes tests to pass locally but fail in CI where only committed files are available.

### Prevention Rules
1. **ALWAYS run `git status` before committing** - Check for untracked files
2. **ALWAYS run `git add .` to stage all relevant files** - Don't leave files untracked
3. **CRITICAL: Verify imports exist** - Before pushing, ensure all imported files are committed

### Detection Commands
```bash
# Check for untracked files that are imported
git status --porcelain | grep '^??' | grep -E '\.(tsx?|jsx?)$'

# Find import statements referencing potentially missing files
grep -r "import.*from.*\.\./.*" src/ --include="*.ts" --include="*.tsx" | grep -v node_modules

# Verify all imports resolve (run this in CI environment)
npm test -- --run
```

### Quick Fix Workflow
1. Identify missing files: `git status`
2. Add missing files: `git add <files>`
3. Test locally: `npm test -- --run`
4. Commit: `git commit -m "Add missing component files"`
5. Push: `git push`

## Pattern 2: Context Hook Provider Mismatch

### Error Signature
```
Error: useDirection must be used within a DirectionProvider
```

### Root Cause
Components use hooks (like `useDirection`) but the corresponding context provider is not available or has been renamed/refactored without updating all usage sites.

### Prevention Rules
1. **Global search when refactoring contexts** - Use `grep -r "useOldHook" src/` to find all usage
2. **Update test mocks when changing contexts** - Ensure test setup mocks new hook patterns
3. **Systematic hook migration** - Update components one by one, don't leave partially migrated code

### Detection Commands
```bash
# Find all context hook usage
grep -r "useDirection\|useLanguage" src/components/ src/pages/

# Verify corresponding providers exist
grep -r "DirectionProvider\|LanguageProvider" src/
```

## Pattern 3: i18n Language Mismatch in Tests

### Error Signature
```
Expected: "B2B SaaS Management"
Received: "مدیریت B2B SaaS"
```

### Root Cause
Production app defaults to Persian language but tests expect English text without proper mocking of i18n configuration.

### Prevention Rules
1. **Comprehensive i18n mocking** - Mock all i18n related modules in test setup
2. **Consistent test language** - Force English in test environment
3. **Language-agnostic test selectors** - Use `data-testid` instead of text content

### Detection Commands
```bash
# Check for missing i18n mocks in tests
grep -r "vi.mock.*i18n\|vi.mock.*Language" src/test/

# Verify no production config leaking into tests
grep -r "lng.*fa\|Persian" src/test/
```

## Pattern 4: Untracked Dependencies

### Error Signature
Tests pass locally but fail in CI with various import or module resolution errors.

### Root Cause
New dependencies, configuration files, or components exist locally but are not committed to git.

### Prevention Rules
1. **MANDATORY: Run `git status` before every commit**
2. **MANDATORY: Run tests in clean environment** - Use `npm test -- --run`
3. **Verify clean repository state** - Ensure no untracked files that could affect builds

### Detection Commands
```bash
# Check for untracked files
git status --porcelain

# Verify no dependency files are missing
npm ci && npm test -- --run

# Check for config files that might not be committed  
git status | grep -E '\.(json|js|ts|config)$'
```

## General Prevention Workflow

### Before Every Commit (MANDATORY)
1. ✅ `git status` - Check untracked files
2. ✅ `npm test -- --run` - Ensure tests pass
3. ✅ `npm run lint` - Verify linting passes
4. ✅ `npm run build` - Verify build succeeds
5. ✅ `git add .` - Stage all relevant files
6. ✅ `git commit` - Commit changes
7. ✅ `git push` - Push to remote

### After CI Failure
1. 📋 Check GitHub Actions logs for error pattern
2. 🔍 Identify pattern from this document
3. 🛠️ Apply specific fix for the pattern
4. ✅ Test locally with same commands as CI
5. 📤 Push fix and verify CI passes

## Monitoring Commands

Run these periodically to catch issues early:

```bash
# Comprehensive pre-commit check
scripts/validate-code.sh || echo "Create this script with full validation"

# Manual validation commands
cd frontend
npm test -- --run
npm run lint  
npm run build
git status
```

## Success Criteria

- ✅ All tests pass in both local and CI environments
- ✅ No untracked files containing imports/dependencies  
- ✅ Context providers match hook usage patterns
- ✅ i18n properly mocked for consistent test results
- ✅ Build succeeds without errors or warnings

---

*This document should be updated whenever new error patterns are discovered.*