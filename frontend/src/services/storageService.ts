// Storage Service - Mock data for storage dashboard
import { addDays, subDays, format } from 'date-fns'

export interface StorageFilters {
  datacenter: string
  dateRange: { start: string; end: string }
  storageTier: string
  customerSegment: string
}

export interface StorageCapacityData {
  totalCapacity: number
  usedCapacity: number
  utilizationPercentage: number
  datacenters: Array<{
    id: string
    name: string
    capacity: number
    used: number
    utilization: number
    status: 'operational' | 'warning' | 'critical'
    clusters: Array<{
      id: string
      name: string
      capacity: number
      used: number
      utilization: number
    }>
  }>
  thresholds: {
    warning: number
    critical: number
    emergency: number
  }
  projectedExhaustion: {
    date: string
    confidence: number
    growthRate: number
  }
  costPerTB: {
    current: number
    trend: number[]
    projection: number
  }
}

export interface StorageGrowthData {
  historicalData: Array<{
    date: string
    used: number
    capacity: number
    growth: number
  }>
  predictions: {
    threeMonths: { value: number; confidence: number }
    sixMonths: { value: number; confidence: number }
    twelveMonths: { value: number; confidence: number }
  }
  seasonalPatterns: Array<{
    month: string
    averageGrowth: number
    peakDays: number[]
  }>
  segmentGrowth: Array<{
    segment: string
    currentUsage: number
    growthRate: number
    projected: number
  }>
  recommendations: Array<{
    type: string
    impact: string
    cost: number
    timeline: string
  }>
}

export interface StorageFinancialData {
  revenuePerTB: number
  totalRevenue: number
  totalCost: number
  profitMargin: number
  costBreakdown: {
    hardware: number
    power: number
    cooling: number
    maintenance: number
    personnel: number
  }
  tierAnalysis: Array<{
    tier: string
    capacity: number
    revenue: number
    cost: number
    roi: number
    margin: number
  }>
  optimizationSuggestions: Array<{
    title: string
    potentialSavings: number
    implementation: string
  }>
  underutilized: Array<{
    location: string
    capacity: number
    utilization: number
    monthlyCost: number
  }>
}

export interface CustomerStorageData {
  topConsumers: Array<{
    id: string
    name: string
    usage: number
    revenue: number
    growth: number
    segment: string
    paymentPlan: string
    churnRisk: 'low' | 'medium' | 'high'
  }>
  segmentDistribution: Array<{
    segment: string
    customerCount: number
    totalUsage: number
    avgUsage: number
    revenue: number
  }>
  growthTrends: Array<{
    customerId: string
    trend: number[]
    anomalies: Array<{ date: string; value: number }>
  }>
  quotaUtilization: Array<{
    customerId: string
    quota: number
    used: number
    percentage: number
    upsellOpportunity: boolean
  }>
}

export interface CephHealthData {
  healthScore: number
  status: 'HEALTH_OK' | 'HEALTH_WARN' | 'HEALTH_ERR'
  performance: {
    iops: number
    throughput: number
    latency: number
    slaCompliance: number
  }
  replication: {
    status: string
    factor: number
    degradedObjects: number
    misplacedObjects: number
  }
  diskPredictions: Array<{
    osdId: string
    serialNumber: string
    failureProbability: number
    daysToFailure: number
    smartData: Record<string, any>
  }>
  bottlenecks: Array<{
    component: string
    impact: string
    recommendation: string
  }>
  pools: Array<{
    name: string
    usedBytes: number
    availableBytes: number
    objectCount: number
    pgCount: number
  }>
}

export interface StorageEfficiencyData {
  deduplication: {
    ratio: number
    savedBytes: number
    savingsPercentage: number
  }
  compression: {
    ratio: number
    savedBytes: number
    savingsPercentage: number
  }
  thinProvisioning: {
    allocated: number
    used: number
    efficiency: number
  }
  orphanedStorage: Array<{
    location: string
    size: number
    lastAccessed: string
    estimatedCost: number
  }>
  tieringEffectiveness: {
    hot: { size: number; percentage: number; cost: number }
    warm: { size: number; percentage: number; cost: number }
    cold: { size: number; percentage: number; cost: number }
  }
  recommendations: Array<{
    action: string
    potentialSavings: number
    effort: 'low' | 'medium' | 'high'
    impact: string
  }>
}

