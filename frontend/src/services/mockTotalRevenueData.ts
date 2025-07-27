export type RevenuePeriod = 'today' | 'mtd' | 'qtd' | 'ytd' | 'lastMonth' | 'lastQuarter' | 'lastYear'

export interface RevenueFilters {
  dateRange: {
    start: string
    end: string
  }
  revenueStreams: string[]
  regions: string[]
  customerSegments: string[]
  minAmount: number
  maxAmount: number
  comparisonPeriod: 'previous' | 'budget' | 'forecast'
}

export interface RevenueSummary {
  totalRevenue: number
  previousRevenue: number
  budgetRevenue: number
  forecastRevenue: number
  growth: number
  achievement: number
  variance: number
  currency: string
}

export interface RevenueStream {
  id: string
  name: string
  nameEn: string
  amount: number
  percentage: number
  growth: number
  children?: RevenueStream[]
}

export interface RevenueTrend {
  date: string
  revenue: number
  movingAverage: number
  forecast: number
  seasonalIndex: number
}

export interface GeographicRevenue {
  provinceId: string
  provinceName: string
  provinceNameEn: string
  revenue: number
  growth: number
  growthRate: number
  marketShare: number
  customerCount: number
  cities: {
    id: string
    name: string
    nameEn: string
    revenue: number
  }[]
}

export interface RevenueQualityMetrics {
  recurringRatio: number
  customerConcentration: {
    top10Percentage: number
    top20Percentage: number
    herfindahlIndex: number
  }
  revenuePerSegment: {
    segment: string
    segmentEn: string
    revenue: number
    customerCount: number
  }[]
  contractValueDistribution: {
    range: string
    count: number
    revenue: number
    percentage: number
  }[]
  predictabilityScore: number
  churnImpact: number
  retentionRate: number
  retentionMetrics: {
    grossRetentionRate: number
    netRetentionRate: number
    churnImpact: number
  }
}

export interface RealtimeTransaction {
  id: string
  timestamp: string
  amount: number
  customerName: string
  type: string
  typeEn: string
  status: 'completed' | 'pending' | 'failed'
  gateway: string
}

export interface ComparativeMetrics {
  yoy: { current: number; previous: number; change: number }
  qoq: { current: number; previous: number; change: number }
  mom: { current: number; previous: number; change: number }
  wow: { current: number; previous: number; change: number }
  budgetVariance: { actual: number; budget: number; variance: number }
  forecastVariance: { actual: number; forecast: number; variance: number }
}

export interface RevenueForecast {
  nextMonth: { value: number; confidence: number; factors: string[]; assumptions: string[]; confidenceInterval: number }
  quarterEnd: { value: number; confidence: number; factors: string[]; assumptions: string[]; confidenceInterval: number }
  yearEnd: { value: number; confidence: number; factors: string[]; assumptions: string[]; confidenceInterval: number }
  scenarios: {
    best: { value: number; probability: number; assumptions: string[]; confidenceInterval: number }
    expected: { value: number; probability: number; assumptions: string[]; confidenceInterval: number }
    worst: { value: number; probability: number; assumptions: string[]; confidenceInterval: number }
  }
  modelAccuracy: {
    currentAccuracy: number
    historicalAccuracy: number
    mape: number
    rmse: number
  }
}

export interface RevenueLeakage {
  category: string
  categoryEn: string
  amount: number
  percentage: number
  recoverable: number
  actions: string[]
}

export interface ExecutiveInsights {
  keyDrivers: {
    factor: string
    factorEn: string
    impact: number
    trend: 'up' | 'down' | 'stable'
  }[]
  growthAccelerators: string[]
  riskFactors: string[]
  opportunities: string[]
  revenueVelocity: {
    salesCycleLength: number
    averageDealSize: number
    winRate: number
    trend: 'improving' | 'declining' | 'stable'
  }
  cohortAnalysis: {
    cohort: string
    revenue: number
    retention: number
    ltv: number
  }[]
  ltvCacRatio: number
  revenuePerEmployee: number
}

export interface TotalRevenueData {
  summary: RevenueSummary
  streams: RevenueStream[]
  trends: RevenueTrend[]
  geographic: GeographicRevenue[]
  quality: RevenueQualityMetrics
  realtimeTransactions: RealtimeTransaction[]
  comparative: ComparativeMetrics
  forecast: RevenueForecast
  leakage: RevenueLeakage[]
  insights: ExecutiveInsights
  lastUpdated: string
}

// Helper function to generate random data
const randomBetween = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

