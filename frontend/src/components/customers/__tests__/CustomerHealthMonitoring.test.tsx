import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import CustomerHealthMonitoring from '../CustomerHealthMonitoring'
import { Customer, CustomerHealth } from '../../../services/mockTopCustomersData'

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
    contractStatus: 'expiring',
    contractEndDate: '2024-02-28'
  },
  {
    id: 'CUST0003',
    name: 'Healthcare Plus',
    logo: 'https://example.com/logo3.png',
    segment: 'healthcare',
    accountAge: 12,
    primaryContact: {
      name: 'Bob Johnson',
      email: 'bob@healthcareplus.com',
      phone: '+1234567892',
      position: 'CFO'
    },
    contractStatus: 'active',
    contractEndDate: '2024-08-15'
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
    overallScore: 45,
    scoreCategory: 'critical',
    components: {
      paymentHistory: 40,
      serviceUtilization: 35,
      supportSatisfaction: 50,
      portalEngagement: 60,
      contractRenewalProbability: 40
    },
    riskIndicators: {
      hasLatePayments: true,
      decreasedUsage: true,
      highSupportTickets: false,
      lowEngagement: true,
      contractExpiringSoon: true
    },
    churnPredictionScore: 75,
    alerts: ['Payment overdue by 30 days', 'Contract expires in 30 days']
  },
  {
    customerId: 'CUST0003',
    overallScore: 72,
    scoreCategory: 'good',
    components: {
      paymentHistory: 75,
      serviceUtilization: 70,
      supportSatisfaction: 72,
      portalEngagement: 68,
      contractRenewalProbability: 75
    },
    riskIndicators: {
      hasLatePayments: false,
      decreasedUsage: false,
      highSupportTickets: false,
      lowEngagement: false,
      contractExpiringSoon: false
    },
    churnPredictionScore: 25,
    alerts: []
  }
]