export interface ComplianceData {
  availability: {
    current: number
    target: number
    history: Array<{ date: string; value: number }>
  }
  durability: {
    current: number
    target: number
    verified: boolean
  }
  backupStatus: {
    completionRate: number
    failedJobs: number
    avgRecoveryTime: number
    lastTest: string
  }
  retentionPolicies: Array<{
    name: string
    status: 'compliant' | 'non-compliant' | 'at-risk'
    dataSize: number
    expiringData: number
  }>
  geographicDistribution: Array<{
    region: string
    dataSize: number
    compliance: boolean
    regulations: string[]
  }>
  securityIncidents: Array<{
    date: string
    type: string
    impact: string
    resolved: boolean
  }>
}

export interface MarketPositionData {
  pricing: {
    ourPrice: number
    marketAverage: number
    position: number
    competitors: Array<{
      name: string
      price: number
      features: string[]
    }>
  }
  features: {
    performance: { us: number; marketLeader: number }
    reliability: { us: number; marketLeader: number }
    cost: { us: number; marketLeader: number }
    support: { us: number; marketLeader: number }
  }
  marketShare: {
    percentage: number
    trend: number[]
    growth: number
  }
  customerSatisfaction: {
    score: number
    nps: number
    reviews: Array<{
      source: string
      rating: number
      count: number
    }>
  }
  innovation: {
    adoptedTechnologies: string[]
    inPipeline: string[]
    competitorTech: string[]
  }
}

export interface BudgetData {
  capex: {
    budget: number
    spent: number
    remaining: number
    variance: number
  }
  opex: {
    budget: number
    spent: number
    remaining: number
    variance: number
  }
  expansionScenarios: Array<{
    name: string
    cost: number
    additionalCapacity: number
    roi: number
    paybackPeriod: number
  }>
  disruptionImpact: {
    potentialRevenueLoss: number
    affectedCustomers: number
    estimatedDowntime: number
  }
  investmentRecommendations: Array<{
    category: string
    amount: number
    priority: 'high' | 'medium' | 'low'
    justification: string
  }>
}

export interface StrategicData {
  vendorScores: Array<{
    vendor: string
    performance: number
    reliability: number
    support: number
    cost: number
    overall: number
  }>
  migrationReadiness: {
    currentVersion: string
    targetVersion: string
    readinessScore: number
    blockers: string[]
    timeline: string
  }
  expansionAnalysis: {
    requiredCapacity: number
    options: Array<{
      location: string
      cost: number
      timeline: string
      pros: string[]
      cons: string[]
    }>
  }
  profitabilityAnalysis: {
    currentMargin: number
    projectedMargin: number
    breakEvenPoint: number
    recommendations: string[]
  }
  decisions: Array<{
    title: string
    priority: 'critical' | 'high' | 'medium'
    deadline: string
    impact: string
    options: string[]
  }>
}

