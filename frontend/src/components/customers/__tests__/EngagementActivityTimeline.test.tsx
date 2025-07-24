import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import EngagementActivityTimeline from '../EngagementActivityTimeline'
import { Customer, CustomerEngagement, ActivityEvent } from '../../../services/mockTopCustomersData'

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

const mockEngagement: CustomerEngagement[] = [
  {
    customerId: 'CUST0001',
    portalVisitsLast30Days: 25,
    apiUsage: 1500,
    supportTickets: {
      total: 10,
      resolved: 8,
      avgResolutionTime: 2.5,
      satisfaction: 4.5
    },
    communications: {
      emailsSent: 20,
      emailsOpened: 15,
      meetingsScheduled: 3,
      lastContactDate: '2024-01-25'
    },
    lastLogin: '2024-01-27'
  },
  {
    customerId: 'CUST0002',
    portalVisitsLast30Days: 15,
    apiUsage: 800,
    supportTickets: {
      total: 5,
      resolved: 5,
      avgResolutionTime: 1.5,
      satisfaction: 4.8
    },
    communications: {
      emailsSent: 15,
      emailsOpened: 10,
      meetingsScheduled: 2,
      lastContactDate: '2024-01-24'
    },
    lastLogin: '2024-01-26'
  }
]

// Generate mock activities for testing
const generateMockActivities = (): ActivityEvent[] => {
  const today = new Date()
  const activities: ActivityEvent[] = [
    {
      id: 'ACT001',
      customerId: 'CUST0001',
      type: 'purchase',
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      title: 'New Service Purchase',
      description: 'Purchased Enterprise Analytics Package',
      value: 5000,
      impact: 'positive'
    },
    {
      id: 'ACT002',
      customerId: 'CUST0001',
      type: 'support',
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      title: 'Support Ticket Resolved',
      description: 'API integration issue resolved',
      impact: 'neutral'
    },
    {
      id: 'ACT003',
      customerId: 'CUST0002',
      type: 'upgrade',
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
      title: 'Plan Upgrade',
      description: 'Upgraded from Basic to Professional',
      value: 2000,
      impact: 'positive'
    },
    {
      id: 'ACT004',
      customerId: 'CUST0002',
      type: 'meeting',
      date: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
      title: 'Quarterly Review Meeting',
      description: 'Q4 2023 performance review',
      impact: 'positive'
    },
    {
      id: 'ACT005',
      customerId: 'CUST0001',
      type: 'payment',
      date: new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
      title: 'Invoice Paid',
      description: 'Monthly subscription payment',
      value: 10000,
      impact: 'positive'
    },
    {
      id: 'ACT006',
      customerId: 'CUST0001',
      type: 'contract',
      date: new Date(today.getTime() - 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 days ago
      title: 'Contract Renewal',
      description: 'Annual contract renewed for 2024',
      value: 120000,
      impact: 'positive'
    }
  ]
  return activities
}

describe('EngagementActivityTimeline', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    customers: mockCustomers,
    engagement: mockEngagement,
    activities: generateMockActivities(),
    isLoading: false
  }

  it('renders loading state', () => {
    render(<EngagementActivityTimeline {...defaultProps} isLoading={true} />)
    
    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument()
  })

  it('renders component with title and controls', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.engagement.title')).toBeInTheDocument()
    expect(screen.getAllByRole('combobox')).toHaveLength(3) // customer, time range, activity filter
    expect(screen.getByRole('button')).toBeInTheDocument() // toggle details button
  })

  it('displays activity timeline with activities', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    // Check for activity titles
    expect(screen.getByText('New Service Purchase')).toBeInTheDocument()
    expect(screen.getByText('Support Ticket Resolved')).toBeInTheDocument()
    expect(screen.getByText('Plan Upgrade')).toBeInTheDocument()
  })

  it('filters activities by time range', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    const timeRangeSelect = screen.getAllByRole('combobox')[1]
    
    // Default is month - should show most activities
    expect(screen.getByText('New Service Purchase')).toBeInTheDocument()
    
    // Change to week - should only show recent activities
    fireEvent.change(timeRangeSelect, { target: { value: 'week' } })
    expect(screen.getByText('New Service Purchase')).toBeInTheDocument()
    expect(screen.queryByText('Contract Renewal')).not.toBeInTheDocument() // 60 days ago
  })

  it('filters activities by customer', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    const customerSelect = screen.getAllByRole('combobox')[0]
    
    // Filter by TechCorp Solutions
    fireEvent.change(customerSelect, { target: { value: 'CUST0001' } })
    expect(screen.getByText('New Service Purchase')).toBeInTheDocument()
    expect(screen.queryByText('Plan Upgrade')).not.toBeInTheDocument() // CUST0002 activity
    
    // Filter by Global Finance Inc
    fireEvent.change(customerSelect, { target: { value: 'CUST0002' } })
    expect(screen.getByText('Plan Upgrade')).toBeInTheDocument()
    expect(screen.queryByText('New Service Purchase')).not.toBeInTheDocument() // CUST0001 activity
  })

  it('filters activities by type', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    const activityFilter = screen.getAllByRole('combobox')[2]
    
    // Filter by purchase activities
    fireEvent.change(activityFilter, { target: { value: 'purchase' } })
    expect(screen.getByText('New Service Purchase')).toBeInTheDocument()
    expect(screen.queryByText('Support Ticket Resolved')).not.toBeInTheDocument()
    
    // Filter by support activities
    fireEvent.change(activityFilter, { target: { value: 'support' } })
    expect(screen.getByText('Support Ticket Resolved')).toBeInTheDocument()
    expect(screen.queryByText('New Service Purchase')).not.toBeInTheDocument()
  })

  it('toggles engagement details', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    const toggleButton = screen.getByRole('button')
    
    // Details should be hidden initially
    expect(screen.queryByText('topCustomers.engagement.avgLogins')).not.toBeInTheDocument()
    
    // Click to show details
    fireEvent.click(toggleButton)
    expect(screen.getByText('topCustomers.engagement.avgLogins')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.engagement.totalTickets')).toBeInTheDocument()
  })

  it('displays customer-specific metrics when customer is selected', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    const toggleButton = screen.getByRole('button')
    fireEvent.click(toggleButton) // Show details
    
    const customerSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(customerSelect, { target: { value: 'CUST0001' } })
    
    // Should show customer-specific metrics
    expect(screen.getByText('topCustomers.engagement.portalVisits')).toBeInTheDocument()
    expect(screen.getByText('25')).toBeInTheDocument() // portal visits for CUST0001
    expect(screen.getByText('topCustomers.engagement.apiCalls')).toBeInTheDocument()
    expect(screen.getByText('1,500')).toBeInTheDocument() // API usage
  })

  it('shows no activities message when filtered results are empty', () => {
    render(<EngagementActivityTimeline {...defaultProps} activities={[]} />)
    
    expect(screen.getByText('topCustomers.engagement.noActivities')).toBeInTheDocument()
  })

  it('groups activities by date', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    // Activities should be grouped by date
    // Look for date headers (they contain month abbreviations)
    const dateHeaders = screen.getAllByText(/Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec/)
    expect(dateHeaders.length).toBeGreaterThan(0)
  })

  it('displays activity values and impact', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    // Check for currency values
    expect(screen.getByText('$5,000')).toBeInTheDocument() // Purchase value
    expect(screen.getByText('$2,000')).toBeInTheDocument() // Upgrade value
    
    // Check for impact indicators (multiple positive impacts)
    const positiveImpacts = screen.getAllByText('topCustomers.engagement.impact.positive')
    expect(positiveImpacts.length).toBeGreaterThan(0)
  })

  it('shows summary statistics', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    // Summary stats should be displayed
    expect(screen.getByText('topCustomers.engagement.totalActivities')).toBeInTheDocument()
    expect(screen.getAllByText('topCustomers.engagement.purchases').length).toBeGreaterThan(0) // appears in select and summary
    expect(screen.getByText('topCustomers.engagement.totalValue')).toBeInTheDocument()
    
    // Check activity counts
    const summaryStats = screen.getByText('topCustomers.engagement.totalActivities').parentElement
    expect(summaryStats).toHaveTextContent('4') // 4 activities in last month (default)
  })

  it('displays customer logos in activities', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    // Customer logos should be displayed
    const logos = screen.getAllByRole('img')
    expect(logos.length).toBeGreaterThan(0)
    expect(logos[0]).toHaveAttribute('alt', 'TechCorp Solutions')
  })

  it('calculates overall engagement metrics correctly', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    const toggleButton = screen.getByRole('button')
    fireEvent.click(toggleButton) // Show details
    
    // Average logins per customer: (25 + 15) / 2 = 20
    expect(screen.getByText('20.0')).toBeInTheDocument()
    
    // Total support tickets: 10 + 5 = 15
    expect(screen.getByText('15')).toBeInTheDocument()
    
    // Average satisfaction: (4.5 + 4.8) / 2 = 4.65
    expect(screen.getByText('4.7/5')).toBeInTheDocument()
  })

  it('formats dates correctly', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    // Should show formatted dates
    const timeElements = screen.getAllByText(/\d{1,2}:\d{2}\s*(AM|PM)/i)
    expect(timeElements.length).toBeGreaterThan(0)
  })

  it('applies correct icon colors for activity types', () => {
    render(<EngagementActivityTimeline {...defaultProps} />)
    
    // Check for colored backgrounds on activity icons
    const activities = screen.getByText('New Service Purchase').closest('.flex-grow')?.parentElement
    const iconContainer = activities?.querySelector('.bg-green-50')
    expect(iconContainer).toBeInTheDocument()
  })
})