// Mock Sales Data Service
// This service provides comprehensive sales data for the sales dashboard

export interface ServiceRevenue {
  id: string
  name: string
  type: 'vps' | 'storage' | 'networking' | 'backup' | 'managed'
  currentMonth: number
  previousMonth: number
  changeAmount: number
  changePercentage: number
  trend: 'up' | 'down' | 'stable'
  subcategories?: ServiceRevenue[]
  customerCount: number
}

export interface RevenueContribution {
  id: string
  name: string
  revenue: number
  percentage: number
  growthRate: number
  color: string
}

export interface ServiceGrowthPoint {
  id: string
  name: string
  revenue: number
  growthRate: number
  customerCount: number
  quadrant: 'stars' | 'cashCows' | 'questionMarks' | 'dogs'
}

export interface MonthlyComparison {
  category: string
  currentMonth: number
  previousMonth: number
  variance: number
  variancePercentage: number
  contribution: number
}

export interface HeatmapData {
  date: string
  revenue: number
  intensity: number // 0-100
  dayOfWeek: number
  weekOfMonth: number
}

export interface ServicePerformer {
  id: string
  name: string
  metric: number
  metricType: 'revenueGrowth' | 'revenueAmount' | 'newCustomers' | 'retentionRate' | 'churnRate' | 'utilization'
  change: number
  rank: number
}

export interface TrendData {
  date: string
  vps: number
  storage: number
  networking: number
  backup: number
  managed: number
  total: number
}

export interface ForecastData {
  date: string
  vps: number
  storage: number
  networking: number
  backup: number
  managed: number
  total: number
  lowerBound: number
  upperBound: number
  confidence: number
}

export interface QualityMetrics {
  revenuePerService: number
  grossMargin: number
  customerAcquisitionCost: number
  lifetimeValue: number
  priceElasticity: number
  discountImpact: number
  upsellOpportunities: number
  revenueAtRisk: number
  predictedChurn: number
  retentionROI: number
}

export interface SalesData {
  serviceRevenue: ServiceRevenue[]
  revenueContribution: RevenueContribution[]
  growthMatrix: ServiceGrowthPoint[]
  monthlyComparison: MonthlyComparison[]
  performanceHeatmap: HeatmapData[]
  topPerformers: ServicePerformer[]
  underPerformers: ServicePerformer[]
  revenueTrends: TrendData[]
  forecast: ForecastData[]
  qualityMetrics: QualityMetrics
  lastUpdated: string
  totalRevenue: number
  totalCustomers: number
}


// Helper function to determine quadrant
const getQuadrant = (revenue: number, growthRate: number): 'stars' | 'cashCows' | 'questionMarks' | 'dogs' => {
  const avgRevenue = 500000 // $500K threshold
  const avgGrowth = 10 // 10% threshold
  
  if (revenue >= avgRevenue && growthRate >= avgGrowth) return 'stars'
  if (revenue >= avgRevenue && growthRate < avgGrowth) return 'cashCows'
  if (revenue < avgRevenue && growthRate >= avgGrowth) return 'questionMarks'
  return 'dogs'
}

