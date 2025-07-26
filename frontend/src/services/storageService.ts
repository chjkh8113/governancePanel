// Storage Service - Mock data for storage infrastructure dashboard

export interface StorageFilters {
  datacenter: string
  dateRange: {
    start: string
    end: string
  }
  storageTier: string
  customerSegment: string
}

export interface StorageCapacityData {
  totalCapacity: number
  usedCapacity: number
  utilizationPercentage: number
  datacenters: {
    id: string
    name: string
    capacity: number
    used: number
    utilization: number
    status: string
    clusters: {
      id: string
      name: string
      capacity: number
      used: number
      utilization: number
    }[]
  }[]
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
  historicalData: {
    date: string
    used: number
    capacity: number
    growth: number
  }[]
  predictions: {
    threeMonths: { value: number; confidence: number }
    sixMonths: { value: number; confidence: number }
    twelveMonths: { value: number; confidence: number }
  }
  seasonalPatterns: {
    month: string
    averageGrowth: number
    peakDays: number[]
  }[]
  segmentGrowth: {
    segment: string
    currentUsage: number
    growthRate: number
    projected: number
  }[]
  recommendations: {
    type: string
    impact: string
    cost: number
    timeline: string
  }[]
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
  tierAnalysis: {
    tier: string
    capacity: number
    revenue: number
    cost: number
    roi: number
    margin: number
  }[]
  optimizationSuggestions: {
    action: string
    potentialSavings: number
    implementationCost: number
    paybackPeriod: number
  }[]
  underutilized: {
    location: string
    capacity: number
    utilization: number
    monthlyCost: number
  }[]
}

export interface CustomerStorageData {
  topConsumers: {
    id: string
    name: string
    usage: number
    revenue: number
    growth: number
    segment: string
    churnRisk: 'low' | 'medium' | 'high'
  }[]
  segmentDistribution: {
    segment: string
    customerCount: number
    totalUsage: number
    revenue: number
  }[]
  growthTrends: {
    customerId: string
    monthlyGrowth: number[]
    projected: number
  }[]
  quotaUtilization: {
    customerId: string
    quota: number
    used: number
    utilization: number
  }[]
}

export interface CephHealthData {
  healthScore: number
  status: string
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
  diskPredictions: {
    osdId: string
    failureProbability: number
    daysToFailure: number
    diskSerial: string
    model: string
    smartData: {
      temperature: number
      reallocatedSectors: number
      pendingSectors: number
      powerOnHours: number
    }
  }[]
  bottlenecks: {
    type: string
    severity: string
    affectedComponents: string[]
    impact: string
    recommendation: string
  }[]
  pools: {
    name: string
    size: number
    used: number
    utilization: number
    replicas: number
    pgCount: number
    status: string
  }[]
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
    allocatedSpace: number
    usedSpace: number
    utilizationRate: number
    potentialSavings: number
  }
  orphanedStorage: {
    location: string
    size: number
    lastAccessed: string
    estimatedCost: number
  }[]
  tieringEffectiveness: {
    hotTierUtilization: number
    warmTierUtilization: number
    coldTierUtilization: number
    automatedMovements: number
    manualMovements: number
    wrongTierData: number
  }
  recommendations: {
    type: string
    description: string
    potentialSavings: number
    effort: string
    priority: string
  }[]
}

export interface ComplianceData {
  availability: {
    uptime: number
    slaTarget: number
    incidents: number
  }
  durability: {
    score: number
    dataLoss: number
    recoveryTime: number
  }
  backupStatus: {
    coverage: number
    lastBackup: string
    completionRate: number
  }
  retentionPolicies: {
    policy: string
    compliance: number
    violationCount: number
  }[]
  geographicDistribution: {
    region: string
    dataPercentage: number
    compliance: boolean
    regulations: string[]
  }[]
  securityIncidents: {
    type: string
    count: number
    resolved: number
  }[]
}

