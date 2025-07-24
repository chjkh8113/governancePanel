// Mock data service for Services Dashboard

export interface ServiceStatus {
  running: number
  provisioning: number
  suspended: number
  total: number
}

export interface ServiceType {
  id: string
  name: string
  count: number
  percentage: number
  growthRate: number
  resourceConsumption: number
  revenueContribution: number
}

export interface ServiceLifecycle {
  newProvisions: number
  upgrades: number
  downgrades: number
  cancellations: number
  netChange: number
}

export interface ServiceAgeDistribution {
  new: number // 0-30 days
  shortTerm: number // 1-6 months
  mediumTerm: number // 6-12 months
  longTerm: number // 1+ years
}

export interface ServiceTrend {
  month: string
  total: number
  byType: {
    vps: number
    storage: number
    networking: number
    backup: number
    managed: number
  }
  growthRate: number
}

export interface ResourceMetrics {
  cpu: {
    used: number // cores
    total: number // cores
    utilization: number // percentage
  }
  memory: {
    used: number // GB
    total: number // GB
    utilization: number // percentage
  }
  storage: {
    used: number // TB
    total: number // TB
    utilization: number // percentage
  }
  bandwidth: {
    used: number // Gbps
    total: number // Gbps
    utilization: number // percentage
  }
}

export interface FinancialMetrics {
  monthlyRevenue: number
  averageRevenuePerService: number
  revenueByType: {
    vps: number
    storage: number
    networking: number
    backup: number
    managed: number
  }
  monthlyGrowth: number
  churnImpact: number
}

export interface ServicesData {
  activeServices: {
    total: number
    monthlyChange: number
    monthlyChangePercentage: number
    status: ServiceStatus
    capacityUtilization: number
  }
  serviceTypes: ServiceType[]
  lifecycle: ServiceLifecycle
  ageDistribution: ServiceAgeDistribution
  trends: ServiceTrend[]
  resources: ResourceMetrics
  financial: FinancialMetrics
  lastUpdated: string
}

// Generate realistic service data
export const fetchServicesData = async (_period: string): Promise<ServicesData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800))

  const now = new Date()
  const baseServices = 3456

  // Generate trends data for last 12 months
  const trends: ServiceTrend[] = []
  for (let i = 11; i >= 0; i--) {
    const month = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const monthName = month.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    const total = baseServices - (i * 50) + Math.floor(Math.random() * 100)
    
    trends.push({
      month: monthName,
      total,
      byType: {
        vps: Math.floor(total * 0.4),
        storage: Math.floor(total * 0.25),
        networking: Math.floor(total * 0.15),
        backup: Math.floor(total * 0.12),
        managed: Math.floor(total * 0.08)
      },
      growthRate: i === 11 ? 0 : ((total - trends[trends.length - 1]?.total || 0) / (trends[trends.length - 1]?.total || 1)) * 100
    })
  }

  const currentTotal = trends[trends.length - 1].total
  const previousTotal = trends[trends.length - 2].total
  const monthlyChange = currentTotal - previousTotal
  const monthlyChangePercentage = (monthlyChange / previousTotal) * 100

  // Service status distribution
  const status: ServiceStatus = {
    running: Math.floor(currentTotal * 0.85),
    provisioning: Math.floor(currentTotal * 0.08),
    suspended: Math.floor(currentTotal * 0.07),
    total: currentTotal
  }

  // Service types
  const serviceTypes: ServiceType[] = [
    {
      id: 'vps',
      name: 'Virtual Servers (VPS)',
      count: Math.floor(currentTotal * 0.4),
      percentage: 40,
      growthRate: 5.2,
      resourceConsumption: 65,
      revenueContribution: 45
    },
    {
      id: 'storage',
      name: 'Storage Services',
      count: Math.floor(currentTotal * 0.25),
      percentage: 25,
      growthRate: 8.7,
      resourceConsumption: 20,
      revenueContribution: 22
    },
    {
      id: 'networking',
      name: 'Networking/CDN',
      count: Math.floor(currentTotal * 0.15),
      percentage: 15,
      growthRate: 12.3,
      resourceConsumption: 8,
      revenueContribution: 18
    },
    {
      id: 'backup',
      name: 'Backup Services',
      count: Math.floor(currentTotal * 0.12),
      percentage: 12,
      growthRate: 3.5,
      resourceConsumption: 5,
      revenueContribution: 10
    },
    {
      id: 'managed',
      name: 'Managed Services',
      count: Math.floor(currentTotal * 0.08),
      percentage: 8,
      growthRate: 15.8,
      resourceConsumption: 2,
      revenueContribution: 5
    }
  ]

  // Service lifecycle
  const lifecycle: ServiceLifecycle = {
    newProvisions: 125,
    upgrades: 48,
    downgrades: 15,
    cancellations: 33,
    netChange: 125 + 48 - 15 - 33
  }

  // Age distribution
  const ageDistribution: ServiceAgeDistribution = {
    new: Math.floor(currentTotal * 0.08),
    shortTerm: Math.floor(currentTotal * 0.25),
    mediumTerm: Math.floor(currentTotal * 0.30),
    longTerm: Math.floor(currentTotal * 0.37)
  }

  // Resource metrics
  const resources: ResourceMetrics = {
    cpu: {
      used: 12850,
      total: 16000,
      utilization: 80.3
    },
    memory: {
      used: 51200,
      total: 65536,
      utilization: 78.1
    },
    storage: {
      used: 850,
      total: 1000,
      utilization: 85.0
    },
    bandwidth: {
      used: 450,
      total: 500,
      utilization: 90.0
    }
  }

  // Financial metrics
  const financial: FinancialMetrics = {
    monthlyRevenue: 850000, // $850K monthly
    averageRevenuePerService: Math.floor(850000 / currentTotal),
    revenueByType: {
      vps: 382500, // 45%
      storage: 187000, // 22%
      networking: 153000, // 18%
      backup: 85000, // 10%
      managed: 42500 // 5%
    },
    monthlyGrowth: 8.5,
    churnImpact: 45000 // $45K lost to churn
  }

  return {
    activeServices: {
      total: currentTotal,
      monthlyChange,
      monthlyChangePercentage,
      status,
      capacityUtilization: 82.5
    },
    serviceTypes,
    lifecycle,
    ageDistribution,
    trends,
    resources,
    financial,
    lastUpdated: now.toISOString()
  }
}

