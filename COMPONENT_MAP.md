# Component Map

## Table of Contents
- [Overview](#overview)
- [Component Statistics](#component-statistics)
- [Component Hierarchy](#component-hierarchy)
- [Route Mapping](#route-mapping)
- [Page Components](#page-components)
- [Layout Components](#layout-components)
- [Feature Components](#feature-components)
- [Revenue Components](#revenue-components)
- [Customer Components](#customer-components)
- [Sales Components](#sales-components)
- [Dashboard Components](#dashboard-components)
- [Service Components](#service-components)
- [UI Components](#ui-components)
- [Context Providers](#context-providers)
- [Utility Components](#utility-components)
- [Component Status](#component-status)

## Overview

This document provides a comprehensive map of all React components in the Governance Panel project. It serves as a reference for developers to quickly locate components, understand their relationships, and maintain consistency across the codebase.

## Component Statistics

| Category | Count | Test Coverage |
|----------|-------|---------------|
| Page Components | 9 | 11% |
| Layout Components | 4 | 25% |
| Revenue Components | 10 | 30% |
| Customer Components | 18 | 44% |
| Sales Components | 8 | 0% |
| Dashboard Components | 10 | 0% |
| Service Components | 4 | 0% |
| Context Providers | 4 | 25% |
| **Total Components** | **93** | **18%** |

## Component Hierarchy

```
App
├── ApplicationErrorBoundary
└── ErrorProvider
    └── ThemeProvider
        └── LanguageProvider
            └── ErrorHandler
                └── Router (BrowserRouter)
                    └── MainLayout
                        ├── Header
                        │   ├── LanguageSwitcher
                        │   └── ThemeToggle
                        ├── Sidebar
                        └── Routes
                            ├── HomePage
                            ├── CurrentStatusHistoricalReports
                            ├── CustomerAnalyticsDashboard
                            │   ├── CustomerStatusCards
                            │   ├── ActiveCustomerCounter
                            │   ├── GrowthVelocityMeter
                            │   ├── SegmentPerformance
                            │   ├── TrendPredictor
                            │   ├── DailyActivityTimeline
                            │   ├── CustomerFlowDiagram
                            │   ├── CohortAnalysisGrid
                            │   ├── HealthScoreDashboard
                            │   └── GeographicDistribution
                            ├── RevenueDashboard
                            │   ├── MetricsOverview
                            │   ├── RevenueChart
                            │   ├── DailyRevenueChart
                            │   ├── RevenuePerformanceCard
                            │   ├── RevenueHealthIndicators
                            │   ├── RevenueBreakdown
                            │   ├── ComparativePerformance
                            │   └── ResourceRevenueImpact
                            ├── ServicesDashboard
                            │   ├── ActiveServicesSummary
                            │   ├── ServicePerformanceTrends
                            │   ├── ServiceTypeDistribution
                            │   └── ServiceLifecycleAnalytics
                            ├── SalesDashboard
                            │   ├── MonthlyRevenueComparison
                            │   ├── ServiceRevenueTrends
                            │   ├── ServiceRevenueGrid
                            │   ├── ServicePerformanceHeatmap
                            │   ├── ServiceGrowthMatrix
                            │   ├── RevenueQualityMetrics
                            │   ├── RevenueContributionChart
                            │   └── PerformersPanel
                            ├── TopCustomersDashboard
                            │   ├── CustomerDashboardCards
                            │   ├── CustomerValueMetricsGrid
                            │   ├── CustomerHealthMonitoring
                            │   ├── ServicePortfolioOverview
                            │   ├── RevenueContributionAnalysis
                            │   ├── FinancialPerformanceDeepDive
                            │   ├── EngagementActivityTimeline
                            │   └── StrategicAccountManagement
                            └── TotalRevenueDashboard
                                ├── RevenueSummaryDashboard
                                ├── RevenueTrendAnalytics
                                └── RevenueStreamBreakdown
```

## Route Mapping

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Navigate to `/home` | Root redirect |
| `/home` | HomePage | Main landing page |
| `/main-menu/current-status-historical-reports` | CurrentStatusHistoricalReports | Status and reports dashboard |
| `/main-menu/customers` | CustomerAnalyticsDashboard | Customer analytics |
| `/main-menu/revenue` | RevenueDashboard | Revenue overview |
| `/main-menu/services` | ServicesDashboard | Services management |
| `/main-menu/sales` | SalesDashboard | Sales analytics |
| `/main-menu/top-customers` | TopCustomersDashboard | Top customers view |
| `/main-menu/total-revenue` | TotalRevenueDashboard | Total revenue dashboard |

## Page Components

### HomePage
- **Path**: `frontend/src/pages/HomePage.tsx`
- **Route**: `/home`
- **Purpose**: Main landing page with overview metrics
- **Props**: None
- **Key Features**:
  - Navigation to different dashboards
  - Quick overview of key metrics
  - Recent activity summary
- **Status**: Stable
- **Tests**: ❌ No tests

### CurrentStatusHistoricalReports
- **Path**: `frontend/src/pages/CurrentStatusHistoricalReports.tsx`
- **Route**: `/main-menu/current-status-historical-reports`
- **Purpose**: Display current system status and historical reports
- **Props**: None
- **Key Features**:
  - Real-time status monitoring
  - Historical report generation
  - Export functionality
- **Status**: Stable
- **Tests**: ❌ No tests

### CustomerAnalyticsDashboard
- **Path**: `frontend/src/pages/CustomerAnalyticsDashboard.tsx`
- **Route**: `/main-menu/customers`
- **Purpose**: Comprehensive customer analytics and insights
- **Props**: None
- **Key Features**:
  - Customer segmentation
  - Growth metrics
  - Geographic distribution
  - Health monitoring
- **Child Components**:
  - CustomerStatusCards
  - ActiveCustomerCounter
  - GrowthVelocityMeter
  - SegmentPerformance
  - TrendPredictor
  - DailyActivityTimeline
  - CustomerFlowDiagram
  - CohortAnalysisGrid
  - HealthScoreDashboard
  - GeographicDistribution
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenueDashboard
- **Path**: `frontend/src/pages/RevenueDashboard.tsx`
- **Route**: `/main-menu/revenue`
- **Purpose**: Revenue overview and performance metrics
- **Props**: None
- **Key Features**:
  - Revenue charts and trends
  - Performance indicators
  - Comparative analysis
  - Resource impact analysis
- **Child Components**:
  - MetricsOverview
  - RevenueChart
  - DailyRevenueChart
  - RevenuePerformanceCard
  - RevenueHealthIndicators
  - RevenueBreakdown
  - ComparativePerformance
  - ResourceRevenueImpact
- **Status**: Stable
- **Tests**: ✅ `frontend/src/test/RevenueDashboard.test.tsx`

### ServicesDashboard
- **Path**: `frontend/src/pages/ServicesDashboard.tsx`
- **Route**: `/main-menu/services`
- **Purpose**: Service management and analytics
- **Props**: None
- **Key Features**:
  - Active services monitoring
  - Performance trends
  - Service type distribution
  - Lifecycle analytics
- **Child Components**:
  - ActiveServicesSummary
  - ServicePerformanceTrends
  - ServiceTypeDistribution
  - ServiceLifecycleAnalytics
- **Status**: Stable
- **Tests**: ❌ No tests

### SalesDashboard
- **Path**: `frontend/src/pages/SalesDashboard.tsx`
- **Route**: `/main-menu/sales`
- **Purpose**: Sales performance and analytics
- **Props**: None
- **Key Features**:
  - Monthly comparisons
  - Service revenue analysis
  - Performance heatmaps
  - Growth metrics
- **Child Components**:
  - MonthlyRevenueComparison
  - ServiceRevenueTrends
  - ServiceRevenueGrid
  - ServicePerformanceHeatmap
  - ServiceGrowthMatrix
  - RevenueQualityMetrics
  - RevenueContributionChart
  - PerformersPanel
- **Status**: Stable
- **Tests**: ❌ No tests

### TopCustomersDashboard
- **Path**: `frontend/src/pages/TopCustomersDashboard.tsx`
- **Route**: `/main-menu/top-customers`
- **Purpose**: Top customers analysis and management
- **Props**: None
- **Key Features**:
  - Customer value metrics
  - Health monitoring
  - Service portfolio
  - Strategic account management
- **Child Components**:
  - CustomerDashboardCards
  - CustomerValueMetricsGrid
  - CustomerHealthMonitoring
  - ServicePortfolioOverview
  - RevenueContributionAnalysis
  - FinancialPerformanceDeepDive
  - EngagementActivityTimeline
  - StrategicAccountManagement
- **Status**: Stable
- **Tests**: ✅ `frontend/src/pages/__tests__/TopCustomersDashboard.test.tsx`

### TotalRevenueDashboard
- **Path**: `frontend/src/pages/TotalRevenueDashboard.tsx`
- **Route**: `/main-menu/total-revenue`
- **Purpose**: Comprehensive revenue dashboard
- **Props**: None
- **Key Features**:
  - Revenue summary
  - Trend analytics
  - Stream breakdown
  - Export functionality
- **Child Components**:
  - RevenueSummaryDashboard
  - RevenueTrendAnalytics
  - RevenueStreamBreakdown
- **Status**: Stable
- **Tests**: ❌ No tests

### ServicesPage
- **Path**: `frontend/src/pages/ServicesPage.tsx`
- **Route**: Not mapped (orphaned component)
- **Purpose**: Alternative services page (possibly deprecated)
- **Status**: ⚠️ Orphaned
- **Tests**: ❌ No tests

## Layout Components

### MainLayout
- **Path**: `frontend/src/components/MainLayout.tsx`
- **Purpose**: Main application layout wrapper
- **Props**:
  ```typescript
  interface MainLayoutProps {
    children: React.ReactNode
  }
  ```
- **Key Features**:
  - Header integration
  - Sidebar navigation
  - Responsive layout
  - Content area management
- **Status**: Stable
- **Tests**: ✅ `frontend/src/test/Layout.test.tsx`

### Header
- **Path**: `frontend/src/components/Header.tsx`
- **Purpose**: Application header with navigation and controls
- **Props**: None
- **Key Features**:
  - Logo and branding
  - Language switcher
  - Theme toggle
  - User menu
- **Status**: Stable
- **Tests**: ❌ No tests

### Sidebar
- **Path**: `frontend/src/components/Sidebar.tsx`
- **Purpose**: Main navigation sidebar
- **Props**: None
- **Key Features**:
  - Menu items
  - Collapsible sections
  - Active route highlighting
  - Responsive behavior
- **Status**: Stable
- **Tests**: ❌ No tests

### ExtendedContentArea
- **Path**: `frontend/src/components/ExtendedContentArea.tsx`
- **Purpose**: Extended content display area
- **Props**: TBD
- **Status**: Beta
- **Tests**: ❌ No tests

## Feature Components

### ThemeToggle
- **Path**: `frontend/src/components/ThemeToggle.tsx`
- **Purpose**: Toggle between light and dark themes
- **Props**: None
- **Dependencies**: ThemeContext
- **Status**: Stable
- **Tests**: ❌ No tests

### LanguageSwitcher
- **Path**: `frontend/src/components/LanguageSwitcher.tsx`
- **Purpose**: Switch between available languages
- **Props**: None
- **Dependencies**: LanguageContext, i18next
- **Status**: Stable
- **Tests**: ❌ No tests

### ErrorBoundary
- **Path**: `frontend/src/components/ErrorBoundary.tsx`
- **Purpose**: Catch and handle React component errors
- **Props**:
  ```typescript
  interface ErrorBoundaryProps {
    children: React.ReactNode
    onError?: (error: Error, errorInfo: ErrorInfo) => void
  }
  ```
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/__tests__/ErrorBoundary.test.tsx`

### ErrorStates
- **Path**: `frontend/src/components/ErrorStates.tsx`
- **Purpose**: Display various error states
- **Props**: TBD
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/__tests__/ErrorStates.test.tsx`

### MetricsOverview
- **Path**: `frontend/src/components/MetricsOverview.tsx`
- **Purpose**: Display overview of key metrics
- **Props**: TBD
- **Status**: Stable
- **Tests**: ❌ No tests

## Revenue Components

### RevenueSummaryDashboard
- **Path**: `frontend/src/components/revenue/RevenueSummaryDashboard.tsx`
- **Purpose**: Summary view of revenue metrics
- **Parent**: TotalRevenueDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenueTrendAnalytics
- **Path**: `frontend/src/components/revenue/RevenueTrendAnalytics.tsx`
- **Purpose**: Revenue trend analysis and visualization
- **Parent**: TotalRevenueDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenueStreamBreakdown
- **Path**: `frontend/src/components/revenue/RevenueStreamBreakdown.tsx`
- **Purpose**: Breakdown of revenue by streams
- **Parent**: TotalRevenueDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenueChart
- **Path**: `frontend/src/components/RevenueChart.tsx`
- **Purpose**: Main revenue chart component
- **Dependencies**: Chart.js, react-chartjs-2
- **Status**: Stable
- **Tests**: ✅ `frontend/src/test/RevenueChart.test.tsx`

### DailyRevenueChart
- **Path**: `frontend/src/components/DailyRevenueChart.tsx`
- **Purpose**: Daily revenue visualization
- **Dependencies**: Chart.js, react-chartjs-2
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenuePerformanceCard
- **Path**: `frontend/src/components/RevenuePerformanceCard.tsx`
- **Purpose**: Revenue performance metric card
- **Status**: Stable
- **Tests**: ✅ `frontend/src/test/RevenuePerformanceCard.test.tsx`

### RevenueHealthIndicators
- **Path**: `frontend/src/components/RevenueHealthIndicators.tsx`
- **Purpose**: Revenue health status indicators
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenueBreakdown
- **Path**: `frontend/src/components/RevenueBreakdown.tsx`
- **Purpose**: Detailed revenue breakdown analysis
- **Status**: Stable
- **Tests**: ❌ No tests

### ComparativePerformance
- **Path**: `frontend/src/components/ComparativePerformance.tsx`
- **Purpose**: Compare revenue performance across periods
- **Status**: Stable
- **Tests**: ❌ No tests

### ResourceRevenueImpact
- **Path**: `frontend/src/components/ResourceRevenueImpact.tsx`
- **Purpose**: Analyze resource impact on revenue
- **Status**: Stable
- **Tests**: ❌ No tests

## Customer Components

### CustomerDashboardCards
- **Path**: `frontend/src/components/customers/CustomerDashboardCards.tsx`
- **Purpose**: Key customer metric cards
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/CustomerDashboardCards.test.tsx`

### CustomerValueMetricsGrid
- **Path**: `frontend/src/components/customers/CustomerValueMetricsGrid.tsx`
- **Purpose**: Grid display of customer value metrics
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/CustomerValueMetricsGrid.test.tsx`

### CustomerHealthMonitoring
- **Path**: `frontend/src/components/customers/CustomerHealthMonitoring.tsx`
- **Purpose**: Monitor customer health scores
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/CustomerHealthMonitoring.test.tsx`

### ServicePortfolioOverview
- **Path**: `frontend/src/components/customers/ServicePortfolioOverview.tsx`
- **Purpose**: Overview of customer service portfolio
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/ServicePortfolioOverview.test.tsx`

### RevenueContributionAnalysis
- **Path**: `frontend/src/components/customers/RevenueContributionAnalysis.tsx`
- **Purpose**: Analyze customer revenue contribution
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/RevenueContributionAnalysis.test.tsx`

### FinancialPerformanceDeepDive
- **Path**: `frontend/src/components/customers/FinancialPerformanceDeepDive.tsx`
- **Purpose**: Detailed financial performance analysis
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/FinancialPerformanceDeepDive.test.tsx`

### EngagementActivityTimeline
- **Path**: `frontend/src/components/customers/EngagementActivityTimeline.tsx`
- **Purpose**: Timeline of customer engagement activities
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/EngagementActivityTimeline.test.tsx`

### StrategicAccountManagement
- **Path**: `frontend/src/components/customers/StrategicAccountManagement.tsx`
- **Purpose**: Strategic account management tools
- **Parent**: TopCustomersDashboard
- **Status**: Stable
- **Tests**: ✅ `frontend/src/components/customers/__tests__/StrategicAccountManagement.test.tsx`

### ActiveCustomerCounter
- **Path**: `frontend/src/components/customers/ActiveCustomerCounter.tsx`
- **Purpose**: Display active customer count
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### GrowthVelocityMeter
- **Path**: `frontend/src/components/customers/GrowthVelocityMeter.tsx`
- **Purpose**: Customer growth velocity metrics
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### SegmentPerformance
- **Path**: `frontend/src/components/customers/SegmentPerformance.tsx`
- **Purpose**: Customer segment performance analysis
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### TrendPredictor
- **Path**: `frontend/src/components/customers/TrendPredictor.tsx`
- **Purpose**: Predict customer trends
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Beta
- **Tests**: ❌ No tests

### DailyActivityTimeline
- **Path**: `frontend/src/components/customers/DailyActivityTimeline.tsx`
- **Purpose**: Daily customer activity timeline
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### CustomerFlowDiagram
- **Path**: `frontend/src/components/customers/CustomerFlowDiagram.tsx`
- **Purpose**: Visualize customer flow
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### CustomerStatusCards
- **Path**: `frontend/src/components/customers/CustomerStatusCards.tsx`
- **Purpose**: Customer status overview cards
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### CohortAnalysisGrid
- **Path**: `frontend/src/components/customers/CohortAnalysisGrid.tsx`
- **Purpose**: Customer cohort analysis
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### HealthScoreDashboard
- **Path**: `frontend/src/components/customers/HealthScoreDashboard.tsx`
- **Purpose**: Customer health score dashboard
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### GeographicDistribution
- **Path**: `frontend/src/components/customers/GeographicDistribution.tsx`
- **Purpose**: Customer geographic distribution map
- **Parent**: CustomerAnalyticsDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

## Sales Components

### MonthlyRevenueComparison
- **Path**: `frontend/src/components/sales/MonthlyRevenueComparison.tsx`
- **Purpose**: Compare monthly revenue
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### ServiceRevenueTrends
- **Path**: `frontend/src/components/sales/ServiceRevenueTrends.tsx`
- **Purpose**: Service revenue trend analysis
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### ServiceRevenueGrid
- **Path**: `frontend/src/components/sales/ServiceRevenueGrid.tsx`
- **Purpose**: Grid view of service revenues
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### ServicePerformanceHeatmap
- **Path**: `frontend/src/components/sales/ServicePerformanceHeatmap.tsx`
- **Purpose**: Heatmap of service performance
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### ServiceGrowthMatrix
- **Path**: `frontend/src/components/sales/ServiceGrowthMatrix.tsx`
- **Purpose**: Service growth analysis matrix
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenueQualityMetrics
- **Path**: `frontend/src/components/sales/RevenueQualityMetrics.tsx`
- **Purpose**: Revenue quality indicators
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### RevenueContributionChart
- **Path**: `frontend/src/components/sales/RevenueContributionChart.tsx`
- **Purpose**: Revenue contribution visualization
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### PerformersPanel
- **Path**: `frontend/src/components/sales/PerformersPanel.tsx`
- **Purpose**: Top performers display panel
- **Parent**: SalesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

## Dashboard Components

### ExecutiveSummary
- **Path**: `frontend/src/components/dashboard/ExecutiveSummary.tsx`
- **Purpose**: Executive-level summary dashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### QuickFilters
- **Path**: `frontend/src/components/dashboard/QuickFilters.tsx`
- **Purpose**: Quick filter controls for dashboards
- **Status**: Stable
- **Tests**: ❌ No tests

### ComparisonWidget
- **Path**: `frontend/src/components/dashboard/ComparisonWidget.tsx`
- **Purpose**: Compare metrics widget
- **Status**: Stable
- **Tests**: ❌ No tests

### HealthScoreWidget
- **Path**: `frontend/src/components/dashboard/HealthScoreWidget.tsx`
- **Purpose**: Health score display widget
- **Status**: Stable
- **Tests**: ❌ No tests

### TimeSeriesChart
- **Path**: `frontend/src/components/dashboard/TimeSeriesChart.tsx`
- **Purpose**: Time series data visualization
- **Dependencies**: Chart.js, react-chartjs-2
- **Status**: Stable
- **Tests**: ❌ No tests

### AlertTimeline
- **Path**: `frontend/src/components/dashboard/AlertTimeline.tsx`
- **Purpose**: Timeline of system alerts
- **Status**: Stable
- **Tests**: ❌ No tests

### GrowthAnalysisChart
- **Path**: `frontend/src/components/dashboard/GrowthAnalysisChart.tsx`
- **Purpose**: Growth analysis visualization
- **Dependencies**: Chart.js, react-chartjs-2
- **Status**: Stable
- **Tests**: ❌ No tests

### TrendHeatmap
- **Path**: `frontend/src/components/dashboard/TrendHeatmap.tsx`
- **Purpose**: Trend analysis heatmap
- **Status**: Stable
- **Tests**: ❌ No tests

### KPIGrid
- **Path**: `frontend/src/components/dashboard/KPIGrid.tsx`
- **Purpose**: Key Performance Indicators grid
- **Status**: Stable
- **Tests**: ❌ No tests

## Service Components

### ActiveServicesSummary
- **Path**: `frontend/src/components/ActiveServicesSummary.tsx`
- **Purpose**: Summary of active services
- **Parent**: ServicesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### ServicePerformanceTrends
- **Path**: `frontend/src/components/ServicePerformanceTrends.tsx`
- **Purpose**: Service performance trend analysis
- **Parent**: ServicesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### ServiceTypeDistribution
- **Path**: `frontend/src/components/ServiceTypeDistribution.tsx`
- **Purpose**: Distribution of service types
- **Parent**: ServicesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

### ServiceLifecycleAnalytics
- **Path**: `frontend/src/components/ServiceLifecycleAnalytics.tsx`
- **Purpose**: Service lifecycle analysis
- **Parent**: ServicesDashboard
- **Status**: Stable
- **Tests**: ❌ No tests

## UI Components

### EmployeeEntryChart
- **Path**: `frontend/src/components/EmployeeEntryChart.tsx`
- **Purpose**: Employee entry data visualization
- **Status**: Stable
- **Tests**: ❌ No tests

### EmployeesList
- **Path**: `frontend/src/components/EmployeesList.tsx`
- **Purpose**: List view of employees
- **Status**: Stable
- **Tests**: ❌ No tests

### TasksOverview
- **Path**: `frontend/src/components/TasksOverview.tsx`
- **Purpose**: Overview of tasks
- **Status**: Stable
- **Tests**: ❌ No tests

### TaskLocationsMap
- **Path**: `frontend/src/components/TaskLocationsMap.tsx`
- **Purpose**: Map view of task locations
- **Status**: Beta
- **Tests**: ❌ No tests

### NeedsActionList
- **Path**: `frontend/src/components/NeedsActionList.tsx`
- **Purpose**: List of items needing action
- **Status**: Stable
- **Tests**: ❌ No tests

## Context Providers

### ThemeContext
- **Path**: `frontend/src/contexts/ThemeContext.tsx`
- **Purpose**: Manage application theme (light/dark)
- **Exports**:
  ```typescript
  interface ThemeContextType {
    theme: 'light' | 'dark'
    toggleTheme: () => void
  }
  ```
- **Status**: Stable
- **Tests**: ❌ No tests

### LanguageContext
- **Path**: `frontend/src/contexts/LanguageContext.tsx`
- **Purpose**: Manage application language
- **Dependencies**: i18next
- **Status**: Stable
- **Tests**: ❌ No tests

### DirectionContext
- **Path**: `frontend/src/contexts/DirectionContext.tsx`
- **Purpose**: Manage text direction (LTR/RTL)
- **Status**: Stable
- **Tests**: ❌ No tests

### ErrorContext
- **Path**: `frontend/src/contexts/ErrorContext.tsx`
- **Purpose**: Global error handling context
- **Exports**:
  ```typescript
  interface ErrorContextType {
    errors: Error[]
    addError: (error: Error) => void
    removeError: (id: string) => void
    clearErrors: () => void
  }
  ```
- **Status**: Stable
- **Tests**: ✅ `frontend/src/contexts/__tests__/ErrorContext.test.tsx`

## Utility Components

### DataAttributeProvider
- **Path**: `frontend/src/utils/DataAttributeProvider.tsx`
- **Purpose**: Provide data attributes for testing
- **Status**: Stable
- **Tests**: ❌ No tests

## Component Status

### Status Definitions
- **Stable**: Production-ready, well-tested
- **Beta**: Functional but may change
- **⚠️ Orphaned**: Not connected to routing
- **Deprecated**: Scheduled for removal

### Components by Status

#### Stable Components (91)
All components listed above except those marked as Beta or Orphaned

#### Beta Components (2)
- ExtendedContentArea
- TaskLocationsMap
- TrendPredictor

#### Orphaned Components (1)
- ServicesPage (not included in routing)

#### Deprecated Components (0)
None currently

## Testing Summary

### Test Coverage by Category
- **Page Components**: 2/9 (22%)
- **Layout Components**: 1/4 (25%)
- **Revenue Components**: 3/10 (30%)
- **Customer Components**: 8/18 (44%)
- **Sales Components**: 0/8 (0%)
- **Dashboard Components**: 0/10 (0%)
- **Service Components**: 0/4 (0%)
- **Context Providers**: 1/4 (25%)
- **Overall Coverage**: 17/93 (18%)

### Components with Tests
✅ Components with test coverage:
- RevenueDashboard
- TopCustomersDashboard
- MainLayout
- ErrorBoundary
- ErrorStates
- RevenueChart
- RevenuePerformanceCard
- CustomerDashboardCards
- CustomerValueMetricsGrid
- CustomerHealthMonitoring
- ServicePortfolioOverview
- RevenueContributionAnalysis
- FinancialPerformanceDeepDive
- EngagementActivityTimeline
- StrategicAccountManagement
- ErrorContext

### Components Needing Tests
❌ Priority components without tests:
1. All Sales components (8)
2. All Dashboard components (10)
3. All Service components (4)
4. HomePage and other page components (7)
5. Header and Sidebar layout components
6. ThemeToggle and LanguageSwitcher

## Maintenance Guidelines

### Adding New Components
1. Update this map when adding new components
2. Follow the existing component structure
3. Include proper TypeScript interfaces
4. Add tests for new components
5. Update the component hierarchy
6. Add route mapping if applicable

### Component Naming Conventions
- **Pages**: `[Name]Dashboard` or `[Name]Page`
- **Features**: Descriptive name (e.g., `ThemeToggle`)
- **UI Components**: Function-based name (e.g., `MetricsOverview`)
- **Contexts**: `[Name]Context`
- **Tests**: Component name + `.test.tsx`

### File Organization
```
frontend/src/
├── components/
│   ├── [category]/       # Group related components
│   │   └── __tests__/    # Component-specific tests
│   └── [Component].tsx   # Standalone components
├── pages/                # Page-level components
│   └── __tests__/        # Page tests
├── contexts/             # Context providers
│   └── __tests__/        # Context tests
├── utils/                # Utility components
└── test/                 # General test files
```

## Future Enhancements

### Planned Improvements
1. **Automated Map Generation**: Script to auto-update this map
2. **Component Preview**: Links to Storybook stories
3. **Performance Metrics**: Bundle size per component
4. **Dependency Graph**: Visual component dependencies
5. **Usage Analytics**: Track component usage frequency
6. **Version History**: Component change tracking

### Integration Points
- Link from main README.md
- CI/CD validation for map accuracy
- Storybook integration
- Documentation generation tools
- Component playground links

---

Last Updated: [Current Date]
Generated for: Governance Panel v1.0.0