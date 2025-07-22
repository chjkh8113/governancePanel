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
    t: (key: string, options?: any) => {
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
        // Home page component translations
        'common.taskLocationsMap.title': 'Task Locations Map',
        'common.taskLocationsMap.subtitle': 'Interactive Map View',
        'common.taskLocationsMap.description': 'Task locations across regions',
        'common.taskLocationsMap.tasks': 'tasks',
        'common.taskLocationsMap.locations.serverFarmA': 'Server Farm A',
        'common.taskLocationsMap.locations.newYork': 'New York',
        'common.taskLocationsMap.locations.cloudRegionB': 'Cloud Region B',
        'common.taskLocationsMap.locations.california': 'California',
        'common.taskLocationsMap.locations.dataCenterC': 'Data Center C',
        'common.taskLocationsMap.locations.london': 'London',
        'common.taskLocationsMap.locations.edgeNodeD': 'Edge Node D',
        'common.taskLocationsMap.locations.tokyo': 'Tokyo',
        'common.needsActionList.title': 'Needs Action List',
        'common.needsActionList.viewAllItems': 'View all action items →',
        'common.needsActionList.priority.high': 'high',
        'common.needsActionList.priority.medium': 'medium',
        'common.needsActionList.priority.low': 'low',
        'common.needsActionList.dueDate.today': 'Today',
        'common.needsActionList.dueDate.tomorrow': 'Tomorrow',
        'common.needsActionList.dueDate.hoursAgo': '{{count}} hours ago',
        'common.needsActionList.dueDate.dayAgo': '{{count}} day ago',
        'common.needsActionList.types.server': 'Server',
        'common.needsActionList.types.billing': 'Billing',
        'common.needsActionList.types.security': 'Security',
        'common.needsActionList.types.support': 'Support',
        'common.needsActionList.items.serverMaintenance.title': 'Critical server maintenance required',
        'common.needsActionList.items.serverMaintenance.assignee': 'John Doe',
        'common.needsActionList.items.paymentOverdue.title': 'Customer payment overdue',
        'common.needsActionList.items.paymentOverdue.assignee': 'Jane Smith',
        'common.needsActionList.items.securityAudit.title': 'Security compliance audit',
        'common.needsActionList.items.securityAudit.assignee': 'Mike Johnson',
        'common.needsActionList.items.supportEscalation.title': 'Support ticket escalation',
        'common.needsActionList.items.supportEscalation.assignee': 'Sarah Wilson',
        'common.tasksOverview.title': 'Tasks Overview',
        'common.tasksOverview.completed': 'Completed',
        'common.tasksOverview.completedPercentage': '{{percent}}% of total',
        'common.tasksOverview.inProgress': 'In Progress',
        'common.tasksOverview.inProgressDescription': 'Active tasks',
        'common.tasksOverview.overdue': 'Overdue',
        'common.tasksOverview.overdueDescription': 'Need attention',
        'common.tasksOverview.pending': 'Pending',
        'common.tasksOverview.pendingDescription': 'Awaiting start',
        'common.tasksOverview.overallProgress': 'Overall Progress',
        'common.tasksOverview.totalTasks': 'Total Tasks: {{count}}',
        'common.employeeEntryChart.title': 'Employee Entry Chart',
        'common.employeeEntryChart.totalStaff': 'Total Staff',
        'common.employeeEntryChart.totalStaffDescription': 'Active employees',
        'common.employeeEntryChart.monthlyGrowth': 'Monthly Growth',
        'common.employeeEntryChart.monthlyGrowthDescription': 'Net this month',
        'common.employeeEntryChart.avgEntry': 'Avg Entry',
        'common.employeeEntryChart.avgEntryDescription': 'Per month',
        'common.employeeEntryChart.entryExitChartTitle': 'Employee Entry/Exit Chart',
        'common.employeeEntryChart.entryExitChartSubtitle': 'Interactive timeline visualization',
        'common.employeeEntryChart.recentActivity': 'Recent Activity',
        'common.employeeEntryChart.net': 'Net: {{value}}',
        'common.employeeEntryChart.months.jan': 'Jan',
        'common.employeeEntryChart.months.feb': 'Feb',
        'common.employeeEntryChart.months.mar': 'Mar',
        'common.employeeEntryChart.months.apr': 'Apr',
        'common.employeeEntryChart.months.may': 'May',
        'common.employeeEntryChart.months.jun': 'Jun',
        'common.extendedContentArea.title': 'Extended Content Area',
        'common.extendedContentArea.itemsShown': '{{shown}} of {{total}} items shown',
        'common.extendedContentArea.viewAllUpdates': 'View all updates →',
        'common.extendedContentArea.contentTypes.systemAlert': 'System Alert',
        'common.extendedContentArea.contentTypes.performanceReport': 'Performance Report',
        'common.extendedContentArea.contentTypes.documentation': 'Documentation',
        'common.extendedContentArea.systemAlert.title': 'Server maintenance scheduled',
        'common.extendedContentArea.systemAlert.description': 'Planned downtime for primary servers on Sunday 2:00 AM - 4:00 AM EST',
        'common.extendedContentArea.performanceReport.title': 'Monthly performance metrics available',
        'common.extendedContentArea.performanceReport.description': 'View detailed analytics for customer satisfaction and system uptime',
        'common.extendedContentArea.documentation.title': 'New compliance guidelines published',
        'common.extendedContentArea.documentation.description': 'Updated security protocols and data handling procedures are now available',
        'common.extendedContentArea.timeAgo.hoursAgo': '{{count}} hours ago',
        'common.extendedContentArea.timeAgo.dayAgo': '{{count}} day ago',
        'common.employeesList.title': 'Employees List',
        'common.employeesList.onlineCount': '{{count}}/{{total}} online',
        'common.employeesList.viewAllEmployees': 'View all employees →',
        'common.employeesList.status.online': 'online',
        'common.employeesList.status.away': 'away',
        'common.employeesList.status.offline': 'offline',
        'common.employeesList.timeAgo.minAgo': '{{count}} min ago',
        'common.employeesList.timeAgo.hoursAgo': '{{count}} hours ago',
        'common.employeesList.employees.johnSmith.name': 'John Smith',
        'common.employeesList.employees.johnSmith.role': 'System Administrator',
        'common.employeesList.employees.johnSmith.department': 'IT Operations',
        'common.employeesList.employees.sarahJohnson.name': 'Sarah Johnson',
        'common.employeesList.employees.sarahJohnson.role': 'Customer Support Lead',
        'common.employeesList.employees.sarahJohnson.department': 'Support',
        'common.employeesList.employees.mikeChen.name': 'Mike Chen',
        'common.employeesList.employees.mikeChen.role': 'Security Analyst',
        'common.employeesList.employees.mikeChen.department': 'Security',
        'common.employeesList.employees.emilyDavis.name': 'Emily Davis',
        'common.employeesList.employees.emilyDavis.role': 'Billing Specialist',
        'common.employeesList.employees.emilyDavis.department': 'Finance',
        'common.employeesList.employees.robertWilson.name': 'Robert Wilson',
        'common.employeesList.employees.robertWilson.role': 'DevOps Engineer',
        'common.employeesList.employees.robertWilson.department': 'Engineering'
      }
      let result = translations[key] || key
      
      // Handle interpolations for i18n (e.g., {{count}}, {{value}})
      if (options && typeof result === 'string') {
        Object.keys(options).forEach(optionKey => {
          const regex = new RegExp(`{{${optionKey}}}`, 'g')
          result = result.replace(regex, options[optionKey])
        })
      }
      
      return result
    },
    i18n: {
      language: 'en',
      changeLanguage: vi.fn()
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