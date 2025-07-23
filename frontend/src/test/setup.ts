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
    t: (key: string, _options?: Record<string, unknown>) => {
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
        'common.status.failed': 'Failed to connect to backend'
      }
      return translations[key] || key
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