// Generate mock revenue data based on period and filters
export const fetchTotalRevenueData = async (
  period: RevenuePeriod,
  _filters: RevenueFilters
): Promise<TotalRevenueData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800))

  // Base revenue amounts based on period
  const baseRevenue = {
    today: 2500000,
    mtd: 45000000,
    qtd: 350000000,
    ytd: 1200000000,
    lastMonth: 120000000,
    lastQuarter: 380000000,
    lastYear: 1100000000
  }

  const currentRevenue = baseRevenue[period]
  const previousRevenue = currentRevenue * 0.85
  const budgetRevenue = currentRevenue * 0.95
  const forecastRevenue = currentRevenue * 1.05

  // Generate Revenue Streams
  const revenueStreams: RevenueStream[] = [
    {
      id: 'recurring',
      name: 'درآمد تکراری',
      nameEn: 'Recurring Revenue',
      amount: currentRevenue * 0.65,
      percentage: 65,
      growth: 12.5,
      children: [
        {
          id: 'subscriptions',
          name: 'اشتراک‌ها',
          nameEn: 'Subscriptions',
          amount: currentRevenue * 0.45,
          percentage: 45,
          growth: 15.2
        },
        {
          id: 'maintenance',
          name: 'نگهداری',
          nameEn: 'Maintenance',
          amount: currentRevenue * 0.20,
          percentage: 20,
          growth: 8.3
        }
      ]
    },
    {
      id: 'onetime',
      name: 'درآمد یکباره',
      nameEn: 'One-time Revenue',
      amount: currentRevenue * 0.20,
      percentage: 20,
      growth: -5.2,
      children: [
        {
          id: 'licenses',
          name: 'لایسنس‌ها',
          nameEn: 'Licenses',
          amount: currentRevenue * 0.12,
          percentage: 12,
          growth: -3.1
        },
        {
          id: 'setup',
          name: 'راه‌اندازی',
          nameEn: 'Setup Fees',
          amount: currentRevenue * 0.08,
          percentage: 8,
          growth: -8.5
        }
      ]
    },
    {
      id: 'services',
      name: 'خدمات حرفه‌ای',
      nameEn: 'Professional Services',
      amount: currentRevenue * 0.10,
      percentage: 10,
      growth: 18.7
    },
    {
      id: 'addons',
      name: 'افزونه‌ها و ارتقاها',
      nameEn: 'Add-ons & Upgrades',
      amount: currentRevenue * 0.05,
      percentage: 5,
      growth: 25.3
    }
  ]

  // Generate trend data
  const trends: RevenueTrend[] = []
  const daysToGenerate = period === 'today' ? 24 : 30 // hourly for today, daily otherwise
  
  for (let i = 0; i < daysToGenerate; i++) {
    const date = new Date()
    if (period === 'today') {
      date.setHours(date.getHours() - (daysToGenerate - i))
    } else {
      date.setDate(date.getDate() - (daysToGenerate - i))
    }
    
    const baseValue = currentRevenue / daysToGenerate
    const variance = (Math.random() - 0.5) * 0.3
    const revenue = baseValue * (1 + variance)
    const movingAvg = baseValue * (1 + variance * 0.5)
    const forecast = baseValue * (1 + variance * 0.3) * 1.05
    const seasonalIndex = 1 + Math.sin(i / daysToGenerate * Math.PI * 2) * 0.1
    
    trends.push({
      date: date.toISOString(),
      revenue,
      movingAverage: movingAvg,
      forecast,
      seasonalIndex
    })
  }

  // Generate geographic data
  const provinces = [
    { id: 'tehran', name: 'تهران', nameEn: 'Tehran', share: 0.35 },
    { id: 'isfahan', name: 'اصفهان', nameEn: 'Isfahan', share: 0.15 },
    { id: 'khorasan', name: 'خراسان رضوی', nameEn: 'Khorasan Razavi', share: 0.12 },
    { id: 'fars', name: 'فارس', nameEn: 'Fars', share: 0.10 },
    { id: 'khuzestan', name: 'خوزستان', nameEn: 'Khuzestan', share: 0.08 },
    { id: 'mazandaran', name: 'مازندران', nameEn: 'Mazandaran', share: 0.06 },
    { id: 'gilan', name: 'گیلان', nameEn: 'Gilan', share: 0.05 },
    { id: 'azarbaijan', name: 'آذربایجان شرقی', nameEn: 'East Azerbaijan', share: 0.05 },
    { id: 'others', name: 'سایر', nameEn: 'Others', share: 0.04 }
  ]

  const geographic: GeographicRevenue[] = provinces.map(province => {
    const growthValue = randomBetween(-10, 25)
    return {
      provinceId: province.id,
      provinceName: province.name,
      provinceNameEn: province.nameEn,
      revenue: currentRevenue * province.share,
      growth: growthValue,
      growthRate: growthValue,
      marketShare: province.share * 100,
      customerCount: randomBetween(1000, 50000),
      cities: [
        {
          id: `${province.id}-1`,
          name: `شهر اصلی ${province.name}`,
          nameEn: `Main City of ${province.nameEn}`,
          revenue: currentRevenue * province.share * 0.7
        },
        {
          id: `${province.id}-2`,
          name: `سایر شهرها`,
          nameEn: 'Other Cities',
          revenue: currentRevenue * province.share * 0.3
        }
      ]
    }
  })

  // Generate quality metrics
  const quality: RevenueQualityMetrics = {
    recurringRatio: 0.65,
    customerConcentration: {
      top10Percentage: 42.5,
      top20Percentage: 58.3,
      herfindahlIndex: 0.15
    },
    revenuePerSegment: [
      { segment: 'شرکت‌های بزرگ', segmentEn: 'Enterprise', revenue: currentRevenue * 0.45, customerCount: 50 },
      { segment: 'شرکت‌های متوسط', segmentEn: 'Mid-Market', revenue: currentRevenue * 0.35, customerCount: 200 },
      { segment: 'شرکت‌های کوچک', segmentEn: 'SMB', revenue: currentRevenue * 0.20, customerCount: 500 }
    ],
    contractValueDistribution: [
      { range: '0-50M', count: 400, revenue: currentRevenue * 0.1, percentage: 10 },
      { range: '50M-200M', count: 200, revenue: currentRevenue * 0.25, percentage: 25 },
      { range: '200M-500M', count: 100, revenue: currentRevenue * 0.30, percentage: 30 },
      { range: '500M+', count: 50, revenue: currentRevenue * 0.35, percentage: 35 }
    ],
    predictabilityScore: 0.82,
    churnImpact: -0.05,
    retentionRate: 0.95,
    retentionMetrics: {
      grossRetentionRate: 92.5,
      netRetentionRate: 108.3,
      churnImpact: currentRevenue * 0.05
    }
  }

  // Generate realtime transactions
  const transactions: RealtimeTransaction[] = []
  for (let i = 0; i < 20; i++) {
    const types = [
      { type: 'اشتراک', typeEn: 'Subscription' },
      { type: 'تمدید', typeEn: 'Renewal' },
      { type: 'ارتقا', typeEn: 'Upgrade' },
      { type: 'خدمات', typeEn: 'Services' }
    ]
    const selectedType = types[Math.floor(Math.random() * types.length)]
    
    transactions.push({
      id: `TRX-${Date.now()}-${i}`,
      timestamp: new Date(Date.now() - i * 60000).toISOString(),
      amount: randomBetween(100000, 10000000),
      customerName: `مشتری ${i + 1}`,
      type: selectedType.type,
      typeEn: selectedType.typeEn,
      status: Math.random() > 0.95 ? 'failed' : Math.random() > 0.9 ? 'pending' : 'completed',
      gateway: Math.random() > 0.5 ? 'Shaparak' : 'PayPing'
    })
  }

  // Generate comparative metrics
  const comparative: ComparativeMetrics = {
    yoy: { current: currentRevenue, previous: currentRevenue * 0.78, change: 28.2 },
    qoq: { current: currentRevenue, previous: currentRevenue * 0.92, change: 8.7 },
    mom: { current: currentRevenue, previous: currentRevenue * 0.96, change: 4.2 },
    wow: { current: currentRevenue, previous: currentRevenue * 0.98, change: 2.0 },
    budgetVariance: { actual: currentRevenue, budget: budgetRevenue, variance: 5.3 },
    forecastVariance: { actual: currentRevenue, forecast: forecastRevenue, variance: -4.8 }
  }

  // Generate forecast
  const forecast: RevenueForecast = {
    nextMonth: {
      value: currentRevenue * 1.04,
      confidence: 0.85,
      factors: ['رشد مشتریان جدید', 'افزایش نرخ تبدیل', 'بهبود نرخ نگهداری'],
      assumptions: ['نرخ رشد فعلی ادامه یابد', 'شرایط بازار پایدار بماند'],
      confidenceInterval: 85
    },
    quarterEnd: {
      value: currentRevenue * 3.15,
      confidence: 0.78,
      factors: ['فصل خرید', 'محصولات جدید', 'توسعه بازار'],
      assumptions: ['محصولات جدید به موقع عرضه شوند', 'رقبا تغییر استراتژی ندهند'],
      confidenceInterval: 78
    },
    yearEnd: {
      value: currentRevenue * 12.8,
      confidence: 0.65,
      factors: ['رشد اقتصادی', 'توسعه محصول', 'ورود به بازارهای جدید'],
      assumptions: ['ثبات اقتصادی', 'تداوم رشد بازار', 'موفقیت در بازارهای جدید'],
      confidenceInterval: 65
    },
    scenarios: {
      best: { 
        value: currentRevenue * 14.2, 
        probability: 0.20,
        assumptions: ['رشد فراتر از انتظار', 'موفقیت کامل محصولات جدید'],
        confidenceInterval: 70
      },
      expected: { 
        value: currentRevenue * 12.8, 
        probability: 0.60,
        assumptions: ['ادامه روند فعلی', 'رشد متوسط بازار'],
        confidenceInterval: 85
      },
      worst: { 
        value: currentRevenue * 10.5, 
        probability: 0.20,
        assumptions: ['کاهش تقاضا', 'افزایش رقابت'],
        confidenceInterval: 60
      }
    },
    modelAccuracy: {
      currentAccuracy: 87,
      historicalAccuracy: 84,
      mape: 13,
      rmse: 2.5
    }
  }

  // Generate leakage data
  const leakage: RevenueLeakage[] = [
    {
      category: 'تخفیف‌ها',
      categoryEn: 'Discounts',
      amount: currentRevenue * 0.08,
      percentage: 8,
      recoverable: currentRevenue * 0.03,
      actions: ['بازنگری سیاست تخفیف', 'اعمال سقف تخفیف', 'تصویب مدیریت']
    },
    {
      category: 'اعتبارات',
      categoryEn: 'Credits',
      amount: currentRevenue * 0.03,
      percentage: 3,
      recoverable: currentRevenue * 0.01,
      actions: ['بررسی دلایل صدور', 'بهبود کیفیت خدمات']
    },
    {
      category: 'بازپرداخت‌ها',
      categoryEn: 'Refunds',
      amount: currentRevenue * 0.02,
      percentage: 2,
      recoverable: currentRevenue * 0.005,
      actions: ['کاهش زمان پاسخگویی', 'بهبود رضایت مشتری']
    },
    {
      category: 'پرداخت‌های ناموفق',
      categoryEn: 'Failed Payments',
      amount: currentRevenue * 0.04,
      percentage: 4,
      recoverable: currentRevenue * 0.035,
      actions: ['پیگیری خودکار', 'بهبود درگاه پرداخت', 'یادآوری به مشتری']
    }
  ]

  // Generate executive insights
  const insights: ExecutiveInsights = {
    keyDrivers: [
      { factor: 'رشد مشتریان جدید', factorEn: 'New Customer Growth', impact: 35, trend: 'up' },
      { factor: 'افزایش ARPU', factorEn: 'ARPU Increase', impact: 28, trend: 'up' },
      { factor: 'نرخ نگهداری', factorEn: 'Retention Rate', impact: 22, trend: 'stable' },
      { factor: 'محصولات جدید', factorEn: 'New Products', impact: 15, trend: 'up' }
    ],
    growthAccelerators: [
      'توسعه کانال‌های فروش دیجیتال',
      'بهبود تجربه مشتری',
      'افزایش سرعت پیاده‌سازی'
    ],
    riskFactors: [
      'تمرکز بالای مشتریان',
      'وابستگی به بازار خاص',
      'نوسانات نرخ ارز'
    ],
    opportunities: [
      'ورود به بازارهای جدید',
      'توسعه محصولات تکمیلی',
      'شراکت‌های استراتژیک'
    ],
    revenueVelocity: {
      salesCycleLength: 45,
      averageDealSize: 250000000,
      winRate: 0.32,
      trend: 'improving'
    },
    cohortAnalysis: [
      { cohort: '2023 Q1', revenue: 120000000, retention: 0.92, ltv: 450000000 },
      { cohort: '2023 Q2', revenue: 135000000, retention: 0.89, ltv: 420000000 },
      { cohort: '2023 Q3', revenue: 150000000, retention: 0.91, ltv: 480000000 },
      { cohort: '2023 Q4', revenue: 180000000, retention: 0.93, ltv: 520000000 }
    ],
    ltvCacRatio: 3.8,
    revenuePerEmployee: 1200000000
  }

  return {
    summary: {
      totalRevenue: currentRevenue,
      previousRevenue,
      budgetRevenue,
      forecastRevenue,
      growth: ((currentRevenue - previousRevenue) / previousRevenue) * 100,
      achievement: (currentRevenue / budgetRevenue) * 100,
      variance: ((currentRevenue - forecastRevenue) / forecastRevenue) * 100,
      currency: 'IRR'
    },
    streams: revenueStreams,
    trends,
    geographic,
    quality,
    realtimeTransactions: transactions,
    comparative,
    forecast,
    leakage,
    insights,
    lastUpdated: new Date().toISOString()
  }
}