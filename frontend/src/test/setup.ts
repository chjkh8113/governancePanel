import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock the i18n configuration file to prevent Persian from being default
vi.mock('../config/i18n.config', () => ({
  default: {
    language: 'en',
    init: vi.fn(),
    use: vi.fn(() => ({ 
      init: vi.fn(),
      use: vi.fn()
    })),
    changeLanguage: vi.fn().mockResolvedValue(undefined)
  }
}))

// Mock i18next to always return English
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: Record<string, unknown>) => {
      const translations: Record<string, string> = {
        'common.header.app-name': 'B2B SaaS Management',
        'common.header.toggle-sidebar': 'Toggle sidebar',
        'common.header.notifications': 'Notifications',
        'common.header.user-settings': 'User Settings',
        'common.header.admin': 'Admin',
        'common.navigation.main-menu': 'Main Menu',
        'common.navigation.customers': 'Customers',
        'common.navigation.server-management': 'Server Management',
        'common.navigation.billing-payments': 'Billing & Payments',
        'common.navigation.support-tickets': 'Support Tickets',
        'common.navigation.security-compliance': 'Security & Compliance',
        'common.navigation.reports-analytics': 'Reports & Analytics',
        'common.navigation.settings': 'Settings',
        'common.dashboard.title': 'B2B SaaS Management Dashboard',
        'common.dashboard.subtitle': 'Comprehensive hosting and cloud service provider management',
        'common.dashboard.online-status': 'Online Status',
        'common.status.online': 'Online',
        'common.status.offline': 'Offline',
        'common.status.checking': 'Checking...',
        'common.status.healthy': 'API is healthy',
        'common.status.failed': 'Failed to connect to backend',
        // TaskLocationsMap translations
        'common.taskLocationsMap.title': 'Task Locations Map',
        'common.taskLocationsMap.subtitle': 'Interactive Map View',
        'common.taskLocationsMap.description': 'Task locations across regions',
        'common.taskLocationsMap.tasks': 'tasks',
        'common.taskLocationsMap.serverFarmA': 'Server Farm A',
        'common.taskLocationsMap.cloudRegionB': 'Cloud Region B',
        'common.taskLocationsMap.dataCenterC': 'Data Center C',
        'common.taskLocationsMap.edgeNodeD': 'Edge Node D',
        'common.taskLocationsMap.newYork': 'New York',
        'common.taskLocationsMap.california': 'California',
        'common.taskLocationsMap.london': 'London',
        'common.taskLocationsMap.tokyo': 'Tokyo',
        'common.taskLocationsMap.active': 'active',
        'common.taskLocationsMap.maintenance': 'maintenance',
        // NeedsActionList translations
        'common.needsActionList.title': 'Needs Action List',
        'common.needsActionList.dueToday': 'Due today',
        'common.needsActionList.dueTomorrow': 'Due tomorrow',
        'common.needsActionList.dueIn': 'Due in',
        'common.needsActionList.days': 'days',
        'common.needsActionList.viewAll': 'View all action items',
        'common.needsActionList.priority.high': 'High',
        'common.needsActionList.priority.medium': 'Medium',
        'common.needsActionList.priority.low': 'Low',
        'common.needsActionList.tasks.serverMaintenance': 'Server maintenance for Client ABC',
        'common.needsActionList.tasks.reviewCompliance': 'Review security compliance report',
        'common.needsActionList.tasks.updateBilling': 'Update billing information for Client XYZ',
        'common.needsActionList.tasks.resolveTicket': 'Resolve critical support ticket #1234',
        'common.needsActionList.tasks.approveResource': 'Approve resource allocation request',
        // TasksOverview translations
        'common.tasksOverview.title': 'Tasks Overview',
        'common.tasksOverview.viewDetails': 'View details',
        'common.tasksOverview.in_progress': 'In Progress',
        'common.tasksOverview.completed': 'Completed',
        'common.tasksOverview.upcoming': 'Upcoming',
        'common.tasksOverview.in_progressDesc': 'Active customer configurations',
        'common.tasksOverview.completedDesc': 'Finished this month',
        'common.tasksOverview.upcomingDesc': 'Scheduled for next week',
        // EmployeeEntryChart translations
        'common.employeeEntryChart.title': 'Employee Entry Chart',
        'common.employeeEntryChart.subtitle': 'Team performance metrics',
        'common.employeeEntryChart.ticketsResolved': 'Tickets Resolved',
        'common.employeeEntryChart.tasksCompleted': 'Tasks Completed',
        'common.employeeEntryChart.months.jan': 'Jan',
        'common.employeeEntryChart.months.feb': 'Feb',
        'common.employeeEntryChart.months.mar': 'Mar',
        'common.employeeEntryChart.months.apr': 'Apr',
        'common.employeeEntryChart.months.may': 'May',
        'common.employeeEntryChart.months.jun': 'Jun',
        'common.employeeEntryChart.statistics.totalTickets': 'Total Tickets',
        'common.employeeEntryChart.statistics.totalTasks': 'Total Tasks',
        'common.employeeEntryChart.statistics.avgResolutionTime': 'Avg Resolution Time',
        'common.employeeEntryChart.statistics.hours': 'hours',
        // ExtendedContentArea translations
        'common.extendedContentArea.title': 'Extended Content Area',
        'common.extendedContentArea.viewDetails': 'View details',
        'common.extendedContentArea.documentation': 'Documentation',
        'common.extendedContentArea.security': 'Security',
        'common.extendedContentArea.performance': 'Performance',
        'common.extendedContentArea.compliance': 'Compliance',
        'common.extendedContentArea.updated': 'Updated',
        'common.extendedContentArea.ago': 'ago',
        'common.extendedContentArea.hours': 'hours',
        'common.extendedContentArea.days': 'days',
        'common.extendedContentArea.apiDocs': 'API Documentation Updates',
        'common.extendedContentArea.apiDocsDesc': 'New endpoints added for customer management',
        'common.extendedContentArea.securityPatch': 'Security Patch Notes',
        'common.extendedContentArea.securityPatchDesc': 'Critical security updates applied to all servers',
        'common.extendedContentArea.performanceReport': 'Performance Optimization Report',
        'common.extendedContentArea.performanceReportDesc': 'Monthly performance metrics and improvements',
        'common.extendedContentArea.complianceUpdate': 'Compliance Update',
        'common.extendedContentArea.complianceUpdateDesc': 'GDPR compliance checklist completed',
        // EmployeesList translations
        'common.employeesList.title': 'Employees List',
        'common.employeesList.online': 'online',
        'common.employeesList.viewAll': 'View all employees',
        'common.employeesList.status.online': 'online',
        'common.employeesList.status.away': 'away',
        'common.employeesList.status.offline': 'offline',
        'common.employeesList.lastActivity.minAgo': 'min ago',
        'common.employeesList.lastActivity.hoursAgo': 'hours ago',
        'common.employeesList.employees.johnSmith': 'John Smith',
        'common.employeesList.employees.sarahJohnson': 'Sarah Johnson',
        'common.employeesList.employees.mikeChen': 'Mike Chen',
        'common.employeesList.employees.emilyDavis': 'Emily Davis',
        'common.employeesList.employees.robertWilson': 'Robert Wilson',
        'common.employeesList.roles.systemAdmin': 'System Administrator',
        'common.employeesList.roles.supportLead': 'Customer Support Lead',
        'common.employeesList.roles.securityAnalyst': 'Security Analyst',
        'common.employeesList.roles.billingSpecialist': 'Billing Specialist',
        'common.employeesList.roles.devopsEngineer': 'DevOps Engineer',
        'common.employeesList.departments.itOperations': 'IT Operations',
        'common.employeesList.departments.support': 'Support',
        'common.employeesList.departments.security': 'Security',
        'common.employeesList.departments.finance': 'Finance',
        'common.employeesList.departments.engineering': 'Engineering',
        // Revenue Dashboard translations
        'revenue.dashboard.title': 'Revenue Dashboard',
        'revenue.dashboard.subtitle': 'Real-time revenue performance and analytics',
        'revenue.periods.today': 'Today',
        'revenue.periods.weekToDate': 'Week to Date',
        'revenue.periods.monthToDate': 'Month to Date',
        'revenue.periods.quarterToDate': 'Quarter to Date',
        'revenue.periods.yearToDate': 'Year to Date',
        'revenue.performance.title': 'Revenue Performance',
        'revenue.performance.mtdRevenue': 'MTD Revenue',
        'revenue.performance.monthlyTarget': 'Monthly Target',
        'revenue.performance.targetAchieved': 'Target Achieved',
        'revenue.performance.dailyRunRate': 'Daily Run Rate',
        'revenue.performance.projectedMonthEnd': 'Projected Month End',
        'revenue.performance.changeFromLastMonth': 'vs Last Month',
        'revenue.performance.onTrack': 'On Track',
        'revenue.performance.belowTarget': 'Below Target',
        'revenue.performance.monthProgress': 'Month Progress'
      }
      
      // Handle interpolation
      if (options && typeof options === 'object') {
        let result = translations[key] || key
        Object.entries(options).forEach(([placeholder, value]) => {
          result = result.replace(new RegExp(`{{${placeholder}}}`, 'g'), String(value))
        })
        return result
      }
      
      return translations[key] || key
    },
    i18n: {
      language: 'en',
      changeLanguage: vi.fn(),
      dir: vi.fn(() => 'ltr')
    }
  }),
  initReactI18next: {},
  Trans: ({ children }: { children: React.ReactNode }) => children
}))

// Mock the language context to return English defaults
vi.mock('../hooks/useLanguage', () => ({
  useLanguage: () => ({
    currentLanguage: 'en',
    setLanguage: vi.fn(),
    direction: 'ltr',
    isRTL: false,
    toggleDirection: vi.fn(),
    setDirection: vi.fn()
  })
}))

// Mock ResizeObserver for recharts
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}))

// Mock window.matchMedia for theme system
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// Mock the theme context to return light theme defaults
vi.mock('../hooks/useTheme', () => ({
  useTheme: () => ({
    theme: 'light',
    resolvedTheme: 'light',
    setTheme: vi.fn(),
    toggleTheme: vi.fn()
  })
}))


// Mock the API service to prevent network calls during tests
vi.mock('../services/api', () => ({
  apiService: {
    getHealth: vi.fn().mockResolvedValue({ message: 'API is healthy' }),
    getApiBaseUrl: vi.fn().mockReturnValue('http://localhost:8080')
  },
  setGlobalErrorHandler: vi.fn()
}))