export interface MarketPositionData {
  pricing: {
    competitorComparison: { competitor: string; price: number; marketShare: number }[]
    pricingAdvantage: number
    ourPrice: number
    marketAverage: number
  }
  features: {
    performance: { us: number; marketLeader: number; average: number }
    reliability: { us: number; marketLeader: number; average: number }
    cost: { us: number; marketLeader: number; average: number }
    support: { us: number; marketLeader: number; average: number }
    featureScore: number
  }
  marketShare: {
    currentShare: number
    targetShare: number
    growthRate: number
  }
  customerSatisfaction: {
    score: number
    benchmarkScore: number
    improvementAreas: string[]
  }
  innovation: {
    score: number
    patents: number
    rdInvestment: number
  }
}

export interface BudgetData {
  capex: {
    budget: number
    spent: number
    remaining: number
    variance: number
    projected: number
    breakdown: { category: string; amount: number }[]
  }
  opex: {
    budget: number
    spent: number
    remaining: number
    variance: number
    breakdown: { category: string; amount: number }[]
  }
  expansionScenarios: {
    scenario: string
    name: string
    cost: number
    capacity: number
    additionalCapacity: number
    timeline: string
    roi: number
    paybackPeriod: number
  }[]
  disruptionImpact: {
    technology: string
    impact: number
    timeline: string
    mitigation: string
    potentialRevenueLoss: number
    affectedCustomers: number
    estimatedDowntime: number
  }
  investmentRecommendations: {
    priority: string
    category: string
    investment: string
    amount: number
    expectedReturn: number
    justification: string
  }[]
}

export interface StrategicData {
  vendorScores: {
    vendor: string
    performance: number
    reliability: number
    support: number
    cost: number
    overall: number
  }[]
  migrationReadiness: {
    readinessScore: number
    currentVersion: string
    targetVersion: string
    timeline: string
    blockers: string[]
  }
  expansionAnalysis: {
    requiredCapacity: number
    options: {
      location: string
      cost: number
      timeline: string
      pros: string[]
      cons: string[]
    }[]
  }
  profitabilityAnalysis: {
    currentMargin: number
    projectedMargin: number
    breakEvenPoint: number
    recommendations: string[]
  }
  decisions: {
    title: string
    impact: string
    deadline: string
    priority: string
    options: string[]
  }[]
}

export interface StorageData {
  capacity: StorageCapacityData
  growth: StorageGrowthData
  financial: StorageFinancialData
  customers: CustomerStorageData
  cephHealth: CephHealthData
  efficiency: StorageEfficiencyData
  compliance: ComplianceData
  marketPosition: MarketPositionData
  budget: BudgetData
  strategic: StrategicData
}