// Generate mock data based on filters
export function getStorageData(filters: StorageFilters) {
  const now = new Date()
  
  // Generate capacity data
  const capacity: StorageCapacityData = {
    totalCapacity: 5000000, // 5PB
    usedCapacity: 3500000, // 3.5PB
    utilizationPercentage: 70,
    datacenters: [
      {
        id: 'dc1',
        name: 'Primary DC - Tehran',
        capacity: 2000000,
        used: 1500000,
        utilization: 75,
        status: 'warning',
        clusters: [
          { id: 'cl1', name: 'Cluster-A', capacity: 1000000, used: 800000, utilization: 80 },
          { id: 'cl2', name: 'Cluster-B', capacity: 1000000, used: 700000, utilization: 70 }
        ]
      },
      {
        id: 'dc2',
        name: 'Secondary DC - Isfahan',
        capacity: 2000000,
        used: 1400000,
        utilization: 70,
        status: 'operational',
        clusters: [
          { id: 'cl3', name: 'Cluster-C', capacity: 1000000, used: 700000, utilization: 70 },
          { id: 'cl4', name: 'Cluster-D', capacity: 1000000, used: 700000, utilization: 70 }
        ]
      },
      {
        id: 'dc3',
        name: 'DR Site - Mashhad',
        capacity: 1000000,
        used: 600000,
        utilization: 60,
        status: 'operational',
        clusters: [
          { id: 'cl5', name: 'Cluster-E', capacity: 1000000, used: 600000, utilization: 60 }
        ]
      }
    ],
    thresholds: {
      warning: 75,
      critical: 85,
      emergency: 95
    },
    projectedExhaustion: {
      date: format(addDays(now, 180), 'yyyy-MM-dd'),
      confidence: 85,
      growthRate: 15 // 15% monthly
    },
    costPerTB: {
      current: 25,
      trend: [30, 28, 27, 26, 25],
      projection: 22
    }
  }

  // Generate growth data
  const growth: StorageGrowthData = {
    historicalData: Array.from({ length: 365 }, (_, i) => {
      const date = subDays(now, 365 - i)
      const baseUsage = 2000000
      const growth = Math.pow(1.002, i) // 0.2% daily growth
      return {
        date: format(date, 'yyyy-MM-dd'),
        used: Math.round(baseUsage * growth),
        capacity: 5000000,
        growth: 0.2
      }
    }),
    predictions: {
      threeMonths: { value: 4000000, confidence: 90 },
      sixMonths: { value: 4500000, confidence: 80 },
      twelveMonths: { value: 5500000, confidence: 70 }
    },
    seasonalPatterns: [
      { month: 'Jan', averageGrowth: 12, peakDays: [15, 20] },
      { month: 'Feb', averageGrowth: 10, peakDays: [10, 25] },
      { month: 'Mar', averageGrowth: 15, peakDays: [1, 15, 30] },
      { month: 'Apr', averageGrowth: 18, peakDays: [5, 20] },
      { month: 'May', averageGrowth: 14, peakDays: [10, 25] },
      { month: 'Jun', averageGrowth: 16, peakDays: [15, 30] }
    ],
    segmentGrowth: [
      { segment: 'Enterprise', currentUsage: 2000000, growthRate: 20, projected: 2400000 },
      { segment: 'Standard', currentUsage: 1200000, growthRate: 15, projected: 1380000 },
      { segment: 'Startup', currentUsage: 300000, growthRate: 35, projected: 405000 }
    ],
    recommendations: [
      {
        type: 'Capacity Expansion',
        impact: 'Add 2PB storage capacity',
        cost: 500000,
        timeline: '3 months'
      },
      {
        type: 'Tier Optimization',
        impact: 'Move 500TB to archive tier',
        cost: 50000,
        timeline: '1 month'
      }
    ]
  }

  // Generate financial data
  const financial: StorageFinancialData = {
    revenuePerTB: 50,
    totalRevenue: 175000,
    totalCost: 87500,
    profitMargin: 50,
    costBreakdown: {
      hardware: 35000,
      power: 17500,
      cooling: 14000,
      maintenance: 10500,
      personnel: 10500
    },
    tierAnalysis: [
      { tier: 'SSD', capacity: 500000, revenue: 50000, cost: 30000, roi: 66.7, margin: 40 },
      { tier: 'HDD', capacity: 2500000, revenue: 100000, cost: 45000, roi: 122.2, margin: 55 },
      { tier: 'Archive', capacity: 500000, revenue: 25000, cost: 12500, roi: 100, margin: 50 }
    ],
    optimizationSuggestions: [
      {
        title: 'Implement auto-tiering',
        potentialSavings: 20000,
        implementation: 'Configure policy-based data movement'
      },
      {
        title: 'Optimize cooling efficiency',
        potentialSavings: 5000,
        implementation: 'Upgrade to hot/cold aisle containment'
      }
    ],
    underutilized: [
      { location: 'DC2-Cluster-D', capacity: 200000, utilization: 30, monthlyCost: 5000 },
      { location: 'DC3-Cluster-E', capacity: 100000, utilization: 40, monthlyCost: 2500 }
    ]
  }

  // Generate customer data
  const customers: CustomerStorageData = {
    topConsumers: [
      {
        id: 'cust1',
        name: 'MegaCorp Industries',
        usage: 500000,
        revenue: 25000,
        growth: 25,
        segment: 'Enterprise',
        paymentPlan: 'Annual',
        churnRisk: 'low'
      },
      {
        id: 'cust2',
        name: 'TechStart Solutions',
        usage: 300000,
        revenue: 15000,
        growth: 40,
        segment: 'Startup',
        paymentPlan: 'Monthly',
        churnRisk: 'medium'
      },
      {
        id: 'cust3',
        name: 'DataVault Corp',
        usage: 250000,
        revenue: 12500,
        growth: 15,
        segment: 'Enterprise',
        paymentPlan: 'Annual',
        churnRisk: 'low'
      }
    ],
    segmentDistribution: [
      { segment: 'Enterprise', customerCount: 50, totalUsage: 2000000, avgUsage: 40000, revenue: 100000 },
      { segment: 'Standard', customerCount: 200, totalUsage: 1200000, avgUsage: 6000, revenue: 60000 },
      { segment: 'Startup', customerCount: 100, totalUsage: 300000, avgUsage: 3000, revenue: 15000 }
    ],
    growthTrends: [
      {
        customerId: 'cust1',
        trend: [400000, 420000, 440000, 460000, 480000, 500000],
        anomalies: [{ date: '2024-03-15', value: 520000 }]
      }
    ],
    quotaUtilization: [
      { customerId: 'cust1', quota: 600000, used: 500000, percentage: 83.3, upsellOpportunity: true },
      { customerId: 'cust2', quota: 400000, used: 300000, percentage: 75, upsellOpportunity: true },
      { customerId: 'cust3', quota: 300000, used: 250000, percentage: 83.3, upsellOpportunity: true }
    ]
  }

  // Generate Ceph health data
  const cephHealth: CephHealthData = {
    healthScore: 95,
    status: 'HEALTH_OK',
    performance: {
      iops: 150000,
      throughput: 10000, // MB/s
      latency: 2.5, // ms
      slaCompliance: 99.95
    },
    replication: {
      status: 'Active',
      factor: 3,
      degradedObjects: 0,
      misplacedObjects: 12
    },
    diskPredictions: [
      {
        osdId: 'osd.42',
        serialNumber: 'WD-WX11A123456',
        failureProbability: 85,
        daysToFailure: 30,
        smartData: { temperature: 45, reallocatedSectors: 100 }
      }
    ],
    bottlenecks: [
      {
        component: 'Network',
        impact: 'Limiting throughput to 80% capacity',
        recommendation: 'Upgrade to 100Gb networking'
      }
    ],
    pools: [
      { name: 'rbd', usedBytes: 2000000000000, availableBytes: 3000000000000, objectCount: 1000000, pgCount: 512 },
      { name: 'cephfs_data', usedBytes: 1000000000000, availableBytes: 2000000000000, objectCount: 500000, pgCount: 256 }
    ]
  }

  // Generate efficiency data
  const efficiency: StorageEfficiencyData = {
    deduplication: {
      ratio: 2.5,
      savedBytes: 1250000000000,
      savingsPercentage: 60
    },
    compression: {
      ratio: 1.8,
      savedBytes: 800000000000,
      savingsPercentage: 44.4
    },
    thinProvisioning: {
      allocated: 4000000000000,
      used: 3500000000000,
      efficiency: 87.5
    },
    orphanedStorage: [
      { location: '/volumes/abandoned/vm-123', size: 100000000000, lastAccessed: '2023-12-01', estimatedCost: 2500 },
      { location: '/volumes/temp/backup-old', size: 200000000000, lastAccessed: '2023-10-15', estimatedCost: 5000 }
    ],
    tieringEffectiveness: {
      hot: { size: 500000000000, percentage: 14.3, cost: 25000 },
      warm: { size: 2500000000000, percentage: 71.4, cost: 62500 },
      cold: { size: 500000000000, percentage: 14.3, cost: 10000 }
    },
    recommendations: [
      {
        action: 'Enable inline deduplication',
        potentialSavings: 30000,
        effort: 'low',
        impact: 'Save 500TB storage'
      },
      {
        action: 'Archive stale data',
        potentialSavings: 20000,
        effort: 'medium',
        impact: 'Free up 300TB hot storage'
      }
    ]
  }

  // Generate compliance data
  const compliance: ComplianceData = {
    availability: {
      current: 99.995,
      target: 99.999,
      history: Array.from({ length: 30 }, (_, i) => ({
        date: format(subDays(now, 30 - i), 'yyyy-MM-dd'),
        value: 99.99 + Math.random() * 0.009
      }))
    },
    durability: {
      current: 99.9999999999,
      target: 99.9999999999,
      verified: true
    },
    backupStatus: {
      completionRate: 98.5,
      failedJobs: 3,
      avgRecoveryTime: 2.5,
      lastTest: '2024-01-15'
    },
    retentionPolicies: [
      { name: '7-year financial', status: 'compliant', dataSize: 500000000000, expiringData: 0 },
      { name: '3-year general', status: 'compliant', dataSize: 1000000000000, expiringData: 50000000000 },
      { name: 'GDPR 30-day', status: 'at-risk', dataSize: 200000000000, expiringData: 10000000000 }
    ],
    geographicDistribution: [
      { region: 'Iran', dataSize: 3000000000000, compliance: true, regulations: ['National Data Protection'] },
      { region: 'UAE', dataSize: 500000000000, compliance: true, regulations: ['UAE Data Law'] }
    ],
    securityIncidents: [
      { date: '2024-01-10', type: 'Unauthorized access attempt', impact: 'None - blocked', resolved: true }
    ]
  }

  // Generate market position data
  const marketPosition: MarketPositionData = {
    pricing: {
      ourPrice: 50,
      marketAverage: 60,
      position: 2,
      competitors: [
        { name: 'AWS S3', price: 65, features: ['Global reach', '11 9s durability'] },
        { name: 'Azure Storage', price: 62, features: ['Integration', 'Compliance'] },
        { name: 'Local Provider A', price: 45, features: ['Local support', 'Basic features'] }
      ]
    },
    features: {
      performance: { us: 85, marketLeader: 90 },
      reliability: { us: 95, marketLeader: 99 },
      cost: { us: 90, marketLeader: 85 },
      support: { us: 88, marketLeader: 92 }
    },
    marketShare: {
      percentage: 15,
      trend: [12, 13, 14, 14.5, 15],
      growth: 25
    },
    customerSatisfaction: {
      score: 4.2,
      nps: 45,
      reviews: [
        { source: 'G2', rating: 4.3, count: 150 },
        { source: 'Capterra', rating: 4.1, count: 87 }
      ]
    },
    innovation: {
      adoptedTechnologies: ['Ceph', 'NVMe', 'Erasure Coding'],
      inPipeline: ['AI-driven tiering', 'Quantum-safe encryption'],
      competitorTech: ['Object Lock', 'Immutable storage']
    }
  }

  // Generate budget data
  const budget: BudgetData = {
    capex: {
      budget: 1000000,
      spent: 750000,
      remaining: 250000,
      variance: -25
    },
    opex: {
      budget: 500000,
      spent: 450000,
      remaining: 50000,
      variance: -10
    },
    expansionScenarios: [
      {
        name: 'Add 2PB Flash Storage',
        cost: 800000,
        additionalCapacity: 2000000,
        roi: 150,
        paybackPeriod: 18
      },
      {
        name: 'Build New DC',
        cost: 2000000,
        additionalCapacity: 5000000,
        roi: 200,
        paybackPeriod: 24
      }
    ],
    disruptionImpact: {
      potentialRevenueLoss: 50000,
      affectedCustomers: 100,
      estimatedDowntime: 4
    },
    investmentRecommendations: [
      {
        category: 'Infrastructure',
        amount: 500000,
        priority: 'high',
        justification: 'Critical capacity expansion needed'
      },
      {
        category: 'Software',
        amount: 100000,
        priority: 'medium',
        justification: 'Automation and efficiency improvements'
      }
    ]
  }

  // Generate strategic data
  const strategic: StrategicData = {
    vendorScores: [
      { vendor: 'Dell EMC', performance: 90, reliability: 92, support: 88, cost: 75, overall: 86.25 },
      { vendor: 'HPE', performance: 85, reliability: 88, support: 90, cost: 80, overall: 85.75 },
      { vendor: 'Supermicro', performance: 82, reliability: 85, support: 75, cost: 90, overall: 83 }
    ],
    migrationReadiness: {
      currentVersion: 'Ceph Pacific 16.2',
      targetVersion: 'Ceph Reef 18.2',
      readinessScore: 75,
      blockers: ['Client compatibility', 'Custom modifications'],
      timeline: '6 months'
    },
    expansionAnalysis: {
      requiredCapacity: 3000000,
      options: [
        {
          location: 'Expand DC1',
          cost: 1500000,
          timeline: '4 months',
          pros: ['Existing infrastructure', 'Lower cost'],
          cons: ['Space limitations', 'Power constraints']
        },
        {
          location: 'New DC4',
          cost: 2500000,
          timeline: '8 months',
          pros: ['Future growth', 'Latest technology'],
          cons: ['Higher cost', 'Longer timeline']
        }
      ]
    },
    profitabilityAnalysis: {
      currentMargin: 50,
      projectedMargin: 55,
      breakEvenPoint: 2000000,
      recommendations: [
        'Increase automation to reduce OPEX',
        'Implement tiered pricing model',
        'Focus on enterprise segment'
      ]
    },
    decisions: [
      {
        title: 'Approve 2PB expansion',
        priority: 'critical',
        deadline: '2024-02-01',
        impact: 'Prevent capacity exhaustion',
        options: ['Approve immediately', 'Phase over 3 months', 'Postpone to Q2']
      },
      {
        title: 'Select new storage vendor',
        priority: 'high',
        deadline: '2024-02-15',
        impact: '$2M hardware purchase',
        options: ['Dell EMC', 'HPE', 'Supermicro']
      }
    ]
  }

  return {
    capacity,
    growth,
    financial,
    customers,
    cephHealth,
    efficiency,
    compliance,
    marketPosition,
    budget,
    strategic
  }
}