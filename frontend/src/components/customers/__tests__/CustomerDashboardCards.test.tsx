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
    expect(screen.getByText('$50,000')).toBeInTheDocument()
    expect(screen.getByText('87%')).toBeInTheDocument()
    
    // Check second customer
    expect(screen.getByText('Global Finance Inc')).toBeInTheDocument()
    expect(screen.getByText('$75,000')).toBeInTheDocument()
    expect(screen.getByText('68%')).toBeInTheDocument()
  })

  it('displays correct health score indicators', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Excellent health score should have green indicator
    const excellentCard = screen.getByText('TechCorp Solutions').closest('.bg-white')
    expect(excellentCard).toHaveTextContent('topCustomers.health.excellent')
    
    // Fair health score should have amber indicator
    const fairCard = screen.getByText('Global Finance Inc').closest('.bg-white')
    expect(fairCard).toHaveTextContent('topCustomers.health.fair')
  })

  it('shows contract status badges', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.status.active')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.status.expiring')).toBeInTheDocument()
  })

  it('displays growth indicators correctly', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Positive growth should show up arrow
    const positiveGrowth = screen.getByText('+10.0%')
    expect(positiveGrowth).toHaveClass('text-green-600')
    
    // Negative growth should show down arrow
    const negativeGrowth = screen.getByText('-3.0%')
    expect(negativeGrowth).toHaveClass('text-red-600')
  })

  it('sorts customers when sort option is changed', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    const sortSelect = screen.getByLabelText(/sort/i)
    fireEvent.change(sortSelect, { target: { value: 'revenue' } })
    
    // After sorting by revenue, Global Finance Inc should appear first (75000 > 50000)
    const cards = screen.getAllByTestId('customer-card')
    expect(cards[0]).toHaveTextContent('Global Finance Inc')
    expect(cards[1]).toHaveTextContent('TechCorp Solutions')
  })

  it('filters customers based on minimum health score', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    const healthScoreSlider = screen.getByRole('slider')
    fireEvent.change(healthScoreSlider, { target: { value: '70' } })
    
    // Only TechCorp Solutions should be visible (health score 87 > 70)
    expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument()
    expect(screen.queryByText('Global Finance Inc')).not.toBeInTheDocument()
  })

  it('shows contact details on hover', async () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    const card = screen.getByText('TechCorp Solutions').closest('.bg-white')
    if (card) fireEvent.mouseEnter(card)
    
    // Contact details should be visible
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('CEO')).toBeInTheDocument()
    expect(screen.getByText('john@techcorp.com')).toBeInTheDocument()
  })

  it('displays action buttons on hover', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    const card = screen.getByText('TechCorp Solutions').closest('.bg-white')
    if (card) fireEvent.mouseEnter(card)
    
    // Action buttons should be visible
    expect(screen.getByRole('button', { name: /view details/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /contact/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /schedule meeting/i })).toBeInTheDocument()
  })

  it('displays alerts for customers with issues', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Global Finance Inc has alerts
    const alertCard = screen.getByText('Global Finance Inc').closest('.bg-white')
    expect(alertCard).toHaveTextContent('1')
    expect(alertCard?.querySelector('.bg-red-100')).toBeInTheDocument()
  })

  it('handles empty customer list', () => {
    render(<CustomerDashboardCards {...defaultProps} customers={[]} />)
    
    expect(screen.getByText('topCustomers.cards.noCustomers')).toBeInTheDocument()
  })

  it('applies correct segment colors', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Technology segment
    const techCard = screen.getByText('TechCorp Solutions').closest('.bg-white')
    expect(techCard?.querySelector('.bg-blue-100')).toBeInTheDocument()
    
    // Finance segment
    const financeCard = screen.getByText('Global Finance Inc').closest('.bg-white')
    expect(financeCard?.querySelector('.bg-emerald-100')).toBeInTheDocument()
  })

  it('displays account age correctly', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    expect(screen.getByText('3 topCustomers.years')).toBeInTheDocument() // 36 months
    expect(screen.getByText('2 topCustomers.years')).toBeInTheDocument() // 24 months
  })

  it('shows view mode toggle and switches between grid and list', () => {
    render(<CustomerDashboardCards {...defaultProps} />)
    
    // Grid view should be default
    expect(screen.getByTestId('grid-view')).toHaveClass('bg-blue-50')
    
    // Switch to list view
    const listViewButton = screen.getByTestId('list-view')
    fireEvent.click(listViewButton)
    
    expect(listViewButton).toHaveClass('bg-blue-50')
    expect(screen.getByTestId('grid-view')).not.toHaveClass('bg-blue-50')
  })
})