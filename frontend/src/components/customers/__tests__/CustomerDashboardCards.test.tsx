import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import CustomerDashboardCards from '../CustomerDashboardCards'
import { Customer, CustomerMetrics, CustomerHealth } from '../../../services/mockTopCustomersData'

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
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
    contractStatus: 'expiring',
    contractEndDate: '2024-02-28'
  }
]

const mockMetrics: CustomerMetrics[] = [
  {
    customerId: 'CUST0001',
    monthlyRecurringRevenue: 50000,
    annualRecurringRevenue: 600000,
    lifetimeValue: 1800000,
    averageRevenuePerService: 10000,
    paymentReliabilityScore: 95,
    growthRate3Months: 15,
    growthRate6Months: 12,
    growthRate12Months: 10,
    profitMargin: 35,
    vsCompanyAverage: {
      revenue: 20,
      profitMargin: 5,
      growthRate: 3
    },
    trend: [45000, 46000, 47000, 48000, 49000, 50000]
  },
  {
    customerId: 'CUST0002',
    monthlyRecurringRevenue: 75000,
    annualRecurringRevenue: 900000,
    lifetimeValue: 1800000,
    averageRevenuePerService: 15000,
    paymentReliabilityScore: 90,
    growthRate3Months: -5,
    growthRate6Months: -3,
    growthRate12Months: 2,
    profitMargin: 25,
    vsCompanyAverage: {
      revenue: 50,
      profitMargin: -5,
      growthRate: -10
    },
    trend: [80000, 79000, 78000, 77000, 76000, 75000]
  }
]

const mockHealth: CustomerHealth[] = [
  {
    customerId: 'CUST0001',
    overallScore: 87,
    scoreCategory: 'excellent',
    components: {
      paymentHistory: 95,
      serviceUtilization: 85,
      supportSatisfaction: 90,
      portalEngagement: 80,
      contractRenewalProbability: 85
    },
    riskIndicators: {
      hasLatePayments: false,
      decreasedUsage: false,
      highSupportTickets: false,
      lowEngagement: false,
      contractExpiringSoon: false
    },
    churnPredictionScore: 13,
    alerts: []
  },
  {
    customerId: 'CUST0002',
    overallScore: 68,
    scoreCategory: 'warning',
    components: {
      paymentHistory: 70,
      serviceUtilization: 65,
      supportSatisfaction: 75,
      portalEngagement: 60,
      contractRenewalProbability: 70
    },
    riskIndicators: {
      hasLatePayments: false,
      decreasedUsage: true,
      highSupportTickets: false,
      lowEngagement: true,
      contractExpiringSoon: true
    },
    churnPredictionScore: 45,
    alerts: ['Contract expires in 30 days']
  }
]

describe('CustomerDashboardCards', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    customers: mockCustomers,
    metrics: mockMetrics,
    health: mockHealth,
    isLoading: false
  }

  it('renders loading state', () => {
    render(<CustomerDashboardCards {...defaultProps} isLoading={true} />)
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('renders customer cards with correct information', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Check first customer
    expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument()
    expect(screen.getByText('$50K')).toBeInTheDocument()
    expect(screen.getByText('87')).toBeInTheDocument()
    
    // Check second customer
    expect(screen.getByText('Global Finance Inc')).toBeInTheDocument()
    expect(screen.getByText('$75K')).toBeInTheDocument()
    expect(screen.getByText('68')).toBeInTheDocument()
  })

  it('displays correct health score indicators', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Health scores are displayed as numbers
    expect(screen.getByText('87')).toBeInTheDocument()
    expect(screen.getByText('68')).toBeInTheDocument()
  })

  it('shows contract status badges', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.contractStatus.active')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.contractStatus.expiring')).toBeInTheDocument()
  })

  it('displays growth indicators correctly', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Growth indicators are shown as icons (TrendingUp/TrendingDown)
    // Since we're testing with mock data that has positive and negative growth
    const cards = screen.getAllByTestId('customer-card')
    expect(cards).toHaveLength(2)
  })

  it('sorts customers when sort option is changed', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Default sort is by revenue, so Global Finance Inc (75000) should be first
    let cards = screen.getAllByTestId('customer-card')
    expect(cards[0]).toHaveTextContent('Global Finance Inc')
    expect(cards[1]).toHaveTextContent('TechCorp Solutions')
    
    // Sort by health score
    const sortSelect = screen.getByText('topCustomers.cards.sortBy:').nextElementSibling as HTMLSelectElement
    fireEvent.change(sortSelect, { target: { value: 'health' } })
    
    // After sorting by health, TechCorp Solutions (87) should be first
    cards = screen.getAllByTestId('customer-card')
    expect(cards[0]).toHaveTextContent('TechCorp Solutions')
    expect(cards[1]).toHaveTextContent('Global Finance Inc')
  })

  it('displays correct customer count', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Should display both customers
    const cards = screen.getAllByTestId('customer-card')
    expect(cards).toHaveLength(2)
  })

  it('shows contact details on hover', async () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // TechCorp Solutions is the second card after default revenue sorting
    const cards = screen.getAllByTestId('customer-card')
    const techCorpCard = cards[1] // TechCorp is second after sorting by revenue
    fireEvent.mouseEnter(techCorpCard)
    
    // Contact details should be visible
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('CEO')).toBeInTheDocument()
  })

  it('displays action buttons on hover', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    const cards = screen.getAllByTestId('customer-card')
    const techCorpCard = cards[1] // TechCorp is second after sorting by revenue
    fireEvent.mouseEnter(techCorpCard)
    
    // Action buttons should be visible
    expect(screen.getByText('topCustomers.cards.call')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.cards.email')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.cards.view')).toBeInTheDocument()
  })

  it('displays contract expiry warning for expiring contracts', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Global Finance Inc has expiring contract
    expect(screen.getByText(/topCustomers.cards.expiresOn/)).toBeInTheDocument()
  })

  it('handles empty customer list', () => {
    render(<CustomerDashboardCards {...defaultProps} customers={[]} metrics={[]} health={[]} />)
    
    // Should still show the component structure even with no customers
    expect(screen.getByText('topCustomers.cards.title')).toBeInTheDocument()
    expect(screen.queryAllByTestId('customer-card')).toHaveLength(0)
  })

  it('applies correct segment labels', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Check segment labels
    expect(screen.getByText('topCustomers.segments.technology')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.segments.finance')).toBeInTheDocument()
  })

  it('displays account age correctly', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Check that tenure is displayed for each customer
    const tenureLabels = screen.getAllByText('topCustomers.cards.tenure:')
    expect(tenureLabels).toHaveLength(2) // Two customers
  })

  it('displays summary statistics', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Check summary stats
    expect(screen.getByText('topCustomers.cards.excellentHealth')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.cards.expiringContracts')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.cards.highGrowth')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.cards.totalRevenue')).toBeInTheDocument()
  })
})