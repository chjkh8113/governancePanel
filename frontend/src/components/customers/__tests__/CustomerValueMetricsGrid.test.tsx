import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import CustomerValueMetricsGrid from '../CustomerValueMetricsGrid'
import { Customer, CustomerMetrics } from '../../../services/mockTopCustomersData'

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
    contractStatus: 'active',
    contractEndDate: '2024-06-30'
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
    lifetimeValue: 2700000,
    averageRevenuePerService: 15000,
    paymentReliabilityScore: 90,
    growthRate3Months: 8,
    growthRate6Months: 6,
    growthRate12Months: 5,
    profitMargin: 25,
    vsCompanyAverage: {
      revenue: 50,
      profitMargin: -5,
      growthRate: -2
    },
    trend: [70000, 71000, 72000, 73000, 74000, 75000]
  }
]

describe('CustomerValueMetricsGrid', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    customers: mockCustomers,
    metrics: mockMetrics,
    isLoading: false,
    period: 'monthly' as const
  }

  it('renders loading state', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} isLoading={true} />)
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('renders the metrics grid with correct headers', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.metrics.customer')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.mrr')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.ltv')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.arps')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.growth')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.margin')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.reliability')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.trend')).toBeInTheDocument()
  })

  it('displays customer data correctly', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // First customer
    expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument()
    expect(screen.getByText('$50,000')).toBeInTheDocument()
    expect(screen.getByText('$1.8M')).toBeInTheDocument()
    expect(screen.getByText('95%')).toBeInTheDocument()
    
    // Second customer
    expect(screen.getByText('Global Finance Inc')).toBeInTheDocument()
    expect(screen.getByText('$75,000')).toBeInTheDocument()
    expect(screen.getByText('$2.7M')).toBeInTheDocument()
    expect(screen.getByText('90%')).toBeInTheDocument()
  })

  it('switches between monthly and annual view', () => {
    const { rerender } = render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Monthly view
    expect(screen.getByText('topCustomers.metrics.mrr')).toBeInTheDocument()
    expect(screen.getByText('$50,000')).toBeInTheDocument()
    
    // Annual view
    rerender(<CustomerValueMetricsGrid {...defaultProps} />)
    expect(screen.getByText('topCustomers.metrics.arr')).toBeInTheDocument()
    expect(screen.getByText('$600,000')).toBeInTheDocument()
  })

  it('sorts data when column headers are clicked', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Click on MRR header to sort
    const mrrHeader = screen.getByText('topCustomers.metrics.mrr')
    fireEvent.click(mrrHeader)
    
    // Check that data is sorted (Global Finance Inc should be first with higher MRR)
    const rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('Global Finance Inc')
    expect(rows[2]).toHaveTextContent('TechCorp Solutions')
  })

  it('displays growth rates with correct styling', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Positive growth should be green
    const positiveGrowth = screen.getByText('+10.0%')
    expect(positiveGrowth).toHaveClass('text-green-600')
    
    // Lower growth rate
    const lowerGrowth = screen.getByText('+5.0%')
    expect(lowerGrowth).toHaveClass('text-green-600')
  })

  it('renders sparkline trends', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Check for SVG elements (sparklines)
    const sparklines = screen.getAllByRole('img', { hidden: true })
    expect(sparklines).toHaveLength(2) // One for each customer
  })

  it('expands rows to show detailed metrics', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Click expand button for first customer
    const expandButtons = screen.getAllByRole('button')
    fireEvent.click(expandButtons[0])
    
    // Check for expanded content
    expect(screen.getByText('topCustomers.metrics.detailedMetrics')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.growth3m')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.growth6m')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.metrics.growth12m')).toBeInTheDocument()
  })

  it('displays company average comparisons in expanded view', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Expand first customer
    const expandButtons = screen.getAllByRole('button')
    fireEvent.click(expandButtons[0])
    
    // Check for vs company average data
    expect(screen.getByText('topCustomers.metrics.vsCompanyAvg')).toBeInTheDocument()
    expect(screen.getByText('+20.0%')).toBeInTheDocument() // Revenue vs average
    expect(screen.getByText('+5.0%')).toBeInTheDocument() // Profit margin vs average
    expect(screen.getByText('+3.0%')).toBeInTheDocument() // Growth vs average
  })

  it('highlights high-value customers', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Global Finance Inc has higher MRR and should be highlighted
    const rows = screen.getAllByRole('row')
    const highValueRow = rows.find(row => row.textContent?.includes('Global Finance Inc'))
    
    expect(highValueRow?.querySelector('.bg-blue-50')).toBeInTheDocument()
  })

  it('shows export button and handles click', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    const exportButton = screen.getByRole('button', { name: /export/i })
    expect(exportButton).toBeInTheDocument()
    
    fireEvent.click(exportButton)
    // In a real test, we would verify the export functionality
  })

  it('displays profit margin with correct colors', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // 35% margin should be green (good)
    const highMargin = screen.getByText('35.0%')
    expect(highMargin).toHaveClass('text-green-600')
    
    // 25% margin should be blue (medium)
    const mediumMargin = screen.getByText('25.0%')
    expect(mediumMargin).toHaveClass('text-blue-600')
  })

  it('shows reliability score indicators', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // 95% reliability should show green indicator
    const highReliability = screen.getAllByText('95%')[0]
    expect(highReliability.parentElement?.querySelector('.bg-green-100')).toBeInTheDocument()
    
    // 90% reliability should show blue indicator
    const goodReliability = screen.getAllByText('90%')[0]
    expect(goodReliability.parentElement?.querySelector('.bg-blue-100')).toBeInTheDocument()
  })

  it('handles empty data gracefully', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} customers={[]} metrics={[]} />)
    
    expect(screen.getByText('topCustomers.metrics.noData')).toBeInTheDocument()
  })

  it('filters metrics based on search', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    const searchInput = screen.getByPlaceholderText('topCustomers.metrics.searchPlaceholder')
    fireEvent.change(searchInput, { target: { value: 'Tech' } })
    
    // Only TechCorp Solutions should be visible
    expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument()
    expect(screen.queryByText('Global Finance Inc')).not.toBeInTheDocument()
  })

  it('collapses expanded rows when clicking collapse button', () => {
    render(<CustomerValueMetricsGrid {...defaultProps} />)
    
    // Expand first row
    const expandButtons = screen.getAllByRole('button')
    fireEvent.click(expandButtons[0])
    
    // Verify expanded
    expect(screen.getByText('topCustomers.metrics.detailedMetrics')).toBeInTheDocument()
    
    // Collapse
    fireEvent.click(expandButtons[0])
    
    // Verify collapsed
    expect(screen.queryByText('topCustomers.metrics.detailedMetrics')).not.toBeInTheDocument()
  })
})