import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import StrategicAccountManagement from '../StrategicAccountManagement'
import { Customer, StrategicAccount, CustomerMetrics, CustomerHealth } from '../../../services/mockTopCustomersData'

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: Record<string, unknown>) => {
      if (options && 'count' in options) {
        return `${key} ${options.count}`
      }
      if (options && 'days' in options) {
        return `${key} ${options.days}`
      }
      if (options && 'competitor' in options && 'service' in options) {
        return `${key} ${options.competitor} ${options.service}`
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

// Extend StrategicAccount type to ensure nextActions is included
interface ExtendedStrategicAccount extends StrategicAccount {
  nextActions: Array<{
    action: string
    dueDate: string
    priority: 'high' | 'medium' | 'low'
  }>
}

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

const mockStrategic: ExtendedStrategicAccount[] = [
  {
    customerId: 'CUST0001',
    growthPotentialScore: 85,
    expansionOpportunities: [
      {
        type: 'Service Upgrade',
        service: 'Enterprise VPS to Premium',
        estimatedRevenue: 50000,
        probability: 0.8
      },
      {
        type: 'New Service',
        service: 'Managed Security',
        estimatedRevenue: 30000,
        probability: 0.6
      }
    ],
    competitiveThreats: [
      {
        competitor: 'CompetitorX',
        threatLevel: 'high',
        service: 'VPS Services'
      },
      {
        competitor: 'CompetitorY',
        threatLevel: 'medium',
        service: 'Storage Solutions'
      }
    ],
    relationshipMap: [
      {
        contact: 'John Doe',
        role: 'CEO',
        influence: 'high',
        sentiment: 'positive'
      },
      {
        contact: 'Alice Johnson',
        role: 'IT Director',
        influence: 'medium',
        sentiment: 'neutral'
      }
    ],
    executiveNotes: 'Strong relationship, looking to expand infrastructure in Q2',
    nextActions: [
      {
        action: 'Schedule executive business review',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
        priority: 'high'
      },
      {
        action: 'Prepare upgrade proposal',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days from now
        priority: 'medium'
      },
      {
        action: 'Send quarterly newsletter',
        dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago (overdue)
        priority: 'low'
      }
    ]
  },
  {
    customerId: 'CUST0002',
    growthPotentialScore: 72,
    expansionOpportunities: [
      {
        type: 'Contract Expansion',
        service: 'Additional Licenses',
        estimatedRevenue: 20000,
        probability: 0.7
      }
    ],
    competitiveThreats: [
      {
        competitor: 'CompetitorZ',
        threatLevel: 'low',
        service: 'Backup Services'
      }
    ],
    relationshipMap: [
      {
        contact: 'Jane Smith',
        role: 'CTO',
        influence: 'high',
        sentiment: 'positive'
      }
    ],
    executiveNotes: 'Budget review coming up, good opportunity for expansion',
    nextActions: [
      {
        action: 'Follow up on expansion proposal',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
        priority: 'high'
      }
    ]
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

const mockHealth: CustomerHealth[] = [
  {
    customerId: 'CUST0001',
    overallScore: 88,
    dimensions: {
      engagement: 90,
      satisfaction: 85,
      growth: 92,
      retention: 88,
      financial: 86
    },
    riskFactors: [],
    alerts: []
  },
  {
    customerId: 'CUST0002',
    overallScore: 75,
    dimensions: {
      engagement: 70,
      satisfaction: 80,
      growth: 75,
      retention: 78,
      financial: 72
    },
    riskFactors: ['Low engagement'],
    alerts: []
  }
]

describe('StrategicAccountManagement', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const defaultProps = {
    customers: mockCustomers,
    strategic: mockStrategic,
    metrics: mockMetrics,
    health: mockHealth,
    isLoading: false
  }

  it('renders loading state', () => {
    render(<StrategicAccountManagement {...defaultProps} isLoading={true} />)
    
    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument()
  })

  it('renders component with title and controls', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.strategic.title')).toBeInTheDocument()
    expect(screen.getAllByRole('combobox')).toHaveLength(3) // customer, priority, view mode
  })

  it('displays strategic overview metrics', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    // Key metrics
    expect(screen.getByText('topCustomers.strategic.totalAccounts')).toBeInTheDocument()
    const accountsElement = screen.getByText('topCustomers.strategic.totalAccounts').parentElement
    expect(accountsElement).toHaveTextContent('2') // 2 strategic accounts
    
    expect(screen.getByText('topCustomers.strategic.potentialRevenue')).toBeInTheDocument()
    // Check for either $72K or $72,000 since formatCurrency might vary
    const revenueElement = screen.getByText('topCustomers.strategic.potentialRevenue').parentElement
    expect(revenueElement?.textContent).toMatch(/\$72[,.]?\d*K?/)
    
    expect(screen.getByText('topCustomers.strategic.highThreats')).toBeInTheDocument()
    const threatsElement = screen.getByText('topCustomers.strategic.highThreats').parentElement
    expect(threatsElement).toHaveTextContent('1') // 1 high threat
    
    expect(screen.getByText('topCustomers.strategic.avgGrowthScore')).toBeInTheDocument()
  })

  it('displays top strategic accounts', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.strategic.topAccounts')).toBeInTheDocument()
    
    // Both accounts should be shown
    expect(screen.getAllByText('TechCorp Solutions').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Global Finance Inc').length).toBeGreaterThan(0)
  })

  it('displays action summary by priority', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    expect(screen.getByText('topCustomers.strategic.actionSummary')).toBeInTheDocument()
    
    // Check priority counts (they appear in both select and action summary)
    expect(screen.getAllByText('topCustomers.strategic.highPriority').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.mediumPriority').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.lowPriority').length).toBeGreaterThan(0)
  })

  it('filters by customer selection', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const customerSelect = screen.getAllByRole('combobox')[0]
    
    // Select TechCorp Solutions
    fireEvent.change(customerSelect, { target: { value: 'CUST0001' } })
    
    // Should only show 1 strategic account
    const accountsElement = screen.getByText('topCustomers.strategic.totalAccounts').parentElement
    expect(accountsElement).toHaveTextContent('1')
  })

  it('filters by priority', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const prioritySelect = screen.getAllByRole('combobox')[1]
    
    // Filter by high priority
    fireEvent.change(prioritySelect, { target: { value: 'high' } })
    
    // Both accounts have high priority actions, so should show 2
    const accountsElement = screen.getByText('topCustomers.strategic.totalAccounts').parentElement
    expect(accountsElement).toHaveTextContent('2')
  })

  it('switches to opportunities view', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'opportunities' } })
    
    expect(screen.getByText('topCustomers.strategic.opportunityPipeline')).toBeInTheDocument()
    expect(screen.getAllByText('Service Upgrade').length).toBeGreaterThan(0)
    expect(screen.getAllByText('New Service').length).toBeGreaterThan(0)
  })

  it('expands opportunity details', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'opportunities' } })
    
    // Click on first opportunity (there may be multiple Service Upgrade elements)
    const opportunities = screen.getAllByText('Service Upgrade')
    const clickableElement = opportunities[0].closest('.cursor-pointer')
    if (clickableElement) fireEvent.click(clickableElement)
    
    // Should show expanded details
    expect(screen.getByText('topCustomers.strategic.opportunityDetails')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.strategic.nextSteps')).toBeInTheDocument()
  })

  it('displays opportunity value calculations', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'opportunities' } })
    
    // Should show estimated revenue - test for the pattern of currency formatting
    const estimatedRevenueElements = screen.getAllByText((content) => 
      /\$50[,.]?0{0,3}K?/.test(content)
    )
    expect(estimatedRevenueElements.length).toBeGreaterThan(0)
    
    // Should show probability
    expect(screen.getAllByText('80%').length).toBeGreaterThan(0)
    
    // Should show expected value (50000 * 0.8 = 40000) - test for the pattern
    const expectedValueElements = screen.getAllByText((content) => 
      /\$40[,.]?0{0,3}K?/.test(content)
    )
    expect(expectedValueElements.length).toBeGreaterThan(0)
  })

  it('switches to threats view', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'threats' } })
    
    expect(screen.getByText('topCustomers.strategic.competitiveThreats')).toBeInTheDocument()
    // Check for translated text that includes competitor
    expect(screen.getAllByText((content) => content.includes('CompetitorX')).length).toBeGreaterThan(0)
  })

  it('shows high priority threats alert', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'threats' } })
    
    // Should show alert for high threats
    const alertElement = screen.getByText((content) => {
      // Make sure we're looking at actual text content, not just checking includes
      return typeof content === 'string' && content.includes('topCustomers.strategic.highPriorityThreats')
    })
    expect(alertElement).toBeInTheDocument()
  })

  it('displays threat mitigation actions', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'threats' } })
    
    // The mitigation actions text includes a colon
    expect(screen.getAllByText((content) => content.includes('topCustomers.strategic.mitigationActions')).length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.scheduleReview').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.offerIncentives').length).toBeGreaterThan(0)
  })

  it('switches to relationships view', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'relationships' } })
    
    // Should show contacts
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('CEO')).toBeInTheDocument()
    expect(screen.getByText('Alice Johnson')).toBeInTheDocument()
    expect(screen.getByText('IT Director')).toBeInTheDocument()
  })

  it('displays relationship influence and sentiment', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'relationships' } })
    
    // Should show influence levels
    expect(screen.getAllByText('topCustomers.strategic.influence').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.influence.high').length).toBeGreaterThan(0)
    
    // Should show sentiment
    expect(screen.getAllByText('topCustomers.strategic.sentiment').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.sentiment.positive').length).toBeGreaterThan(0)
  })

  it('displays executive notes', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'relationships' } })
    
    expect(screen.getAllByText('topCustomers.strategic.executiveNotes').length).toBeGreaterThan(0)
    expect(screen.getByText('Strong relationship, looking to expand infrastructure in Q2')).toBeInTheDocument()
  })

  it('switches to actions view', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'actions' } })
    
    expect(screen.getByText('topCustomers.strategic.actionTimeline')).toBeInTheDocument()
    expect(screen.getAllByText('Schedule executive business review').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Prepare upgrade proposal').length).toBeGreaterThan(0)
  })

  it('shows overdue actions alert', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'actions' } })
    
    // Should show overdue alert (we have 1 overdue action)
    expect(screen.getByText((content) => content.startsWith('topCustomers.strategic.overdueActions'))).toBeInTheDocument()
  })

  it('displays action due dates and priorities', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'actions' } })
    
    // Should show priority badges
    expect(screen.getAllByText('topCustomers.strategic.priority.high').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.priority.medium').length).toBeGreaterThan(0)
    expect(screen.getAllByText('topCustomers.strategic.priority.low').length).toBeGreaterThan(0)
    
    // Should show overdue indicator
    expect(screen.getByText('topCustomers.strategic.overdue')).toBeInTheDocument()
  })

  it('displays action summary statistics', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'actions' } })
    
    expect(screen.getAllByText('topCustomers.strategic.thisWeek').length).toBeGreaterThan(0)
    expect(screen.getByText('topCustomers.strategic.completed')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.strategic.successRate')).toBeInTheDocument()
    expect(screen.getByText('87%')).toBeInTheDocument()
  })

  it('displays opportunity summary by type', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'opportunities' } })
    
    expect(screen.getByText('topCustomers.strategic.opportunityByType')).toBeInTheDocument()
    
    // Should show all opportunity types (they appear in both list and summary)
    expect(screen.getAllByText('Service Upgrade').length).toBeGreaterThan(0)
    expect(screen.getAllByText('New Service').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Contract Expansion').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Add-on Features').length).toBeGreaterThan(0)
  })

  it('displays threat analysis by competitor', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    const viewModeSelect = screen.getAllByRole('combobox')[2]
    fireEvent.change(viewModeSelect, { target: { value: 'threats' } })
    
    expect(screen.getByText('topCustomers.strategic.threatByCompetitor')).toBeInTheDocument()
    
    // Should show competitor names (multiple occurrences possible)
    expect(screen.getAllByText('CompetitorX').length).toBeGreaterThan(0)
    expect(screen.getAllByText('CompetitorY').length).toBeGreaterThan(0)
    expect(screen.getAllByText('CompetitorZ').length).toBeGreaterThan(0)
  })

  it('calculates total potential revenue correctly', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    // Total potential: (50000*0.8=40000) + (30000*0.6=18000) + (20000*0.7=14000) = 72000
    // Look for the revenue element within the green box
    const revenueElement = screen.getByText('topCustomers.strategic.potentialRevenue').parentElement
    expect(revenueElement?.textContent).toMatch(/\$72[,.]?\d*K?/)
  })

  it('shows correct health scores in overview', () => {
    render(<StrategicAccountManagement {...defaultProps} />)
    
    // Should show health scores for accounts
    const healthTextElements = screen.getAllByText((content) => 
      content.includes('topCustomers.strategic.health')
    )
    expect(healthTextElements.length).toBeGreaterThan(0)
    
    // Health score 88% should be shown (TechCorp's health score)
    const healthScoreElements = screen.getAllByText((content) => 
      content.includes('88')
    )
    expect(healthScoreElements.length).toBeGreaterThan(0)
  })
})