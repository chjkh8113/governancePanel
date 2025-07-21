# i18n Testing Lessons Learned

## Issue Summary

During implementation of Persian language support (Issue #17), tests failed after initially passing builds and linting. The root cause was that tests expected English text but the application now defaulted to Persian language.

## Root Cause Analysis

### Primary Issues
1. **Default Language Change**: Persian was set as primary language in production, but tests still expected English text
2. **Context Hook Mismatch**: Components were refactored to use `useLanguage` instead of `useDirection`, but `MainLayout.tsx` was missed
3. **Insufficient Test Mocking**: i18n configuration wasn't properly mocked for consistent test environment

### Specific Failures
```
Error: useDirection must be used within a DirectionProvider
Expected: "B2B SaaS Management" 
Received: "مدیریت B2B SaaS"
```

## Solutions Implemented

### 1. Context Hook Updates
**Problem**: `MainLayout.tsx` still used old `useDirection` hook  
**Solution**: Updated to use `useLanguage` hook consistently across all components

```typescript
// Before (failed)
import { useDirection } from '../hooks/useDirection'
const { isRTL } = useDirection()

// After (working)
import { useLanguage } from '../hooks/useLanguage'  
const { isRTL } = useLanguage()
```

### 2. Comprehensive Test Mocking
**Problem**: i18n configuration loaded Persian as default in tests  
**Solution**: Mock all i18n dependencies in test setup

```typescript
// Added to src/test/setup.ts
vi.mock('../config/i18n.config', () => ({ /* mock config */ }))
vi.mock('react-i18next', () => ({ /* mock translations */ }))
vi.mock('../hooks/useLanguage', () => ({ /* mock English defaults */ }))
```

### 3. Test Language Isolation
**Problem**: Tests affected by production language configuration  
**Solution**: Force English translations in test environment with complete translation mapping

## Prevention Strategy

### 1. **CRITICAL: Always Run Tests Before Committing**
```bash
cd frontend && npm test -- --run
```
This must be run manually as part of every commit workflow.

### 2. **Context Refactoring Checklist**
When updating contexts/hooks:
- [ ] Grep for all usages of old hook: `grep -r "useDirection" src/`
- [ ] Update all components to new hook
- [ ] Verify test mocking covers new context
- [ ] Run tests to ensure no provider errors

### 3. **i18n Testing Guidelines**
When adding internationalization:
- [ ] Mock i18n configuration in test setup
- [ ] Mock translation hooks to return predictable English
- [ ] Mock language context providers
- [ ] Create consistent translation mapping for tests
- [ ] Test with both production and test configurations

### 4. **Multi-Language Development Workflow**
```bash
# Before committing i18n changes:
cd frontend && npm test -- --run          # Test in English environment
cd frontend && npm run dev                # Manual test in Persian environment  
# Switch language via UI and verify functionality
cd frontend && npm run build             # Verify build works
```

## Commands for Future Prevention

### Quick Context Hook Check
```bash
# Find all context hook usage
grep -r "useDirection\|useLanguage" src/components/ src/pages/

# Verify corresponding providers exist
grep -r "DirectionProvider\|LanguageProvider" src/
```

### Test Environment Validation
```bash
# Ensure tests pass consistently
cd frontend && npm test -- --run

# Check for test mocking completeness
grep -r "vi.mock.*i18n\|vi.mock.*Language" src/test/

# Verify no production config leaking into tests
grep -r "lng.*fa\|Persian" src/test/
```

## Key Takeaways

1. **Testing is Critical**: Build and linting success doesn't guarantee working code
2. **Context Refactoring Risks**: Updating contexts requires checking ALL component usage
3. **i18n Complexity**: Multi-language apps need isolated test environments
4. **Manual Testing Required**: `npm test -- --run` must be part of every commit workflow
5. **Documentation Importance**: Prevention checklists save time vs. debugging failures

## Updated Workflow

### Every Commit Must Include:
1. ✅ `npm run lint` (ESLint passes)
2. ✅ `npm run build` (Build succeeds) 
3. ✅ **`npm test -- --run` (All tests pass)** ← CRITICAL ADDITION
4. ✅ Manual UI testing for i18n features
5. ✅ Git commit and push

**This testing failure could have been prevented by running tests before the initial commit.**

## Future i18n Considerations

- Consider using test-specific translation files instead of mocking
- Implement automated language switching tests
- Add visual regression tests for RTL layout
- Create integration tests that verify both language variants
- Monitor for text content that appears in multiple components

---

*Generated after resolving Persian language support test failures in Issue #17 / PR #18*