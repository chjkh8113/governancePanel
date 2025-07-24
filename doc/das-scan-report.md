# Data Attributes System Scan Report

Generated on: 2025-07-24T15:05:44.421Z

## Pages with Data Attributes

### frontend\src\pages\TopCustomersDashboard.tsx
- **Route**: /main-menu/top-customers
- **Imports dataAttrs**: Yes
- **DataAttrs usage**:
  - `page="top-customers"`
  - `section="header"`
  - `subsection="actions"`
  - `element="period-toggle"`
  - `action="select-period"`
  - `state="monthly"`
  - `action="select-period"`
  - `state="annual"`
  - `element="filter-toggle"`
  - `action="toggle-filters"`
  - `element="export-button"`
  - `action="export-data"`
  - `section="filters-panel"`
  - `field="customer-search"`
  - `element="input"`
  - `field="revenue-range"`
  - `element="select"`
  - `field="service-type"`
  - `element="select"`
  - `section="main-content"`

### frontend\src\pages\RevenueDashboard.tsx
- **Route**: /main-menu/revenue
- **Imports dataAttrs**: Yes
- **DataAttrs usage**:
  - `page="revenue-dashboard"`

### frontend\src\pages\HomePage.tsx
- **Route**: /home
- **Imports dataAttrs**: Yes
- **DataAttrs usage**:
  - `page="home"`

## Components with Data Attributes

### frontend\src\components\customers\CustomerValueMetricsGrid.tsx
- **DataAttrs usage**:
  - `component="customer-value-metrics-grid"`
  - `section="metrics-grid"`
  - `subsection="header"`
  - `element="search-input"`
  - `field="customer-search"`
  - `element="export-button"`
  - `action="export-excel"`
  - `subsection="table-container"`
  - `list="customer-metrics"`
  - `listId="index"`
  - `component="customer-row"`
  - `customerId="customer"`
  - `state="expandedRows"`
  - `element="customer-name"`
  - `element="customer-segment"`
  - `element="mrr-value"`
  - `element="ltv-value"`
  - `element="expand-toggle"`
  - `action="expandedRows"`

### frontend\src\components\customers\CustomerDashboardCards.tsx
- **DataAttrs usage**:
  - `component="customer-dashboard-cards"`
  - `section="customer-cards"`
  - `element="sort-select"`
  - `field="customer-sort"`
  - `list="customer-cards"`
  - `listId="index"`
  - `component="customer-card"`
  - `customerId="customer"`
  - `state="hoveredCard"`
  - `element="customer-name"`
  - `element="call-button"`
  - `action="call-customer"`
  - `element="email-button"`
  - `action="email-customer"`
  - `element="view-button"`
  - `action="view-details"`

