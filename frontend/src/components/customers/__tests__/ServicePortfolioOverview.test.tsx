import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ServicePortfolioOverview from '../ServicePortfolioOverview'
import { Customer, CustomerService } from '../../../services/mockTopCustomersData'

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: Record<string, unknown>) => {
      if (options && 'count' in options) {
        return `${key} ${options.count}`
      }
      return key
    },
    i18n: {
      language: 'en',
      changeLanguage: vi.fn(),
      dir: () => 'ltr'
    }
  })
}))

const mockCustomers: Customer[] = [
  {
    id: 'CUST0001',
    name: 'TechCorp Solutions',
    logo: 'https://example.com/logo1.png',
    segment: 'technology',
    accountAge: 36,
    primaryContact: {
      name: 'John Doe',
      email: 'john@techcorp.com',
      phone: '+1234567890',
      position: 'CEO'
    },
    contractStatus: 'active',
    contractEndDate: '2024-12-31'
  },
  {
    id: 'CUST0002',
    name: 'Global Finance Inc',
    logo: 'https://example.com/logo2.png',
    segment: 'finance',
    accountAge: 24,
    primaryContact: {
      name: 'Jane Smith',
      email: 'jane@globalfinance.com',
      phone: '+1234567891',
      position: 'CTO'
    },
    contractStatus: 'active',
    contractEndDate: '2024-06-30'
  }
]

const mockServices: Record<string, CustomerService[]> = {
  'CUST0001': [
    {
      serviceId: 'SRV001',
      serviceName: 'Enterprise VPS',
      serviceType: 'vps',
      status: 'active',
      monthlyRevenue: 5000,
      startDate: '2022-01-01',
      resourceUsage: {
        current: 80,
        limit: 100,
        unit: 'GB'
      },
      performanceScore: 95,
      growthPotential: 'high'
    },
    {
      serviceId: 'SRV002',
      serviceName: 'Cloud Storage Pro',
      serviceType: 'storage',
      status: 'active',
      monthlyRevenue: 2000,
      startDate: '2022-03-01',
      resourceUsage: {
        current: 500,
        limit: 1000,
        unit: 'TB'
      },
      performanceScore: 88,
      growthPotential: 'medium'
    },
    {
      serviceId: 'SRV003',
      serviceName: 'Backup Solution',
      serviceType: 'backup',
      status: 'suspended',
      monthlyRevenue: 1000,
      startDate: '2022-06-01',
      resourceUsage: {
        current: 200,
        limit: 250,
        unit: 'TB'
      },
      performanceScore: 75,
      growthPotential: 'low'
    }
  ],
  'CUST0002': [
    {
      serviceId: 'SRV004',
      serviceName: 'Network CDN',
      serviceType: 'networking',
      status: 'active',
      monthlyRevenue: 3000,
      startDate: '2023-01-01',
      resourceUsage: {
        current: 750,
        limit: 1000,
        unit: 'TB'
      },
      performanceScore: 92,
      growthPotential: 'high'
    },
    {
      serviceId: 'SRV005',
      serviceName: 'Managed Hosting',
      serviceType: 'managed',
      status: 'active',
      monthlyRevenue: 4000,
      startDate: '2023-02-01',
      resourceUsage: {
        current: 90,
        limit: 100,
        unit: 'Servers'
      },
      performanceScore: 45,
      growthPotential: 'medium'
    }
  ]
}

