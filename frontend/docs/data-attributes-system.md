# Data Attributes System

## Overview

The Data Attributes System provides a hierarchical identification mechanism for UI elements in the application. This allows for precise targeting of components using a path-like syntax.

## Example Usage

```
data-page='users' → data-list-id='2' → data-element='user-label'
```

## Implementation

### 1. Utility Functions

Located in `src/utils/dataAttributes.ts`:

```typescript
import { dataAttrs } from '../utils/dataAttributes'

// Basic usage
<div {...dataAttrs({ page: 'home' })}>

// With multiple attributes
<button {...dataAttrs({ 
  element: 'submit-button', 
  action: 'save-user',
  state: 'enabled'
})}>
```

### 2. Attribute Types

- **data-page**: Top-level page identifier
- **data-section**: Major page section
- **data-subsection**: Subsection within a section
- **data-list**: Collection/list identifier
- **data-list-id**: Specific item in a list (index or ID)
- **data-element**: Interactive element type
- **data-component**: Component type identifier
- **data-modal**: Modal/dialog identifier
- **data-form**: Form identifier
- **data-field**: Form field identifier
- **data-action**: Action being performed
- **data-state**: Current state of element
- **data-index**: Numeric index
- **data-id**: Unique identifier

### 3. Page-Level Attributes

All pages should have a root `data-page` attribute:

```typescript
// HomePage.tsx
<div {...dataAttrs({ page: 'home' })}>

// TopCustomersDashboard.tsx
<div {...dataAttrs({ page: 'top-customers' })}>

// RevenueDashboard.tsx
<div {...dataAttrs({ page: 'revenue-dashboard' })}>
```

### 4. List and Collection Attributes

Collections should use `data-list` with items having `data-list-id`:

```typescript
// List container
<div {...dataAttrs({ list: 'customer-cards' })}>
  {customers.map((customer, index) => (
    <div {...dataAttrs({ 
      listId: index.toString(),
      component: 'customer-card',
      customerId: customer.id
    })}>
```

### 5. Interactive Elements

All interactive elements should have appropriate attributes:

```typescript
// Buttons
<button {...dataAttrs({ 
  element: 'submit-button', 
  action: 'save-changes' 
})}>

// Form fields
<input {...dataAttrs({ 
  element: 'input', 
  field: 'customer-name' 
})} />

// Selects
<select {...dataAttrs({ 
  element: 'select', 
  field: 'sort-order' 
})}>
```

### 6. State Attributes

Dynamic states can be tracked:

```typescript
<div {...dataAttrs({ 
  component: 'customer-card',
  state: isExpanded ? 'expanded' : 'collapsed'
})}>
```

## Performance Considerations

### Memoization

For performance-critical components, use the memoized version:

```typescript
import { memoizedDataAttrs } from '../utils/dataAttributes'

const attrs = memoizedDataAttrs({ 
  component: 'heavy-component',
  id: itemId 
})
```

### Context-Based Inheritance (Advanced)

For complex hierarchies, use the DataAttributeProvider:

```typescript
import { DataAttributeProvider } from '../utils/DataAttributeProvider'
import { useDataAttrs } from '../utils/dataAttributeHooks'

// Parent component
<DataAttributeProvider attrs={{ page: 'users', section: 'list' }}>
  <ChildComponent />
</DataAttributeProvider>

// Child component automatically inherits parent attributes
function ChildComponent() {
  const attrs = useDataAttrs({ element: 'item' })
  // Results in: data-page="users" data-section="list" data-element="item"
}
```

## Best Practices

1. **Consistency**: Use consistent naming across the application
2. **Hierarchy**: Maintain logical hierarchy (page → section → element)
3. **Specificity**: Be specific enough to uniquely identify elements
4. **Performance**: Use memoization for frequently re-rendered components
5. **Testing**: Data attributes can be used as stable test selectors

## Examples in the Codebase

### CustomerValueMetricsGrid
```typescript
// Main container
<div {...dataAttrs({ component: 'customer-value-metrics-grid', section: 'metrics-grid' })}>
  // Search input
  <input {...dataAttrs({ element: 'search-input', field: 'customer-search' })} />
  
  // Table with list
  <table {...dataAttrs({ list: 'customer-metrics' })}>
    <tr {...dataAttrs({ 
      listId: index.toString(), 
      component: 'customer-row',
      customerId: customer.id
    })}>
```

### TopCustomersDashboard
```typescript
// Page root
<div {...dataAttrs({ page: 'top-customers' })}>
  // Filter section
  <div {...dataAttrs({ section: 'filters-panel' })}>
    <select {...dataAttrs({ field: 'revenue-range', element: 'select' })} />
  </div>
  
  // Action buttons
  <button {...dataAttrs({ element: 'export-button', action: 'export-data' })} />
</div>
```

## Benefits

1. **Precise Element Targeting**: Easy to locate specific UI elements
2. **Testing**: Stable selectors that don't break with CSS changes
3. **Analytics**: Track user interactions with specific elements
4. **Debugging**: Quickly identify components in the DOM
5. **Automation**: Enable UI automation tools to interact reliably

## Future Enhancements

- Automatic data attribute generation based on component props
- Integration with analytics platforms
- Developer tools browser extension for visualization
- Automated testing helpers using data attributes