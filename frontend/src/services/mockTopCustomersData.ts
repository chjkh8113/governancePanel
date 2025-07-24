// Types for Top Customers Dashboard
export interface Customer {
  id: string
  name: string
  logo: string
  segment: 'technology' | 'finance' | 'healthcare' | 'retail' | 'manufacturing'
  accountAge: number // in months
  primaryContact: {
    name: string
    email: string
    phone: string
    position: string
  }
  contractStatus: 'active' | 'expiring' | 'renewal'
  contractEndDate: string
}

export interface CustomerMetrics {
  customerId: string
  monthlyRecurringRevenue: number
  annualRecurringRevenue: number
  lifetimeValue: number
  averageRevenuePerService: number
  paymentReliabilityScore: number // 0-100
  growthRate3Months: number
  growthRate6Months: number
  growthRate12Months: number
  profitMargin: number
  vsCompanyAverage: {
    revenue: number // percentage above/below average
    profitMargin: number
    growthRate: number
  }
  trend: number[] // Last 12 months revenue trend
}

export interface CustomerHealth {
  customerId: string
  overallScore: number // 0-100
  scoreCategory?: 'excellent' | 'good' | 'warning' | 'critical'
  components?: {
    paymentHistory: number // On-time payment rate
    serviceUtilization: number // Average utilization across services
    supportSatisfaction: number // CSAT score
    portalEngagement: number // Login frequency score
    contractRenewalProbability: number
  }
  dimensions?: {
    engagement: number
    satisfaction: number
    growth: number
    retention: number
    financial: number
  }
  riskIndicators?: {
    hasLatePayments: boolean
    decreasedUsage: boolean
    highSupportTickets: boolean
    lowEngagement: boolean
    contractExpiringSoon: boolean
  }
  riskFactors?: string[]
  churnPredictionScore?: number
  alerts: string[]
}

export interface CustomerService {
  serviceId: string
  serviceName: string
  serviceType: 'vps' | 'storage' | 'networking' | 'backup' | 'managed'
  status: 'active' | 'suspended' | 'pending'
  resourceUsage: {
    current: number
    limit: number
    unit: string
  }
  monthlyRevenue: number
  startDate: string
  performanceScore: number
  growthPotential: 'high' | 'medium' | 'low'
}

export interface CustomerEngagement {
  customerId: string
  lastLogin: string
  portalVisitsLast30Days: number
  apiUsage: number
  supportTickets: {
    total: number
    resolved: number
    avgResolutionTime: number // hours
    satisfaction: number
  }
  communications: {
    emailsSent: number
    emailsOpened: number
    meetingsScheduled: number
    lastContactDate: string
  }
}

export interface RevenueContribution {
  customerId: string
  revenue: number
  percentage: number
  cumulativePercentage: number
  rank: number
  trend: 'up' | 'down' | 'stable'
  byServiceType: {
    vps: number
    storage: number
    networking: number
    backup: number
    managed: number
  }
  byPaymentPlan: {
    monthly: number
    quarterly: number
    annual: number
  }
}

export interface ActivityEvent {
  id: string
  customerId: string
  type: 'purchase' | 'upgrade' | 'support' | 'payment' | 'contract' | 'meeting'
  title: string
  description: string
  date: string
  impact: 'positive' | 'negative' | 'neutral'
  value?: number
}

export interface FinancialData {
  customerId: string
  revenueHistory: Array<{
    month: string
    revenue: number
    profit: number
  }>
  paymentBehavior: {
    avgDaysToPayment: number
    latePaymentRate: number
    preferredPaymentMethod: string
  }
  outstandingBalance: number
  creditLimit: number
  creditUtilization: number
  costs: {
    infrastructure: number
    support: number
    sales: number
    total: number
  }
}

export interface StrategicAccount {
  customerId: string
  growthPotentialScore: number
  expansionOpportunities: Array<{
    type: string
    service: string
    estimatedRevenue: number
    probability: number
  }>
  competitiveThreats: Array<{
    competitor: string
    threatLevel: 'high' | 'medium' | 'low'
    service: string
  }>
  relationshipMap: Array<{
    contact: string
    role: string
    influence: 'high' | 'medium' | 'low'
    sentiment: 'positive' | 'neutral' | 'negative'
  }>
  executiveNotes: string
  nextActions: Array<{
    action: string
    dueDate: string
    priority: 'high' | 'medium' | 'low'
  }>
}