// Generate mock sales data
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const fetchSalesData = async (_period: string, _filters: any): Promise<SalesData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  const now = new Date()
  
  // Service Revenue Performance Grid
  const serviceRevenue: ServiceRevenue[] = [
    {
      id: 'vps',
      name: 'Virtual Private Servers',
      type: 'vps',
      currentMonth: 1250000,
      previousMonth: 1180000,
      changeAmount: 70000,
      changePercentage: 5.9,
      trend: 'up',
      customerCount: 450,
      subcategories: [
        {
          id: 'vps-basic',
          name: 'VPS Basic',
          type: 'vps',
          currentMonth: 350000,
          previousMonth: 340000,
          changeAmount: 10000,
          changePercentage: 2.9,
          trend: 'up',
          customerCount: 250
        },
        {
          id: 'vps-pro',
          name: 'VPS Pro',
          type: 'vps',
          currentMonth: 500000,
          previousMonth: 480000,
          changeAmount: 20000,
          changePercentage: 4.2,
          trend: 'up',
          customerCount: 150
        },
        {
          id: 'vps-enterprise',
          name: 'VPS Enterprise',
          type: 'vps',
          currentMonth: 400000,
          previousMonth: 360000,
          changeAmount: 40000,
          changePercentage: 11.1,
          trend: 'up',
          customerCount: 50
        }
      ]
    },
    {
      id: 'storage',
      name: 'Cloud Storage',
      type: 'storage',
      currentMonth: 820000,
      previousMonth: 850000,
      changeAmount: -30000,
      changePercentage: -3.5,
      trend: 'down',
      customerCount: 320
    },
    {
      id: 'networking',
      name: 'Networking & CDN',
      type: 'networking',
      currentMonth: 680000,
      previousMonth: 620000,
      changeAmount: 60000,
      changePercentage: 9.7,
      trend: 'up',
      customerCount: 180
    },
    {
      id: 'backup',
      name: 'Backup Solutions',
      type: 'backup',
      currentMonth: 420000,
      previousMonth: 415000,
      changeAmount: 5000,
      changePercentage: 1.2,
      trend: 'stable',
      customerCount: 280
    },
    {
      id: 'managed',
      name: 'Managed Services',
      type: 'managed',
      currentMonth: 380000,
      previousMonth: 320000,
      changeAmount: 60000,
      changePercentage: 18.8,
      trend: 'up',
      customerCount: 85
    }
  ]

  // Revenue Contribution Chart
  const total = serviceRevenue.reduce((sum, service) => sum + service.currentMonth, 0)
  const revenueContribution: RevenueContribution[] = serviceRevenue.map((service, index) => ({
    id: service.id,
    name: service.name,
    revenue: service.currentMonth,
    percentage: (service.currentMonth / total) * 100,
    growthRate: service.changePercentage,
    color: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'][index]
  }))

  // Service Growth Matrix
  const growthMatrix: ServiceGrowthPoint[] = serviceRevenue.map(service => ({
    id: service.id,
    name: service.name,
    revenue: service.currentMonth,
    growthRate: service.changePercentage,
    customerCount: service.customerCount,
    quadrant: getQuadrant(service.currentMonth, service.changePercentage)
  }))

  // Monthly Comparison
  const monthlyComparison: MonthlyComparison[] = serviceRevenue.map(service => ({
    category: service.name,
    currentMonth: service.currentMonth,
    previousMonth: service.previousMonth,
    variance: service.changeAmount,
    variancePercentage: service.changePercentage,
    contribution: (service.changeAmount / serviceRevenue.reduce((sum, s) => sum + Math.abs(s.changeAmount), 0)) * 100
  }))

  // Performance Heatmap (last 30 days)
  const performanceHeatmap: HeatmapData[] = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const dayRevenue = 100000 + Math.random() * 50000
    const dayOfWeek = date.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    
    performanceHeatmap.push({
      date: date.toISOString().split('T')[0],
      revenue: isWeekend ? dayRevenue * 0.7 : dayRevenue,
      intensity: isWeekend ? 40 + Math.random() * 20 : 60 + Math.random() * 40,
      dayOfWeek,
      weekOfMonth: Math.floor(date.getDate() / 7) + 1
    })
  }

  // Top Performers
  const topPerformers: ServicePerformer[] = [
    {
      id: 'managed',
      name: 'Managed Services',
      metric: 18.8,
      metricType: 'revenueGrowth',
      change: 60000,
      rank: 1
    },
    {
      id: 'vps',
      name: 'Virtual Private Servers',
      metric: 1250000,
      metricType: 'revenueAmount',
      change: 70000,
      rank: 2
    },
    {
      id: 'networking',
      name: 'Networking & CDN',
      metric: 35,
      metricType: 'newCustomers',
      change: 9.7,
      rank: 3
    },
    {
      id: 'vps-enterprise',
      name: 'VPS Enterprise',
      metric: 92.5,
      metricType: 'retentionRate',
      change: 2.5,
      rank: 4
    },
    {
      id: 'backup',
      name: 'Backup Solutions',
      metric: 85.2,
      metricType: 'utilization',
      change: 3.1,
      rank: 5
    }
  ]

  // Under Performers
  const underPerformers: ServicePerformer[] = [
    {
      id: 'storage',
      name: 'Cloud Storage',
      metric: -3.5,
      metricType: 'revenueGrowth',
      change: -30000,
      rank: 1
    },
    {
      id: 'storage-basic',
      name: 'Storage Basic Plan',
      metric: 8.2,
      metricType: 'churnRate',
      change: 1.5,
      rank: 2
    },
    {
      id: 'vps-basic',
      name: 'VPS Basic',
      metric: 62.3,
      metricType: 'utilization',
      change: -5.2,
      rank: 3
    },
    {
      id: 'backup-lite',
      name: 'Backup Lite',
      metric: -12,
      metricType: 'newCustomers',
      change: -8,
      rank: 4
    },
    {
      id: 'cdn-basic',
      name: 'CDN Basic',
      metric: 380000,
      metricType: 'revenueAmount',
      change: -15000,
      rank: 5
    }
  ]

  // Revenue Trends (12 months)
  const revenueTrends: TrendData[] = []
  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 15)
    
    const vps = 1000000 + Math.random() * 300000 + (11 - i) * 20000
    const storage = 800000 + Math.random() * 100000 - (11 - i) * 5000
    const networking = 500000 + Math.random() * 200000 + (11 - i) * 15000
    const backup = 400000 + Math.random() * 50000
    const managed = 200000 + Math.random() * 100000 + (11 - i) * 15000
    
    const trend: TrendData = {
      date: date.toISOString().split('T')[0],
      vps,
      storage,
      networking,
      backup,
      managed,
      total: vps + storage + networking + backup + managed
    }
    
    revenueTrends.push(trend)
  }

  // Forecast (next 30 days)
  const forecast: ForecastData[] = []
  const lastTrend = revenueTrends[revenueTrends.length - 1]
  
  for (let i = 1; i <= 30; i++) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    const growthFactor = 1 + (0.001 * i) // 0.1% daily growth
    
    const vps = lastTrend.vps * growthFactor + (Math.random() - 0.5) * 50000
    const storage = lastTrend.storage * growthFactor + (Math.random() - 0.5) * 30000
    const networking = lastTrend.networking * growthFactor + (Math.random() - 0.5) * 40000
    const backup = lastTrend.backup * (1 + (Math.random() - 0.5) * 0.02)
    const managed = lastTrend.managed * growthFactor + (Math.random() - 0.5) * 20000
    const total = vps + storage + networking + backup + managed
    
    forecast.push({
      date: date.toISOString().split('T')[0],
      vps,
      storage,
      networking,
      backup,
      managed,
      total,
      upperBound: total * 1.1,
      lowerBound: total * 0.9,
      confidence: 90 - (i * 0.5)
    })
  }

  // Quality Metrics
  const qualityMetrics: QualityMetrics = {
    revenuePerService: total / serviceRevenue.length,
    grossMargin: 42.5,
    customerAcquisitionCost: 1250,
    lifetimeValue: 15800,
    priceElasticity: -1.2,
    discountImpact: -85000,
    upsellOpportunities: 320000,
    revenueAtRisk: 180000,
    predictedChurn: 5.2,
    retentionROI: 3.8
  }

  return {
    serviceRevenue,
    revenueContribution,
    growthMatrix,
    monthlyComparison,
    performanceHeatmap,
    topPerformers,
    underPerformers,
    revenueTrends,
    forecast,
    qualityMetrics,
    lastUpdated: now.toISOString(),
    totalRevenue: total,
    totalCustomers: serviceRevenue.reduce((sum, s) => sum + s.customerCount, 0)
  }
}