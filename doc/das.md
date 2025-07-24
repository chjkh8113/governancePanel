# Data Attributes System Documentation

This document provides a comprehensive mapping of all Data Attributes System implementations to their corresponding page routes in the application.

## Table of Contents

- [Overview](#overview)
- [Attribute Naming Conventions](#attribute-naming-conventions)
- [Pages Documentation](#pages-documentation)
  - [HomePage](#homepage)
  - [TopCustomersDashboard](#topcustomersdashboard)
  - [RevenueDashboard](#revenuedashboard)
  - [CustomerAnalyticsDashboard](#customeranalyticsdashboard)
  - [ServicesDashboard](#servicesdashboard)
  - [SalesDashboard](#salesdashboard)
  - [TotalRevenueDashboard](#totalrevenuedashboard)
- [Shared Components](#shared-components)
  - [CustomerValueMetricsGrid](#customervaluemetricsgrid)
  - [CustomerDashboardCards](#customerdashboardcards)
- [Usage Examples](#usage-examples)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Performance Considerations](#performance-considerations)

## Overview

The Data Attributes System provides hierarchical identification of UI elements using a path-like syntax. This enables precise targeting for testing, analytics, and automation.

**Example Path**: `data-page='home' → data-section='header' → data-element='search-input'`

## Attribute Naming Conventions

| Attribute | Purpose | Example |
|-----------|---------|---------|
| `data-page` | Top-level page identifier | `data-page="home"` |
| `data-section` | Major page section | `data-section="header"` |
| `data-subsection` | Subsection within a section | `data-subsection="filters"` |
| `data-list` | Collection/list identifier | `data-list="customer-cards"` |
| `data-list-id` | Item in a list (index or ID) | `data-list-id="0"` |
| `data-element` | Interactive element type | `data-element="submit-button"` |
| `data-component` | Component identifier | `data-component="customer-card"` |
| `data-action` | Action being performed | `data-action="save-user"` |
| `data-state` | Current state | `data-state="expanded"` |
| `data-field` | Form field identifier | `data-field="customer-name"` |

## Pages Documentation

### HomePage

**Route**: `/home` (redirects from `/`)  
**Page Attribute**: `data-page="home"`

#### Hierarchy Structure
```
data-page="home"
└── (main container)
```

#### Interactive Elements
| Element | Location | Attributes | Full Path |
|---------|----------|-----------|-----------|
| Page Container | Root | `data-page="home"` | `home` |

---

### TopCustomersDashboard

**Route**: `/main-menu/top-customers`  
**Page Attribute**: `data-page="top-customers"`

#### Hierarchy Structure
```
data-page="top-customers"
├── data-section="header"
│   └── data-subsection="actions"
│       ├── data-element="period-toggle"
│       ├── data-element="filter-toggle"
│       └── data-element="export-button"
├── data-section="filters-panel"
│   ├── data-field="customer-search"
│   ├── data-field="revenue-range"
│   ├── data-field="service-type"
│   └── (other filter fields)
└── data-section="main-content"
    ├── CustomerDashboardCards component
    └── CustomerValueMetricsGrid component
```

#### Interactive Elements
| Element | Location | Attributes | Full Path |
|---------|----------|-----------|-----------|
| Period Toggle | Header | `data-element="period-toggle"` | `top-customers → header → actions → period-toggle` |
| Monthly Button | Period Toggle | `data-action="select-period" data-state="monthly"` | `top-customers → header → actions → period-toggle → monthly` |
| Annual Button | Period Toggle | `data-action="select-period" data-state="annual"` | `top-customers → header → actions → period-toggle → annual` |
| Filter Toggle | Header | `data-element="filter-toggle" data-action="toggle-filters"` | `top-customers → header → actions → filter-toggle` |
| Export Button | Header | `data-element="export-button" data-action="export-data"` | `top-customers → header → actions → export-button` |
| Customer Search | Filters | `data-field="customer-search" data-element="input"` | `top-customers → filters-panel → customer-search` |
| Revenue Range | Filters | `data-field="revenue-range" data-element="select"` | `top-customers → filters-panel → revenue-range` |
| Service Type | Filters | `data-field="service-type" data-element="select"` | `top-customers → filters-panel → service-type` |

---

### RevenueDashboard

**Route**: `/main-menu/revenue`  
**Page Attribute**: `data-page="revenue-dashboard"`

#### Hierarchy Structure
```
data-page="revenue-dashboard"
└── (main container)
```

#### Interactive Elements
| Element | Location | Attributes | Full Path |
|---------|----------|-----------|-----------|
| Page Container | Root | `data-page="revenue-dashboard"` | `revenue-dashboard` |

---

### CustomerAnalyticsDashboard

**Route**: `/main-menu/customers`  
**Page Attribute**: Not yet implemented

---

### ServicesDashboard

**Route**: `/main-menu/services`  
**Page Attribute**: Not yet implemented

---

### SalesDashboard

**Route**: `/main-menu/sales`  
**Page Attribute**: Not yet implemented

---

### TotalRevenueDashboard

**Route**: `/main-menu/total-revenue`  
**Page Attribute**: Not yet implemented

---

## Shared Components

### CustomerValueMetricsGrid

**Used In**: TopCustomersDashboard  
**Component Attribute**: `data-component="customer-value-metrics-grid"`

#### Hierarchy Structure
```
data-component="customer-value-metrics-grid"
├── data-section="metrics-grid"
│   ├── data-subsection="header"
│   │   ├── data-element="search-input"
│   │   └── data-element="export-button"
│   └── data-subsection="table-container"
│       └── data-list="customer-metrics"
│           └── data-list-id="[index]"
│               ├── data-element="customer-name"
│               ├── data-element="mrr-value"
│               ├── data-element="ltv-value"
│               └── data-element="expand-toggle"
```

#### Interactive Elements
| Element | Location | Attributes | Full Path |
|---------|----------|-----------|-----------|
| Search Input | Header | `data-element="search-input" data-field="customer-search"` | `metrics-grid → header → search-input` |
| Export Button | Header | `data-element="export-button" data-action="export-excel"` | `metrics-grid → header → export-button` |
| Customer Row | Table | `data-list-id="[index]" data-component="customer-row"` | `metrics-grid → table → customer-[index]` |
| Customer Name | Row | `data-element="customer-name"` | `metrics-grid → table → customer-[index] → name` |
| MRR Value | Row | `data-element="mrr-value"` | `metrics-grid → table → customer-[index] → mrr` |
| LTV Value | Row | `data-element="ltv-value"` | `metrics-grid → table → customer-[index] → ltv` |
| Expand Toggle | Row | `data-element="expand-toggle" data-action="expand/collapse"` | `metrics-grid → table → customer-[index] → expand` |

### CustomerDashboardCards

**Used In**: TopCustomersDashboard  
**Component Attribute**: `data-component="customer-dashboard-cards"`

#### Hierarchy Structure
```
data-component="customer-dashboard-cards"
├── data-section="customer-cards"
│   ├── data-element="sort-select"
│   └── data-list="customer-cards"
│       └── data-list-id="[index]"
│           ├── data-element="customer-name"
│           ├── data-element="call-button"
│           ├── data-element="email-button"
│           └── data-element="view-button"
└── data-element="load-more-button"
```

#### Interactive Elements
| Element | Location | Attributes | Full Path |
|---------|----------|-----------|-----------|
| Sort Select | Header | `data-element="sort-select" data-field="customer-sort"` | `customer-cards → sort-select` |
| Customer Card | Grid | `data-list-id="[index]" data-component="customer-card"` | `customer-cards → grid → card-[index]` |
| Customer Name | Card | `data-element="customer-name"` | `customer-cards → grid → card-[index] → name` |
| Call Button | Card | `data-element="call-button" data-action="call-customer"` | `customer-cards → grid → card-[index] → call` |
| Email Button | Card | `data-element="email-button" data-action="email-customer"` | `customer-cards → grid → card-[index] → email` |
| View Button | Card | `data-element="view-button" data-action="view-details"` | `customer-cards → grid → card-[index] → view` |
| Load More | Footer | `data-element="load-more-button" data-action="load-more-customers"` | `customer-cards → load-more` |

## Usage Examples

### Example 1: Targeting a specific customer's email button
```javascript
// Using CSS selector
const selector = '[data-page="top-customers"] [data-list="customer-cards"] [data-list-id="2"] [data-element="email-button"]';

// Path notation
const path = "top-customers → customer-cards → 2 → email-button";
```

### Example 2: Finding all expanded customer rows
```javascript
const expandedRows = document.querySelectorAll('[data-component="customer-row"][data-state="expanded"]');
```

### Example 3: Automating form filling
```javascript
// Fill customer search in filters
const searchInput = document.querySelector('[data-page="top-customers"] [data-field="customer-search"]');
searchInput.value = "Acme Corp";

// Change revenue range filter
const revenueSelect = document.querySelector('[data-page="top-customers"] [data-field="revenue-range"]');
revenueSelect.value = "100k-500k";
```

## Best Practices

1. **Consistency**: Always use the same attribute names for similar elements across pages
2. **Hierarchy**: Maintain logical parent-child relationships
3. **Uniqueness**: Ensure list IDs are unique within their container
4. **Semantic Naming**: Use descriptive names that indicate the element's purpose
5. **State Management**: Use `data-state` for dynamic UI states (expanded/collapsed, active/inactive)

## Troubleshooting

### Common Issues

1. **Missing Attributes**
   - **Problem**: Element cannot be found using data attributes
   - **Solution**: Check if the component has been updated with data attributes

2. **Duplicate IDs**
   - **Problem**: Multiple elements with same data-list-id
   - **Solution**: Ensure unique IDs or use array indices

3. **Dynamic Content**
   - **Problem**: Attributes not present on dynamically loaded content
   - **Solution**: Wait for content to load or use mutation observers

4. **Inheritance Issues**
   - **Problem**: Child components not inheriting parent context
   - **Solution**: Use DataAttributeProvider for complex hierarchies

## Performance Considerations

1. **Memoization**: Use `memoizedDataAttrs` for frequently re-rendered components
2. **Selective Application**: Only add attributes to interactive or important elements
3. **Build-time Removal**: Consider removing data attributes in production builds if not needed
4. **CSS Selector Performance**: Use specific paths rather than broad attribute searches

## Implementation Status Summary

### Pages with Data Attributes (3/7)
- ✅ HomePage (`/home`)
- ✅ TopCustomersDashboard (`/main-menu/top-customers`)
- ✅ RevenueDashboard (`/main-menu/revenue`)
- ❌ CustomerAnalyticsDashboard (`/main-menu/customers`)
- ❌ ServicesDashboard (`/main-menu/services`)
- ❌ SalesDashboard (`/main-menu/sales`)
- ❌ TotalRevenueDashboard (`/main-menu/total-revenue`)

### Components with Data Attributes
- ✅ CustomerValueMetricsGrid
- ✅ CustomerDashboardCards
- Additional components may have partial implementations

### Coverage Metrics
- **Page Coverage**: 43% (3 out of 7 pages)
- **Interactive Elements**: High coverage in implemented pages
- **Consistency**: Excellent consistency in naming conventions

## Automated Scanning

To update the implementation status:
```bash
npm run scan:data-attrs
```

This will generate `doc/das-scan-report.md` with the current state of data attributes in the codebase.

## Related Documentation

- [Data Attributes System Overview](/frontend/docs/data-attributes-system.md)
- [Implementation Guide](/frontend/src/utils/dataAttributes.ts)
- [React Hooks Documentation](/frontend/src/utils/dataAttributeHooks.ts)
- [Scan Report](/doc/das-scan-report.md)
- [Documentation README](/doc/README.md)