export interface TopCustomersData {
  customers: Customer[]
  metrics: CustomerMetrics[]
  health: CustomerHealth[]
  services: Record<string, CustomerService[]>
  engagement: CustomerEngagement[]
  revenueContribution: RevenueContribution[]
  activities: ActivityEvent[]
  financial: FinancialData[]
  strategic: StrategicAccount[]
  summary: {
    totalCustomers: number
    totalRevenue: number
    avgCustomerValue: number
    top20PercentRevenue: number
    concentrationRisk: number
    overallHealthScore: number
  }
  lastUpdated: string
}

// Helper functions for data generation
const generateCustomerLogo = (name: string): string => {
  // In real app, this would be actual logo URLs
  const colors = ['4F46E5', '10B981', 'F59E0B', 'EF4444', '8B5CF6']
  const color = colors[Math.floor(Math.random() * colors.length)]
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${color}&color=fff&size=128`
}

const segments: Array<Customer['segment']> = ['technology', 'finance', 'healthcare', 'retail', 'manufacturing']
const firstNames = ['احمد', 'محمد', 'علی', 'حسین', 'رضا', 'John', 'Sarah', 'Michael', 'Emma', 'David']
const lastNames = ['رضایی', 'محمدی', 'احمدی', 'حسینی', 'علوی', 'Smith', 'Johnson', 'Williams', 'Brown', 'Jones']
const companies = [
  'شرکت فناوری پیشرو', 'گروه صنعتی نوین', 'هلدینگ توسعه', 'شرکت بازرگانی آریا',
  'Tech Solutions Inc', 'Global Finance Corp', 'Healthcare Systems', 'Retail Giants Co'
]

// Generate mock data
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const fetchTopCustomersData = async (period: 'monthly' | 'annual', _filters: any): Promise<TopCustomersData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  const numCustomers = 20
  const customers: Customer[] = []
  const metrics: CustomerMetrics[] = []
  const health: CustomerHealth[] = []
  const services: Record<string, CustomerService[]> = {}
  const engagement: CustomerEngagement[] = []
  const revenueContribution: RevenueContribution[] = []
  const activities: ActivityEvent[] = []
  const financial: FinancialData[] = []
  const strategic: StrategicAccount[] = []

  // Generate customers
  for (let i = 0; i < numCustomers; i++) {
    const customerId = `CUST${String(i + 1).padStart(4, '0')}`
    const customerName = companies[i % companies.length] + ` ${i + 1}`
    
    // Customer base data
    const customer: Customer = {
      id: customerId,
      name: customerName,
      logo: generateCustomerLogo(customerName),
      segment: segments[Math.floor(Math.random() * segments.length)],
      accountAge: Math.floor(Math.random() * 60) + 12, // 12-72 months
      primaryContact: {
        name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
        email: `contact${i + 1}@company.com`,
        phone: `+98 21 ${Math.floor(Math.random() * 9000000) + 1000000}`,
        position: ['CEO', 'CTO', 'IT Manager', 'Procurement Manager'][Math.floor(Math.random() * 4)]
      },
      contractStatus: Math.random() > 0.8 ? 'expiring' : Math.random() > 0.5 ? 'renewal' : 'active',
      contractEndDate: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
    }
    customers.push(customer)

    // Customer metrics
    const baseRevenue = (numCustomers - i) * 50000 + Math.random() * 100000
    const monthlyRevenue = period === 'monthly' ? baseRevenue : baseRevenue / 12
    const annualRevenue = period === 'annual' ? baseRevenue : baseRevenue * 12
    
    const metric: CustomerMetrics = {
      customerId,
      monthlyRecurringRevenue: monthlyRevenue,
      annualRecurringRevenue: annualRevenue,
      lifetimeValue: annualRevenue * (customer.accountAge / 12) * 1.5,
      averageRevenuePerService: monthlyRevenue / (3 + Math.floor(Math.random() * 5)),
      paymentReliabilityScore: 70 + Math.random() * 30,
      growthRate3Months: -10 + Math.random() * 30,
      growthRate6Months: -5 + Math.random() * 25,
      growthRate12Months: -2 + Math.random() * 20,
      profitMargin: 20 + Math.random() * 30,
      vsCompanyAverage: {
        revenue: -20 + Math.random() * 40,
        profitMargin: -10 + Math.random() * 20,
        growthRate: -15 + Math.random() * 30
      },
      trend: Array.from({ length: 12 }, () => monthlyRevenue * (0.8 + Math.random() * 0.4))
    }
    metrics.push(metric)

    // Customer health
    const healthScore = 60 + Math.random() * 40
    const customerHealth: CustomerHealth = {
      customerId,
      overallScore: healthScore,
      scoreCategory: healthScore >= 85 ? 'excellent' : healthScore >= 70 ? 'good' : healthScore >= 50 ? 'warning' : 'critical',
      components: {
        paymentHistory: 80 + Math.random() * 20,
        serviceUtilization: 60 + Math.random() * 40,
        supportSatisfaction: 70 + Math.random() * 30,
        portalEngagement: 50 + Math.random() * 50,
        contractRenewalProbability: 60 + Math.random() * 40
      },
      riskIndicators: {
        hasLatePayments: Math.random() > 0.8,
        decreasedUsage: Math.random() > 0.7,
        highSupportTickets: Math.random() > 0.8,
        lowEngagement: Math.random() > 0.6,
        contractExpiringSoon: customer.contractStatus === 'expiring'
      },
      churnPredictionScore: Math.max(0, 100 - healthScore + Math.random() * 20 - 10),
      alerts: healthScore < 70 ? [`Health score below threshold: ${healthScore.toFixed(0)}%`] : []
    }
    health.push(customerHealth)

    // Customer services
    const numServices = 3 + Math.floor(Math.random() * 5)
    const customerServices: CustomerService[] = []
    const serviceTypes: CustomerService['serviceType'][] = ['vps', 'storage', 'networking', 'backup', 'managed']
    
    for (let j = 0; j < numServices; j++) {
      const service: CustomerService = {
        serviceId: `SRV-${customerId}-${j + 1}`,
        serviceName: `Service ${j + 1}`,
        serviceType: serviceTypes[j % serviceTypes.length],
        status: Math.random() > 0.95 ? 'suspended' : Math.random() > 0.9 ? 'pending' : 'active',
        resourceUsage: {
          current: Math.random() * 80 + 10,
          limit: 100,
          unit: 'GB'
        },
        monthlyRevenue: monthlyRevenue / numServices * (0.5 + Math.random()),
        startDate: new Date(Date.now() - Math.random() * customer.accountAge * 30 * 24 * 60 * 60 * 1000).toISOString(),
        performanceScore: 70 + Math.random() * 30,
        growthPotential: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low'
      }
      customerServices.push(service)
    }
    services[customerId] = customerServices

    // Customer engagement
    const customerEngagement: CustomerEngagement = {
      customerId,
      lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      portalVisitsLast30Days: Math.floor(Math.random() * 50),
      apiUsage: Math.floor(Math.random() * 1000),
      supportTickets: {
        total: Math.floor(Math.random() * 20),
        resolved: Math.floor(Math.random() * 18),
        avgResolutionTime: Math.random() * 48,
        satisfaction: 3 + Math.random() * 2
      },
      communications: {
        emailsSent: Math.floor(Math.random() * 30),
        emailsOpened: Math.floor(Math.random() * 20),
        meetingsScheduled: Math.floor(Math.random() * 5),
        lastContactDate: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString()
      }
    }
    engagement.push(customerEngagement)

    // Revenue contribution
    const contribution: RevenueContribution = {
      customerId,
      revenue: monthlyRevenue,
      percentage: 0, // Will calculate after all customers
      cumulativePercentage: 0, // Will calculate after all customers
      rank: i + 1,
      trend: metric.growthRate3Months > 5 ? 'up' : metric.growthRate3Months < -5 ? 'down' : 'stable',
      byServiceType: {
        vps: monthlyRevenue * 0.4,
        storage: monthlyRevenue * 0.25,
        networking: monthlyRevenue * 0.15,
        backup: monthlyRevenue * 0.1,
        managed: monthlyRevenue * 0.1
      },
      byPaymentPlan: {
        monthly: monthlyRevenue * 0.3,
        quarterly: monthlyRevenue * 0.3,
        annual: monthlyRevenue * 0.4
      }
    }
    revenueContribution.push(contribution)

    // Generate activities
    const numActivities = 5 + Math.floor(Math.random() * 10)
    for (let j = 0; j < numActivities; j++) {
      const activityTypes: ActivityEvent['type'][] = ['purchase', 'upgrade', 'support', 'payment', 'contract', 'meeting']
      const type = activityTypes[Math.floor(Math.random() * activityTypes.length)]
      
      const activity: ActivityEvent = {
        id: `ACT-${customerId}-${j + 1}`,
        customerId,
        type,
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} Event`,
        description: `${type} activity for ${customerName}`,
        date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        impact: type === 'purchase' || type === 'upgrade' ? 'positive' : type === 'support' ? 'negative' : 'neutral',
        value: type === 'purchase' || type === 'upgrade' ? Math.random() * 10000 : undefined
      }
      activities.push(activity)
    }

    // Financial data
    const revenueHistory = Array.from({ length: 12 }, (_, idx) => {
      const month = new Date()
      month.setMonth(month.getMonth() - (11 - idx))
      const revenue = monthlyRevenue * (0.8 + Math.random() * 0.4)
      return {
        month: month.toISOString().slice(0, 7),
        revenue,
        profit: revenue * (metric.profitMargin / 100)
      }
    })

    const financialData: FinancialData = {
      customerId,
      revenueHistory,
      paymentBehavior: {
        avgDaysToPayment: Math.floor(Math.random() * 30) + 5,
        latePaymentRate: Math.random() * 0.2,
        preferredPaymentMethod: ['Credit Card', 'Bank Transfer', 'Wire Transfer'][Math.floor(Math.random() * 3)]
      },
      outstandingBalance: Math.random() > 0.8 ? monthlyRevenue * Math.random() : 0,
      creditLimit: monthlyRevenue * 3,
      creditUtilization: Math.random() * 0.5,
      costs: {
        infrastructure: monthlyRevenue * 0.3,
        support: monthlyRevenue * 0.15,
        sales: monthlyRevenue * 0.1,
        total: monthlyRevenue * 0.55
      }
    }
    financial.push(financialData)

    // Strategic account data
    const strategicData: StrategicAccount = {
      customerId,
      growthPotentialScore: Math.random() * 100,
      expansionOpportunities: [
        {
          type: 'Service Upgrade',
          service: 'VPS Premium',
          estimatedRevenue: monthlyRevenue * 0.2,
          probability: 0.6 + Math.random() * 0.3
        },
        {
          type: 'New Service',
          service: 'Managed Backup',
          estimatedRevenue: monthlyRevenue * 0.15,
          probability: 0.4 + Math.random() * 0.4
        }
      ],
      competitiveThreats: Math.random() > 0.5 ? [
        {
          competitor: 'Competitor A',
          threatLevel: Math.random() > 0.5 ? 'high' : 'medium',
          service: 'vps'
        }
      ] : [],
      relationshipMap: [
        {
          contact: customer.primaryContact.name,
          role: customer.primaryContact.position,
          influence: 'high',
          sentiment: healthScore > 70 ? 'positive' : healthScore > 50 ? 'neutral' : 'negative'
        }
      ],
      executiveNotes: `Key account with ${customer.accountAge} months tenure. ${healthScore > 70 ? 'Stable relationship.' : 'Requires attention.'}`,
      nextActions: [
        {
          action: healthScore < 70 ? 'Schedule executive meeting' : 'Quarterly business review',
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          priority: healthScore < 70 ? 'high' : 'medium'
        }
      ]
    }
    strategic.push(strategicData)
  }

  // Calculate revenue percentages and cumulative percentages
  const totalRevenue = revenueContribution.reduce((sum, c) => sum + c.revenue, 0)
  let cumulativeRevenue = 0
  
  revenueContribution.forEach(contribution => {
    contribution.percentage = (contribution.revenue / totalRevenue) * 100
    cumulativeRevenue += contribution.revenue
    contribution.cumulativePercentage = (cumulativeRevenue / totalRevenue) * 100
  })

  // Calculate summary
  const top20PercentCount = Math.ceil(numCustomers * 0.2)
  const top20PercentRevenue = revenueContribution
    .slice(0, top20PercentCount)
    .reduce((sum, c) => sum + c.revenue, 0)

  const summary = {
    totalCustomers: numCustomers,
    totalRevenue,
    avgCustomerValue: totalRevenue / numCustomers,
    top20PercentRevenue: (top20PercentRevenue / totalRevenue) * 100,
    concentrationRisk: revenueContribution[0].percentage,
    overallHealthScore: health.reduce((sum, h) => sum + h.overallScore, 0) / health.length
  }

  return {
    customers,
    metrics,
    health,
    services,
    engagement,
    revenueContribution,
    activities,
    financial,
    strategic,
    summary,
    lastUpdated: new Date().toISOString()
  }
}