describe('CustomerHealthMonitoring', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    customers: mockCustomers,
    health: mockHealth,
    isLoading: false
  }

  it('renders loading state', () => {
    render(<CustomerHealthMonitoring {...defaultProps} isLoading={true} />)
    
    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument()
  })

  it('renders component with title and header', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.health.title')).toBeInTheDocument()
    expect(screen.getAllByRole('combobox')[0]).toBeInTheDocument()
  })

  it('displays overview cards with correct statistics', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Check overview card counts
    const cards = screen.getAllByRole('article')
    expect(cards[0]).toHaveTextContent('1') // excellent count
    expect(cards[0]).toHaveTextContent('topCustomers.health.excellent')
    expect(cards[1]).toHaveTextContent('1') // good count  
    expect(cards[2]).toHaveTextContent('0') // warning count
    expect(cards[3]).toHaveTextContent('1') // critical count
  })

  it('calculates and displays average health score', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Average score should be (87 + 45 + 72) / 3 = 68
    expect(screen.getByText('68.0')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.averageScore')).toBeInTheDocument()
  })

  it('switches between different view modes', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    
    // Switch to detailed view
    fireEvent.change(viewModeSelect, { target: { value: 'detailed' } })
    expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument()
    expect(screen.getByText('Global Finance Inc')).toBeInTheDocument()
    
    // Switch to risks view
    fireEvent.change(viewModeSelect, { target: { value: 'risks' } })
    expect(screen.getByText('topCustomers.health.atRiskCustomers 1')).toBeInTheDocument()
    
    // Switch to predictions view
    fireEvent.change(viewModeSelect, { target: { value: 'predictions' } })
    expect(screen.getByText('topCustomers.health.churnDistribution')).toBeInTheDocument()
  })

  it('filters customers by health status in detailed view', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to detailed view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'detailed' } })
    
    // Filter by excellent health
    const healthFilter = screen.getAllByRole('combobox')[1]
    fireEvent.change(healthFilter, { target: { value: 'excellent' } })
    
    expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument()
    expect(screen.queryByText('Global Finance Inc')).not.toBeInTheDocument()
    expect(screen.queryByText('Healthcare Plus')).not.toBeInTheDocument()
  })

  it('expands customer details on click in detailed view', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to detailed view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'detailed' } })
    
    // Click on a customer to expand
    const customerCard = screen.getByText('TechCorp Solutions').closest('.cursor-pointer')
    if (customerCard) fireEvent.click(customerCard)
    
    // Component scores should be visible
    expect(screen.getByText('topCustomers.health.componentScores')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.paymentHistory')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.serviceUtilization')).toBeInTheDocument()
  })

  it('displays risk indicators correctly', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to detailed view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'detailed' } })
    
    // Expand customer with risks
    const customerCard = screen.getByText('Global Finance Inc').closest('.cursor-pointer')
    if (customerCard) fireEvent.click(customerCard)
    
    // Risk indicators should be visible
    expect(screen.getByText('topCustomers.health.riskIndicators')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.latePayments')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.decreasedUsage')).toBeInTheDocument()
  })

  it('shows alerts for customers with issues', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to detailed view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'detailed' } })
    
    // Expand customer with alerts
    const customerCard = screen.getByText('Global Finance Inc').closest('.cursor-pointer')
    if (customerCard) fireEvent.click(customerCard)
    
    // Alerts should be visible
    expect(screen.getByText('topCustomers.health.alerts')).toBeInTheDocument()
    expect(screen.getByText('Payment overdue by 30 days')).toBeInTheDocument()
    expect(screen.getByText('Contract expires in 30 days')).toBeInTheDocument()
  })

  it('displays at-risk customers in risks view', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to risks view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'risks' } })
    
    // Only customers with churn score > 50 should appear
    expect(screen.getByText('Global Finance Inc')).toBeInTheDocument()
    expect(screen.queryByText('TechCorp Solutions')).not.toBeInTheDocument()
    
    // Churn probability should be displayed
    expect(screen.getByText('75%')).toBeInTheDocument()
  })

  it('shows risk factors for at-risk customers', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to risks view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'risks' } })
    
    // Risk factors should be highlighted
    expect(screen.getByText('topCustomers.health.riskFactors 4')).toBeInTheDocument()
  })

  it('displays churn prediction distribution in predictions view', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to predictions view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'predictions' } })
    
    // Check distribution labels
    expect(screen.getByText('topCustomers.health.veryLow (0-20%)')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.low (21-40%)')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.medium (41-60%)')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.high (61-80%)')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.veryHigh (81-100%)')).toBeInTheDocument()
  })

  it('displays trend analysis in predictions view', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to predictions view
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'predictions' } })
    
    // Trend sections should be visible
    expect(screen.getByText('topCustomers.health.trendAnalysis')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.improving')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.stable')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.health.declining')).toBeInTheDocument()
  })

  it('renders health gauge correctly', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to detailed view to see individual gauges
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'detailed' } })
    
    // Health scores should be displayed
    expect(screen.getByText('87')).toBeInTheDocument() // TechCorp
    expect(screen.getByText('45')).toBeInTheDocument() // Global Finance
    expect(screen.getByText('72')).toBeInTheDocument() // Healthcare Plus
  })

  it('applies correct color coding based on health scores', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Check overview cards have correct background colors
    const excellentCard = screen.getByText('topCustomers.health.excellent').closest('div')
    expect(excellentCard).toHaveClass('bg-green-50')
    
    const criticalCard = screen.getByText('topCustomers.health.critical').closest('div')
    expect(criticalCard).toHaveClass('bg-red-50')
  })

  it('displays component scores with progress bars', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    // Switch to detailed view and expand a customer
    const viewModeSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(viewModeSelect, { target: { value: 'detailed' } })
    
    const customerCard = screen.getByText('TechCorp Solutions').closest('.cursor-pointer')
    if (customerCard) fireEvent.click(customerCard)
    
    // Component scores should be visible with percentages
    expect(screen.getByText('95%')).toBeInTheDocument() // payment history
    expect(screen.getAllByText('85%').length).toBeGreaterThan(0) // service utilization (might appear multiple times)
    expect(screen.getByText('90%')).toBeInTheDocument() // support satisfaction
  })

  it('displays info footer message', () => {
    render(<CustomerHealthMonitoring {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.health.infoMessage')).toBeInTheDocument()
  })
})