describe('ServicePortfolioOverview', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    customers: mockCustomers,
    services: mockServices,
    isLoading: false
  }

  it('renders loading state', () => {
    render(<ServicePortfolioOverview {...defaultProps} isLoading={true} />)
    
    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument()
  })

  it('renders component with title and controls', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.portfolio.title')).toBeInTheDocument()
    expect(screen.getAllByRole('combobox')).toHaveLength(3) // customer, service type, view mode
    expect(screen.getByRole('checkbox')).toBeInTheDocument() // active only toggle
  })

  it('displays summary statistics', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    // Total services: 5
    expect(screen.getByText('topCustomers.portfolio.totalServices')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
    
    // Active services: 4 (one is suspended)
    expect(screen.getByText('topCustomers.portfolio.activeServices')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
  })

  it('calculates total revenue correctly', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    // Total revenue: 5000 + 2000 + 1000 + 3000 + 4000 = 15000
    expect(screen.getByText('topCustomers.portfolio.totalRevenue')).toBeInTheDocument()
    expect(screen.getByText('$15,000')).toBeInTheDocument()
  })

  it('displays average performance score', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    // Average performance: (95 + 88 + 75 + 92 + 45) / 5 = 79
    expect(screen.getByText('topCustomers.portfolio.avgPerformance')).toBeInTheDocument()
    expect(screen.getByText('79%')).toBeInTheDocument()
  })

  it('counts high growth services', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    // High growth count: 2 (SRV001 and SRV004)
    expect(screen.getByText('topCustomers.portfolio.highGrowth')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('filters by customer selection', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const customerSelect = screen.getAllByRole('combobox')[0]
    
    // Select TechCorp Solutions
    fireEvent.change(customerSelect, { target: { value: 'CUST0001' } })
    
    // Should only show 3 services
    const totalServicesElement = screen.getByText('topCustomers.portfolio.totalServices').parentElement
    expect(totalServicesElement).toHaveTextContent('3')
  })

  it('filters by service type', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const serviceTypeSelect = screen.getAllByRole('combobox')[1]
    
    // Filter by VPS
    fireEvent.change(serviceTypeSelect, { target: { value: 'vps' } })
    
    // Should only show 1 service in total services count
    const totalServicesElement = screen.getByText('topCustomers.portfolio.totalServices').parentElement
    expect(totalServicesElement).toHaveTextContent('1')
  })

  it('filters active services only', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const activeOnlyCheckbox = screen.getByRole('checkbox')
    
    // Check active only
    fireEvent.click(activeOnlyCheckbox)
    
    // Should show 4 services (excluding suspended one)
    const totalServicesElement = screen.getByText('topCustomers.portfolio.totalServices').parentElement
    expect(totalServicesElement).toHaveTextContent('4')
  })

  it('switches between view modes', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    
    // Default is grid view
    expect(screen.getAllByText('topCustomers.portfolio.avgUtilization').length).toBeGreaterThan(0)
    
    // Switch to list view
    fireEvent.change(viewModeSelect, { target: { value: 'list' } })
    expect(screen.getByRole('table')).toBeInTheDocument()
    
    // Switch to performance view
    fireEvent.change(viewModeSelect, { target: { value: 'performance' } })
    expect(screen.getByText('topCustomers.portfolio.performance.excellent')).toBeInTheDocument()
    
    // Switch to utilization view
    fireEvent.change(viewModeSelect, { target: { value: 'utilization' } })
    expect(screen.getByText('topCustomers.portfolio.utilizationByType')).toBeInTheDocument()
  })

  it('displays service type cards in grid view', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    // Should show all service types (they appear in both select options and service cards)
    expect(screen.getAllByText('topCustomers.services.vps').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.services.storage').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.services.networking').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.services.backup').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.services.managed').length).toBeGreaterThan(0)
  })

  it('displays services in table format in list view', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'list' } })
    
    // Check table headers
    expect(screen.getByText('topCustomers.portfolio.customer')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.portfolio.service')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.portfolio.type')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.portfolio.status')).toBeInTheDocument()
    
    // Check service names
    expect(screen.getByText('Enterprise VPS')).toBeInTheDocument()
    expect(screen.getByText('Cloud Storage Pro')).toBeInTheDocument()
  })

  it('displays performance distribution in performance view', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'performance' } })
    
    // Should show performance groups
    expect(screen.getByText('topCustomers.portfolio.performance.excellent')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.portfolio.performance.good')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.portfolio.performance.fair')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.portfolio.performance.poor')).toBeInTheDocument()
    
    // Should show counts: excellent=2 (95%, 92%), good=1 (88%), fair=1 (75%), poor=1 (45%)
    const excellentCard = screen.getByText('topCustomers.portfolio.performance.excellent').closest('.bg-green-50')
    expect(excellentCard).toHaveTextContent('2')
  })

  it('shows critical utilization alert when applicable', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'utilization' } })
    
    // Should show critical utilization alert (SRV003: 200/250=80%, SRV005: 90/100=90%)
    expect(screen.getByText((content) => content.startsWith('topCustomers.portfolio.criticalUtilization'))).toBeInTheDocument()
    expect(screen.getByText('topCustomers.portfolio.upgradeRecommended')).toBeInTheDocument()
  })

  it('displays utilization by service type', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'utilization' } })
    
    // Should show all service types with utilization bars
    expect(screen.getByText('topCustomers.portfolio.utilizationByType')).toBeInTheDocument()
    
    // VPS utilization should be 80%
    const vpsElements = screen.getAllByText('topCustomers.services.vps')
    const vpsInUtilization = vpsElements.find(el => el.closest('.flex-grow'))
    const vpsRow = vpsInUtilization?.parentElement?.parentElement
    expect(vpsRow).toHaveTextContent('80.0%')
  })

  it('shows top performing services', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'performance' } })
    
    expect(screen.getByText('topCustomers.portfolio.topPerforming')).toBeInTheDocument()
    
    // Enterprise VPS should be present (95% score)
    expect(screen.getByText('Enterprise VPS')).toBeInTheDocument()
  })

  it('displays growth potential badges', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'list' } })
    
    // Should show growth potential badges (multiple instances)
    const highBadges = screen.getAllByText('topCustomers.portfolio.growth.high')
    expect(highBadges.length).toBeGreaterThan(0)
    
    const mediumBadges = screen.getAllByText('topCustomers.portfolio.growth.medium')
    expect(mediumBadges.length).toBeGreaterThan(0)
    
    const lowBadges = screen.getAllByText('topCustomers.portfolio.growth.low')
    expect(lowBadges.length).toBeGreaterThan(0)
  })

  it('displays resource usage correctly', () => {
    render(<ServicePortfolioOverview {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'list' } })
    
    // Should show resource usage
    expect(screen.getByText('80/100')).toBeInTheDocument() // VPS
    expect(screen.getByText('500/1000')).toBeInTheDocument() // Storage
  })
})