export function getStorageData(_filters: StorageFilters): StorageData {
  // Mock data generation based on filters
  return {
    capacity: {
      totalCapacity: 5000000,
      usedCapacity: 3500000,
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
            { id: 'cl1', name: 'Cluster-A', capacity: 1000000, used: 800000, utilization: 80 }
          ]
        },
        {
          id: 'dc2',
          name: 'Secondary DC - Isfahan',
          capacity: 2000000,
          used: 1400000,
          utilization: 70,
          status: 'operational',
          clusters: []
        },
        {
          id: 'dc3',
          name: 'Backup DC - Mashhad',
          capacity: 1000000,
          used: 600000,
          utilization: 60,
          status: 'operational',
          clusters: []
        }
      ],
      thresholds: {
        warning: 75,
        critical: 85,
        emergency: 95
      },
      projectedExhaustion: {
        date: '2024-06-01',
        confidence: 85,
        growthRate: 15
      },
      costPerTB: {
        current: 25,
        trend: [30, 28, 27, 26, 25],
        projection: 22
      }
    },
    growth: {
      historicalData: Array.from({ length: 365 }, (_, i) => ({
        date: `2024-${String(Math.floor(i / 30) + 1).padStart(2, '0')}-${String((i % 30) + 1).padStart(2, '0')}`,
        used: 3000000 + i * 1000,
        capacity: 5000000,
        growth: 0.2
      })),
      predictions: {
        threeMonths: { value: 4000000, confidence: 90 },
        sixMonths: { value: 4500000, confidence: 80 },
        twelveMonths: { value: 5500000, confidence: 70 }
      },
      seasonalPatterns: [
        { month: 'Jan', averageGrowth: 12, peakDays: [15, 20] },
        { month: 'Feb', averageGrowth: 10, peakDays: [10, 25] },
        { month: 'Mar', averageGrowth: 15, peakDays: [5, 15] },
        { month: 'Apr', averageGrowth: 18, peakDays: [12, 22] },
        { month: 'May', averageGrowth: 14, peakDays: [8, 28] },
        { month: 'Jun', averageGrowth: 16, peakDays: [3, 18] }
      ],
      segmentGrowth: [
        { segment: 'Enterprise', currentUsage: 2000000, growthRate: 20, projected: 2400000 },
        { segment: 'Standard', currentUsage: 1200000, growthRate: 15, projected: 1380000 },
        { segment: 'Basic', currentUsage: 300000, growthRate: 8, projected: 324000 }
      ],
      recommendations: [
        {
          type: 'Capacity Expansion',
          impact: 'Add 2PB storage capacity',
          cost: 500000,
          timeline: '3 months'
        }
      ]
    },
    financial: {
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
        {
          tier: 'SSD',
          capacity: 500000,
          revenue: 100000,
          cost: 50000,
          roi: 100,
          margin: 50
        },
        {
          tier: 'HDD',
          capacity: 2500000,
          revenue: 62500,
          cost: 31250,
          roi: 100,
          margin: 50
        },
        {
          tier: 'Archive',
          capacity: 500000,
          revenue: 12500,
          cost: 6250,
          roi: 100,
          margin: 50
        }
      ],
      optimizationSuggestions: [
        {
          action: 'Migrate cold data to archive tier',
          potentialSavings: 15000,
          implementationCost: 5000,
          paybackPeriod: 4
        }
      ],
      underutilized: [
        {
          location: 'DC1-Rack-15',
          capacity: 100000,
          utilization: 20,
          monthlyCost: 5000
        }
      ]
    },
    customers: {
      topConsumers: [
        {
          id: 'CUST001',
          name: 'TechCorp Solutions',
          usage: 800000,
          revenue: 40000,
          growth: 15,
          segment: 'Enterprise',
          churnRisk: 'low'
        },
        {
          id: 'CUST002',
          name: 'DataFlow Inc',
          usage: 600000,
          revenue: 30000,
          growth: -5,
          segment: 'Enterprise',
          churnRisk: 'medium'
        },
        {
          id: 'CUST003',
          name: 'CloudFirst Ltd',
          usage: 400000,
          revenue: 20000,
          growth: 25,
          segment: 'Standard',
          churnRisk: 'low'
        },
        {
          id: 'CUST004',
          name: 'StartupTech',
          usage: 300000,
          revenue: 15000,
          growth: 50,
          segment: 'Basic',
          churnRisk: 'high'
        },
        {
          id: 'CUST005',
          name: 'MegaCorp Ltd',
          usage: 1200000,
          revenue: 60000,
          growth: 8,
          segment: 'Enterprise',
          churnRisk: 'low'
        }
      ],
      segmentDistribution: [
        {
          segment: 'Enterprise',
          customerCount: 25,
          totalUsage: 2000000,
          revenue: 100000
        },
        {
          segment: 'Standard',
          customerCount: 150,
          totalUsage: 1200000,
          revenue: 60000
        },
        {
          segment: 'Basic',
          customerCount: 500,
          totalUsage: 300000,
          revenue: 15000
        }
      ],
      growthTrends: [
        {
          customerId: 'CUST001',
          monthlyGrowth: [50000, 55000, 60000, 65000, 70000, 80000],
          projected: 90000
        }
      ],
      quotaUtilization: [
        {
          customerId: 'CUST001',
          quota: 1000000,
          used: 800000,
          utilization: 80
        }
      ]
    },
    cephHealth: {
      healthScore: 95,
      status: 'HEALTH_OK',
      performance: {
        iops: 25000,
        throughput: 2.5,
        latency: 1.2,
        slaCompliance: 99.8
      },
      replication: {
        status: 'Active',
        factor: 3,
        degradedObjects: 0,
        misplacedObjects: 12
      },
      diskPredictions: [
        {
          osdId: 'osd.15',
          failureProbability: 85,
          daysToFailure: 7,
          diskSerial: 'WD-XXXX1234',
          model: 'WD Black 2TB',
          smartData: {
            temperature: 42,
            reallocatedSectors: 12,
            pendingSectors: 3,
            powerOnHours: 15420
          }
        },
        {
          osdId: 'osd.22',
          failureProbability: 65,
          daysToFailure: 30,
          diskSerial: 'WD-XXXX5678',
          model: 'WD Blue 4TB',
          smartData: {
            temperature: 38,
            reallocatedSectors: 5,
            pendingSectors: 0,
            powerOnHours: 8920
          }
        }
      ],
      bottlenecks: [
        {
          type: 'Network',
          severity: 'Medium',
          affectedComponents: ['osd.3', 'osd.7'],
          impact: 'Reduced throughput by 15%',
          recommendation: 'Upgrade network interface'
        }
      ],
      pools: [
        {
          name: 'rbd-pool',
          size: 1000000,
          used: 750000,
          utilization: 75,
          replicas: 3,
          pgCount: 512,
          status: 'active+clean'
        },
        {
          name: 'cephfs-data',
          size: 2000000,
          used: 1200000,
          utilization: 60,
          replicas: 3,
          pgCount: 1024,
          status: 'active+clean'
        }
      ]
    },
    efficiency: {
      deduplication: {
        ratio: 2.5,
        savedBytes: 1500000,
        savingsPercentage: 60
      },
      compression: {
        ratio: 1.8,
        savedBytes: 800000,
        savingsPercentage: 44.4
      },
      thinProvisioning: {
        allocatedSpace: 5000000,
        usedSpace: 3500000,
        utilizationRate: 70,
        potentialSavings: 1500000
      },
      orphanedStorage: [
        {
          location: 'DC1-Storage-Rack-05',
          size: 500000,
          lastAccessed: '2024-01-15',
          estimatedCost: 12500
        },
        {
          location: 'DC2-Storage-Rack-12',
          size: 250000,
          lastAccessed: '2023-12-20',
          estimatedCost: 6250
        }
      ],
      tieringEffectiveness: {
        hotTierUtilization: 85,
        warmTierUtilization: 60,
        coldTierUtilization: 30,
        automatedMovements: 1250,
        manualMovements: 75,
        wrongTierData: 500000
      },
      recommendations: [
        {
          type: 'Deduplication',
          description: 'Enable deduplication on backup pools',
          potentialSavings: 200000,
          effort: 'Low',
          priority: 'High'
        },
        {
          type: 'Tiering',
          description: 'Implement automated tiering policies',
          potentialSavings: 150000,
          effort: 'Medium',
          priority: 'Medium'
        }
      ]
    },
    compliance: {
      availability: {
        uptime: 99.95,
        slaTarget: 99.9,
        incidents: 2
      },
      durability: {
        score: 99.999,
        dataLoss: 0,
        recoveryTime: 15
      },
      backupStatus: {
        coverage: 98,
        lastBackup: '2024-01-20',
        completionRate: 99.5
      },
      retentionPolicies: [
        {
          policy: '7-year retention',
          compliance: 100,
          violationCount: 0
        }
      ],
      geographicDistribution: [
        {
          region: 'Tehran',
          dataPercentage: 60,
          compliance: true,
          regulations: ['GDPR', 'Local Data Protection']
        },
        {
          region: 'Isfahan',
          dataPercentage: 40,
          compliance: true,
          regulations: ['GDPR', 'ISO 27001']
        }
      ],
      securityIncidents: [
        {
          type: 'Unauthorized Access',
          count: 1,
          resolved: 1
        }
      ]
    },
    marketPosition: {
      pricing: {
        competitorComparison: [
          { competitor: 'Competitor A', price: 30, marketShare: 25 },
          { competitor: 'Competitor B', price: 28, marketShare: 20 }
        ],
        pricingAdvantage: 15,
        ourPrice: 25,
        marketAverage: 29
      },
      features: {
        performance: { us: 85, marketLeader: 90, average: 75 },
        reliability: { us: 92, marketLeader: 88, average: 80 },
        cost: { us: 78, marketLeader: 85, average: 70 },
        support: { us: 88, marketLeader: 82, average: 75 },
        featureScore: 85
      },
      marketShare: {
        currentShare: 12,
        targetShare: 18,
        growthRate: 15
      },
      customerSatisfaction: {
        score: 87,
        benchmarkScore: 82,
        improvementAreas: ['Support response time', 'Documentation']
      },
      innovation: {
        score: 92,
        patents: 15,
        rdInvestment: 2500000
      }
    },
    budget: {
      capex: {
        budget: 5000000,
        spent: 3500000,
        remaining: 1500000,
        variance: -30,
        projected: 4800000,
        breakdown: [
          { category: 'Hardware', amount: 3000000 },
          { category: 'Software', amount: 1000000 },
          { category: 'Infrastructure', amount: 1000000 }
        ]
      },
      opex: {
        budget: 2400000,
        spent: 2000000,
        remaining: 400000,
        variance: -16.7,
        breakdown: [
          { category: 'Power', amount: 800000 },
          { category: 'Cooling', amount: 600000 },
          { category: 'Personnel', amount: 1000000 }
        ]
      },
      expansionScenarios: [
        {
          scenario: 'Aggressive Growth',
          name: 'Aggressive Growth',
          cost: 10000000,
          capacity: 10000000,
          additionalCapacity: 10000000,
          timeline: '12 months',
          roi: 25,
          paybackPeriod: 18
        }
      ],
      disruptionImpact: {
        technology: 'Quantum Storage',
        impact: 30,
        timeline: '5 years',
        mitigation: 'Gradual adoption strategy',
        potentialRevenueLoss: 500000,
        affectedCustomers: 120,
        estimatedDowntime: 4
      },
      investmentRecommendations: [
        {
          priority: 'high',
          category: 'NVMe Upgrade',
          investment: 'NVMe Upgrade',
          amount: 2000000,
          expectedReturn: 35,
          justification: 'Improve storage performance and reduce latency for critical workloads'
        }
      ]
    },
    strategic: {
      vendorScores: [
        {
          vendor: 'Current Provider',
          performance: 85,
          reliability: 90,
          support: 80,
          cost: 70,
          overall: 81.25
        },
        {
          vendor: 'Market Leader',
          performance: 95,
          reliability: 95,
          support: 90,
          cost: 60,
          overall: 85
        },
        {
          vendor: 'Challenger',
          performance: 80,
          reliability: 85,
          support: 85,
          cost: 90,
          overall: 85
        }
      ],
      migrationReadiness: {
        readinessScore: 75,
        currentVersion: 'Ceph 14.2.22',
        targetVersion: 'Ceph 17.2.6',
        timeline: '6-9 months',
        blockers: [
          'Legacy application dependencies',
          'Staff training requirements',
          'Hardware compatibility issues'
        ]
      },
      expansionAnalysis: {
        requiredCapacity: 3000000,
        options: [
          {
            location: 'Tehran DC Expansion',
            cost: 5000000,
            timeline: '6 months',
            pros: ['Existing infrastructure', 'Trained staff', 'Lower costs'],
            cons: ['Limited physical space', 'Power constraints']
          },
          {
            location: 'New Tabriz DC',
            cost: 8000000,
            timeline: '12 months',
            pros: ['Green field site', 'Modern infrastructure', 'Room for growth'],
            cons: ['Higher initial cost', 'Staff recruitment needed']
          }
        ]
      },
      profitabilityAnalysis: {
        currentMargin: 42,
        projectedMargin: 48,
        breakEvenPoint: 2500000,
        recommendations: [
          'Implement tiered storage to reduce costs',
          'Automate provisioning to reduce operational overhead',
          'Negotiate better hardware procurement deals'
        ]
      },
      decisions: [
        {
          title: 'Cloud Migration Strategy',
          impact: 'Major operational change requiring significant investment',
          deadline: '2024-12-31',
          priority: 'high',
          options: [
            'Hybrid cloud approach with gradual migration',
            'Full cloud migration with lift-and-shift',
            'Multi-cloud strategy for redundancy',
            'Maintain on-premise with cloud backup'
          ]
        },
        {
          title: 'Storage Expansion Planning',
          impact: 'Critical for supporting business growth',
          deadline: '2024-09-30',
          priority: 'critical',
          options: [
            'Add new storage cluster in Tehran DC',
            'Upgrade existing clusters to higher capacity',
            'Implement storage virtualization',
            'Outsource to cloud storage provider'
          ]
        }
      ]
    }
  }
}