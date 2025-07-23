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
    allocated: number
    total: number
    percentage: number
  }
  ram: {
    allocated: number // GB
    total: number
    percentage: number
  }
  storage: {
    allocated: number // TB
    total: number
    percentage: number
  }
  bandwidth: {
    allocated: number // TB
    total: number
    percentage: number
  }
}

export interface FinancialMetrics {
  totalRevenue: number
  averageServiceValue: number
  mrrFromServices: number
  revenuePerResource: number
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
export const fetchServicesData = async (period: string): Promise<ServicesData> => {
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
      allocated: 12850,
      total: 16000,
      percentage: 80.3
    },
    ram: {
      allocated: 51200,
      total: 65536,
      percentage: 78.1
    },
    storage: {
      allocated: 850,
      total: 1000,
      percentage: 85.0
    },
    bandwidth: {
      allocated: 450,
      total: 500,
      percentage: 90.0
    }
  }

  // Financial metrics
  const financial: FinancialMetrics = {
    totalRevenue: 8500000000, // 8.5 billion IRR
    averageServiceValue: Math.floor(8500000000 / currentTotal),
    mrrFromServices: 7200000000, // 7.2 billion IRR
    revenuePerResource: 1250000 // 1.25 million IRR per resource unit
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

// Helper function to generate random variation
const randomVariation = (base: number, variance: number = 0.1): number => {
  return base + (base * (Math.random() - 0.5) * variance)
}