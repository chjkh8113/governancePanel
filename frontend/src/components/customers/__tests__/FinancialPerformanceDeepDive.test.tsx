import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import FinancialPerformanceDeepDive from '../FinancialPerformanceDeepDive'
import { Customer, FinancialData, CustomerMetrics } from '../../../services/mockTopCustomersData'

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: Record<string, unknown>) => {
      if (options && 'count' in options) {
        return `${key} ${options.count}`
      }
      if (options && 'rate' in options) {
        return `${key} ${options.rate}`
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

const mockFinancial: FinancialData[] = [
  {
    customerId: 'CUST0001',
    revenueHistory: [
      { month: '2024-01', revenue: 50000, profit: 15000 },
      { month: '2024-02', revenue: 52000, profit: 16000 },
      { month: '2024-03', revenue: 48000, profit: 14000 }
    ],
    costs: {
      total: 35000,
      infrastructure: 20000,
      support: 10000,
      sales: 5000
    },
    paymentBehavior: {
      avgDaysToPayment: 25,
      latePaymentRate: 0.05,
      preferredPaymentMethod: 'ACH Transfer'
    },
    creditLimit: 100000,
    creditUtilization: 0.45,
    outstandingBalance: 45000
  },
  {
    customerId: 'CUST0002',
    revenueHistory: [
      { month: '2024-01', revenue: 30000, profit: 10000 },
      { month: '2024-02', revenue: 32000, profit: 11000 },
      { month: '2024-03', revenue: 31000, profit: 10500 }
    ],
    costs: {
      total: 20000,
      infrastructure: 12000,
      support: 5000,
      sales: 3000
    },
    paymentBehavior: {
      avgDaysToPayment: 15,
      latePaymentRate: 0,
      preferredPaymentMethod: 'Credit Card'
    },
    creditLimit: 50000,
    creditUtilization: 0.2,
    outstandingBalance: 10000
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
    growthRate3Months: 5,
    growthRate6Months: 8,
    growthRate12Months: 12,
    profitMargin: 30,
    vsCompanyAverage: {
      revenue: 20,
      profitMargin: 5,
      growthRate: 3
    },
    trend: [45000, 46000, 47000, 48000, 49000, 50000]
  },
  {
    customerId: 'CUST0002',
    monthlyRecurringRevenue: 31000,
    annualRecurringRevenue: 372000,
    lifetimeValue: 744000,
    averageRevenuePerService: 7750,
    paymentReliabilityScore: 100,
    growthRate3Months: 3,
    growthRate6Months: 5,
    growthRate12Months: 8,
    profitMargin: 35,
    vsCompanyAverage: {
      revenue: -5,
      profitMargin: 10,
      growthRate: -2
    },
    trend: [28000, 29000, 30000, 30500, 31000, 31000]
  }
]

describe('FinancialPerformanceDeepDive', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    customers: mockCustomers,
    financial: mockFinancial,
    metrics: mockMetrics,
    isLoading: false
  }

  it('renders loading state', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} isLoading={true} />)
    
    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument()
  })

  it('renders component with title and controls', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.financial.title')).toBeInTheDocument()
    expect(screen.getAllByRole('combobox')).toHaveLength(3) // customer, time range, view mode
    expect(screen.getByRole('button')).toBeInTheDocument() // export button
  })

  it('displays financial overview with key metrics', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    // Should display overview metrics
    expect(screen.getByText('topCustomers.financial.totalRevenue')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.totalProfit')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.totalCosts')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.outstanding')).toBeInTheDocument()
  })

  it('calculates total revenue correctly', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    // Total revenue: (50000+52000+48000) + (30000+32000+31000) = 243000
    // Look for the revenue value in the first metric card
    const revenueCard = screen.getByText('topCustomers.financial.totalRevenue').parentElement
    expect(revenueCard).toHaveTextContent('$243,000')
  })

  it('calculates total profit correctly', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    // Total profit: (15000+16000+14000) + (10000+11000+10500) = 76500
    const profitCard = screen.getByText('topCustomers.financial.totalProfit').parentElement
    expect(profitCard).toHaveTextContent('$76,500')
  })

  it('switches between different view modes', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    
    // Switch to revenue view
    fireEvent.change(viewModeSelect, { target: { value: 'revenue' } })
    expect(screen.getByText('topCustomers.financial.revenueTrends')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.topRevenueCustomers')).toBeInTheDocument()
    
    // Switch to costs view
    fireEvent.change(viewModeSelect, { target: { value: 'costs' } })
    expect(screen.getByText('topCustomers.financial.costBreakdown')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.costEfficiency')).toBeInTheDocument()
    
    // Switch to payment view
    fireEvent.change(viewModeSelect, { target: { value: 'payment' } })
    expect(screen.getByText('topCustomers.financial.paymentMethods')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.paymentBehavior')).toBeInTheDocument()
  })

  it('filters by customer selection', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const customerSelect = screen.getAllByRole('combobox')[0]
    
    // Select TechCorp Solutions
    fireEvent.change(customerSelect, { target: { value: 'CUST0001' } })
    
    // Should only show TechCorp's revenue (150K)
    const revenueCard = screen.getByText('topCustomers.financial.totalRevenue').parentElement
    expect(revenueCard).toHaveTextContent('$150,000')
    expect(revenueCard).not.toHaveTextContent('$243,000')
  })

  it('changes time range filter', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const timeRangeSelect = screen.getAllByRole('combobox')[1]
    
    // Default is 12 months
    expect(timeRangeSelect).toHaveValue('12months')
    
    // Change to 3 months
    fireEvent.change(timeRangeSelect, { target: { value: '3months' } })
    expect(timeRangeSelect).toHaveValue('3months')
  })

  it('displays revenue vs cost chart in overview', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    // Should show revenue vs cost section
    expect(screen.getByText('topCustomers.financial.revenueVsCost')).toBeInTheDocument()
    
    // Should show month labels - we have Jan, Feb, Mar in the data
    const monthLabels = screen.getAllByText(/Jan|Feb|Mar/)
    expect(monthLabels.length).toBeGreaterThan(0)
  })

  it('displays payment insights', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    // Should show average payment time
    expect(screen.getByText('topCustomers.financial.avgPaymentTime')).toBeInTheDocument()
    expect(screen.getByText('20 topCustomers.financial.days')).toBeInTheDocument() // avg of 25 and 15
    
    // Should show credit utilization
    expect(screen.getByText('topCustomers.financial.creditUtilization')).toBeInTheDocument()
  })

  it('shows cost breakdown in costs view', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'costs' } })
    
    // Should show cost categories
    expect(screen.getByText('topCustomers.financial.costs.infrastructure')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.costs.support')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.financial.costs.sales')).toBeInTheDocument()
  })

  it('displays payment methods distribution', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'payment' } })
    
    // Should show payment methods
    expect(screen.getByText('ACH Transfer')).toBeInTheDocument()
    expect(screen.getByText('Credit Card')).toBeInTheDocument()
  })

  it('displays payment behavior table', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'payment' } })
    
    // Should show customer names in table (will appear multiple times)
    const techCorpElements = screen.getAllByText('TechCorp Solutions')
    expect(techCorpElements.length).toBeGreaterThan(0)
    
    const globalFinanceElements = screen.getAllByText('Global Finance Inc')
    expect(globalFinanceElements.length).toBeGreaterThan(0)
    
    // Should show payment times
    expect(screen.getByText('25 days')).toBeInTheDocument()
    expect(screen.getByText('15 days')).toBeInTheDocument()
  })

  it('shows late payment alert when applicable', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'payment' } })
    
    // Should show late payment alert (TechCorp has 5% late payment rate)
    expect(screen.getByText('topCustomers.financial.latePaymentAlert 1')).toBeInTheDocument()
  })

  it('displays top revenue customers in revenue view', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'revenue' } })
    
    // Should show ranked customers
    expect(screen.getByText('1.')).toBeInTheDocument()
    expect(screen.getByText('2.')).toBeInTheDocument()
    
    // TechCorp should be first (higher revenue)
    const firstCustomer = screen.getByText('1.').parentElement?.parentElement
    expect(firstCustomer).toHaveTextContent('TechCorp Solutions')
  })

  it('shows cost efficiency analysis', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'costs' } })
    
    // Should show cost efficiency section
    expect(screen.getByText('topCustomers.financial.costEfficiency')).toBeInTheDocument()
    
    // Should show customer names with efficiency bars (will appear multiple times)
    const techCorpElements = screen.getAllByText('TechCorp Solutions')
    expect(techCorpElements.length).toBeGreaterThan(0)
    
    const globalFinanceElements = screen.getAllByText('Global Finance Inc')
    expect(globalFinanceElements.length).toBeGreaterThan(0)
  })

  it('displays info footer message', () => {
    render(<FinancialPerformanceDeepDive {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.financial.infoMessage')).toBeInTheDocument()
  })
})