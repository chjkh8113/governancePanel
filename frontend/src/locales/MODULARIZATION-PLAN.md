# Translation Modularization Plan

## Current State
- English translations: 129.82 KB (3700+ lines)
- Persian translations: 116.26 KB (3700+ lines)
- All translations in single `common.json` files

## Issues with Current Approach
1. **Performance**: Large files take longer to parse and load
2. **Maintainability**: Hard to find specific translations in 3700+ line files
3. **Collaboration**: High chance of merge conflicts when multiple developers work on different features
4. **Code splitting**: Cannot lazy-load translations for specific features

## Proposed Modular Structure

### Core Modules
```
locales/
├── en/
│   ├── common.json          # Core UI elements (header, nav, errors)
│   ├── customers.json       # Customer management & analytics
│   ├── revenue.json         # Revenue & financial dashboards
│   ├── services.json        # Service management
│   ├── infrastructure.json  # Server & infrastructure
│   ├── employees.json       # Employee management
│   └── tasks.json          # Task management
└── fa/
    └── (same structure)
```

### Benefits
1. **Smaller files**: Each module ~10-50KB instead of 130KB
2. **Clear organization**: Easy to find translations by feature
3. **Better performance**: Can lazy-load modules as needed
4. **Reduced conflicts**: Developers work on separate files

### Implementation Steps

1. **Phase 1: Split without breaking changes**
   - Keep current i18n configuration
   - Use build-time script to merge modules into single namespace
   - No changes required in components

2. **Phase 2: True modularization (future)**
   - Use i18next namespaces
   - Update components to specify namespace: `useTranslation('customers')`
   - Enable lazy loading for better performance

### Example i18n Config for Phase 1
```typescript
// Load all modules
import enCommon from './en/common.json'
import enCustomers from './en/customers.json'
// ... other imports

// Merge at build time
const resources = {
  en: {
    common: mergeModules(enCommon, enCustomers, ...)
  }
}
```

### Example for Phase 2 (Future)
```typescript
// Use namespaces
const resources = {
  en: {
    common: enCommon,
    customers: enCustomers,
    revenue: enRevenue
  }
}

// In components
const { t } = useTranslation('customers')
t('analytics.growthVelocityMeter') // customers:analytics.growthVelocityMeter
```

## Migration Strategy
1. Create module structure
2. Split translations by feature domain
3. Update build process to merge modules
4. Test thoroughly
5. Consider namespace migration in future major version

## Notes
- Keep modularization in mind when adding new translations
- Group related translations together
- Consider feature boundaries when organizing