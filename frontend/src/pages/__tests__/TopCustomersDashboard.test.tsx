import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor, fireEvent, cleanup } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import TopCustomersDashboard from '../TopCustomersDashboard'

// Mock the services
vi.mock('../../services/mockTopCustomersData', () => ({
  fetchTopCustomersData: vi.fn().mockResolvedValue({
    customers: [
      {
        id: 'CUST0001',
        name: 'Test Company 1',
        logo: 'https://example.com/logo1.png',
        segment: 'technology',
        accountAge: 24,
        primaryContact: {
          name: 'John Doe',
          email: 'john@test.com',
          phone: '+1234567890',
          position: 'CEO'
        },
        contractStatus: 'active',
        contractEndDate: '2024-12-31'
      }
    ],
    metrics: [
      {
        customerId: 'CUST0001',
        monthlyRecurringRevenue: 50000,
        annualRecurringRevenue: 600000,
        lifetimeValue: 1200000,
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
      }
    ],
    health: [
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
      }
    ],
    services: {
      'CUST0001': [
        {
          serviceId: 'SRV-CUST0001-1',
          serviceName: 'VPS Premium',
          serviceType: 'vps',
          status: 'active',
          resourceUsage: {
            current: 75,
            limit: 100,
            unit: 'GB'
          },
          monthlyRevenue: 25000,
          startDate: '2023-01-15',
          performanceScore: 92,
          growthPotential: 'high'
        }
      ]
    },
    engagement: [
      {
        customerId: 'CUST0001',
        lastLogin: '2024-01-10',
        portalVisitsLast30Days: 45,
        apiUsage: 850,
        supportTickets: {
          total: 5,
          resolved: 4,
          avgResolutionTime: 24,
          satisfaction: 4.5
        },
        communications: {
          emailsSent: 15,
          emailsOpened: 12,
          meetingsScheduled: 2,
          lastContactDate: '2024-01-05'
        }
      }
    ],
    revenueContribution: [
      {
        customerId: 'CUST0001',
        revenue: 50000,
        percentage: 10,
        cumulativePercentage: 10,
        rank: 1,
        trend: 'up',
        byServiceType: {
          vps: 25000,
          storage: 10000,
          networking: 7500,
          backup: 5000,
          managed: 2500
        },
        byPaymentPlan: {
          monthly: 15000,
          quarterly: 15000,
          annual: 20000
        }
      }
    ],
    activities: [
      {
        id: 'ACT-CUST0001-1',
        customerId: 'CUST0001',
        type: 'purchase',
        title: 'New VPS Purchase',
        description: 'Customer purchased additional VPS',
        date: '2024-01-08',
        impact: 'positive',
        value: 5000
      }
    ],
    financial: [
      {
        customerId: 'CUST0001',
        revenueHistory: [
          { month: '2023-01', revenue: 45000, profit: 15750 },
          { month: '2023-02', revenue: 46000, profit: 16100 }
        ],
        paymentBehavior: {
          avgDaysToPayment: 15,
          latePaymentRate: 0.02,
          preferredPaymentMethod: 'Bank Transfer'
        },
        outstandingBalance: 0,
        creditLimit: 150000,
        creditUtilization: 0.33,
        costs: {
          infrastructure: 15000,
          support: 7500,
          sales: 5000,
          total: 27500
        }
      }
    ],
    strategic: [
      {
        customerId: 'CUST0001',
        growthPotentialScore: 85,
        expansionOpportunities: [
          {
            type: 'Service Upgrade',
            service: 'VPS Premium Plus',
            estimatedRevenue: 10000,
            probability: 0.7
          }
        ],
        competitiveThreats: [],
        relationshipMap: [
          {
            contact: 'John Doe',
            role: 'CEO',
            influence: 'high',
            sentiment: 'positive'
          }
        ],
        executiveNotes: 'Key strategic account with high growth potential',
        nextActions: [
          {
            action: 'Quarterly business review',
            dueDate: '2024-02-15',
            priority: 'medium'
          }
        ]
      }
    ],
    summary: {
      totalCustomers: 1,
      totalRevenue: 50000,
      avgCustomerValue: 50000,
      top20PercentRevenue: 100,
      concentrationRisk: 'high' as number | 'high' | 'medium' | 'low',
      overallHealthScore: 87
    },
    lastUpdated: '2024-01-10T10:00:00Z'
  })
}))

// Mock the translation hook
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

describe('TopCustomersDashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  const renderComponent = () => {
    return render(
      <BrowserRouter>
        <TopCustomersDashboard />
      </BrowserRouter>
    )
  }

  it('renders the dashboard and shows main elements', async () => {
    renderComponent()
    
    // Wait for the dashboard to load
    await waitFor(() => {
      expect(screen.getByText('topCustomers.dashboard.title')).toBeInTheDocument()
    }, { timeout: 5000 })
    
    // Check for subtitle
    expect(screen.getByText('topCustomers.dashboard.subtitle')).toBeInTheDocument()
    
    // Check for period toggles
    expect(screen.getByText('topCustomers.periods.monthly')).toBeInTheDocument()
    expect(screen.getByText('topCustomers.periods.annual')).toBeInTheDocument()
    
    // Check for main components after data loads
    await waitFor(() => {
      expect(screen.getByText('topCustomers.cards.title')).toBeInTheDocument()
    }, { timeout: 5000 })
  })

  it('handles period toggle', async () => {
    renderComponent()
    
    // Wait for initial render
    await waitFor(() => {
      expect(screen.getByText('topCustomers.periods.annual')).toBeInTheDocument()
    })
    
    // Click annual button
    const annualButton = screen.getByText('topCustomers.periods.annual')
    fireEvent.click(annualButton)
    
    // Verify the button is now active
    expect(annualButton).toHaveClass('bg-bg-primary')
  })

  it('toggles filters panel', async () => {
    renderComponent()
    
    // Wait for component to load
    await waitFor(() => {
      expect(screen.getByTitle('topCustomers.filters.toggle')).toBeInTheDocument()
    })
    
    // Open filters
    const filterToggle = screen.getByTitle('topCustomers.filters.toggle')
    fireEvent.click(filterToggle)
    
    // Check if filter panel is visible
    await waitFor(() => {
      expect(screen.getByText('topCustomers.filters.customerSearch')).toBeInTheDocument()
    })
  })

  it('handles export functionality', async () => {
    // Mock URL.createObjectURL and revokeObjectURL
    const mockCreateObjectURL = vi.fn(() => 'blob:mock-url')
    const mockRevokeObjectURL = vi.fn()
    global.URL.createObjectURL = mockCreateObjectURL
    global.URL.revokeObjectURL = mockRevokeObjectURL

    // Mock document.createElement to capture download links
    const mockClick = vi.fn()
    const originalCreateElement = document.createElement.bind(document)
    document.createElement = vi.fn((tagName) => {
      const element = originalCreateElement(tagName)
      if (tagName === 'a') {
        element.click = mockClick
      }
      return element
    })

    renderComponent()
    
    // Wait for data to load - use getAllByText since there are multiple instances
    await waitFor(() => {
      const companyNames = screen.getAllByText('Test Company 1')
      expect(companyNames.length).toBeGreaterThan(0)
    })
    
    // Click export button
    const exportButton = screen.getByTitle('Export dashboard data')
    fireEvent.click(exportButton)
    
    // Verify export was triggered
    expect(mockCreateObjectURL).toHaveBeenCalled()
    expect(mockClick).toHaveBeenCalled()
    
    // Restore mocks
    document.createElement = originalCreateElement
  })
})